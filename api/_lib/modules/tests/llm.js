import { env } from '../../config/env.js';
import { buildSystemPrompt, buildUserPrompt } from './prompts.js';
import { extractJson, validateQuestionSet } from './schema.js';
import { generateDemoQuestionSet } from './demoQuestions.js';

function httpError(status, message, details) {
  const error = new Error(message);
  error.statusCode = status;
  error.details = details;
  return error;
}

function questionSetSchema(count) {
  return {
    type: 'object',
    additionalProperties: false,
    properties: {
      topic: { type: 'string' },
      difficulty: { type: 'string', enum: ['easy', 'medium', 'hard'] },
      questions: {
        type: 'array',
        minItems: count,
        maxItems: count,
        items: {
          type: 'object',
          additionalProperties: false,
          properties: {
            id: { type: 'string' },
            prompt: { type: 'string' },
            options: {
              type: 'array',
              minItems: 4,
              maxItems: 4,
              items: {
                type: 'object',
                additionalProperties: false,
                properties: {
                  id: { type: 'string', enum: ['a', 'b', 'c', 'd'] },
                  text: { type: 'string' },
                },
                required: ['id', 'text'],
              },
            },
            correctOptionId: { type: 'string', enum: ['a', 'b', 'c', 'd'] },
            explanation: { type: 'string' },
          },
          required: ['id', 'prompt', 'options', 'correctOptionId', 'explanation'],
        },
      },
    },
    required: ['topic', 'difficulty', 'questions'],
  };
}

function collectOpenAIText(body) {
  return (body.output || [])
    .filter((item) => item.type === 'message')
    .flatMap((item) => item.content || [])
    .filter((item) => item.type === 'output_text')
    .map((item) => item.text)
    .join('\n');
}

async function callOpenAI(input) {
  if (!env.openaiApiKey) throw httpError(503, 'OPENAI_API_KEY is not configured');
  const response = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${env.openaiApiKey}`,
    },
    body: JSON.stringify({
      model: env.openaiModel,
      max_output_tokens: 8000,
      instructions: buildSystemPrompt(),
      input: buildUserPrompt(input),
      text: {
        format: {
          type: 'json_schema',
          name: 'mock_test_question_set',
          strict: true,
          schema: questionSetSchema(input.count),
        },
      },
    }),
  });
  const body = await response.json();
  if (!response.ok) throw httpError(502, body?.error?.message || 'OpenAI request failed', body);
  if (body.status && body.status !== 'completed') {
    throw httpError(502, `OpenAI response status was ${body.status}`, body);
  }
  const raw = collectOpenAIText(body);
  if (!raw) throw httpError(502, 'OpenAI returned no JSON text', body);
  return { raw, model: body.model || env.openaiModel };
}

async function callAnthropic(input) {
  if (!env.anthropicApiKey) throw httpError(503, 'ANTHROPIC_API_KEY is not configured');
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': env.anthropicApiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: env.anthropicModel,
      max_tokens: 8000,
      system: buildSystemPrompt(),
      messages: [{ role: 'user', content: buildUserPrompt(input) }],
      output_config: {
        format: {
          type: 'json_schema',
          schema: questionSetSchema(input.count),
        },
      },
    }),
  });
  const body = await response.json();
  if (!response.ok) throw httpError(502, body?.error?.message || 'Anthropic request failed', body);
  if (body.stop_reason === 'refusal') throw httpError(502, 'Anthropic refused to create the question set', body);
  if (body.stop_reason === 'max_tokens') throw httpError(502, 'Anthropic output exceeded the token limit', body);
  const raw = body.content?.filter((item) => item.type === 'text').map((item) => item.text).join('\n');
  if (!raw) throw httpError(502, 'Anthropic returned no JSON text', body);
  return { raw, model: body.model || env.anthropicModel };
}

export async function generateQuestionSet(input) {
  const provider = env.llmProvider;
  if (provider === 'demo') {
    return { questionSet: generateDemoQuestionSet(input), provider: 'demo', model: null };
  }
  if (!['openai', 'anthropic'].includes(provider)) {
    throw httpError(500, 'LLM_PROVIDER must be demo, openai, or anthropic');
  }

  const call = provider === 'anthropic' ? callAnthropic : callOpenAI;
  let lastError;
  // Keep one defensive retry for transport failures, refusals, and truncated output.
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      const { raw, model } = await call(input);
      const parsed = extractJson(raw);
      const questionSet = validateQuestionSet(parsed, { expectedCount: input.count });
      return { questionSet, provider, model };
    } catch (error) {
      lastError = error;
      if (error.statusCode === 503) break;
    }
  }
  throw lastError;
}
