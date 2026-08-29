/**
 * Lightweight validation + normalization of the JSON the LLM returns.
 * No external deps so it drops into the existing backend cleanly.
 */

const OPTION_IDS = ['a', 'b', 'c', 'd'];

export class QuestionSetError extends Error {
  constructor(message) {
    super(message);
    this.name = 'QuestionSetError';
    this.statusCode = 502; // upstream (LLM) produced something invalid
  }
}

/**
 * Extract a JSON object from a raw model string that may (incorrectly)
 * contain code fences or leading/trailing prose.
 */
export function extractJson(raw) {
  if (typeof raw !== 'string') throw new QuestionSetError('LLM returned non-string content');
  let text = raw.trim();

  // strip ```json ... ``` fences if present
  const fence = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fence) text = fence[1].trim();

  // fall back to first {...} block
  if (!text.startsWith('{')) {
    const start = text.indexOf('{');
    const end = text.lastIndexOf('}');
    if (start !== -1 && end !== -1) text = text.slice(start, end + 1);
  }

  try {
    return JSON.parse(text);
  } catch (err) {
    throw new QuestionSetError('LLM output was not valid JSON: ' + err.message);
  }
}

/**
 * Validate and normalize a parsed question set.
 * Returns a clean object safe to store / send to the client.
 */
export function validateQuestionSet(parsed, { expectedCount } = {}) {
  if (!parsed || typeof parsed !== 'object') {
    throw new QuestionSetError('Question set is not an object');
  }
  if (!Array.isArray(parsed.questions) || parsed.questions.length === 0) {
    throw new QuestionSetError('Question set has no questions');
  }

  const questions = parsed.questions.map((q, i) => {
    const idx = i + 1;
    if (!q || typeof q.prompt !== 'string' || !q.prompt.trim()) {
      throw new QuestionSetError(`Question ${idx} is missing a prompt`);
    }
    if (!Array.isArray(q.options) || q.options.length !== 4) {
      throw new QuestionSetError(`Question ${idx} must have exactly 4 options`);
    }

    const options = q.options.map((opt, j) => {
      const id = String(opt?.id ?? OPTION_IDS[j]).toLowerCase();
      if (!OPTION_IDS.includes(id)) {
        throw new QuestionSetError(`Question ${idx} has an invalid option id "${id}"`);
      }
      if (typeof opt?.text !== 'string' || !opt.text.trim()) {
        throw new QuestionSetError(`Question ${idx} option "${id}" is missing text`);
      }
      return { id, text: opt.text.trim() };
    });

    const ids = options.map((o) => o.id);
    if (new Set(ids).size !== 4) {
      throw new QuestionSetError(`Question ${idx} has duplicate option ids`);
    }

    const correctOptionId = String(q.correctOptionId ?? '').toLowerCase();
    if (!OPTION_IDS.includes(correctOptionId)) {
      throw new QuestionSetError(`Question ${idx} has an invalid correctOptionId`);
    }

    return {
      id: String(q.id || `q${idx}`),
      prompt: q.prompt.trim(),
      options,
      correctOptionId,
      explanation: typeof q.explanation === 'string' ? q.explanation.trim() : '',
    };
  });

  if (expectedCount && questions.length !== expectedCount) {
    // Not fatal — trim or accept, but keep at least what we got.
    // We trim extras and warn via console; caller decides.
    if (questions.length > expectedCount) questions.length = expectedCount;
  }

  return {
    topic: typeof parsed.topic === 'string' ? parsed.topic : 'General',
    difficulty: ['easy', 'medium', 'hard'].includes(parsed.difficulty) ? parsed.difficulty : 'medium',
    questions,
  };
}

/** Strip correct answers/explanations before sending questions to the client. */
export function toClientQuestions(questionSet) {
  return {
    topic: questionSet.topic,
    difficulty: questionSet.difficulty,
    questions: questionSet.questions.map((q) => ({
      id: q.id,
      prompt: q.prompt,
      options: q.options.map((o) => ({ id: o.id, text: o.text })),
    })),
  };
}
