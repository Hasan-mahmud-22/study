/**
 * Prompt engineering for mock-test question generation.
 * The prompts are tuned to force the LLM to return a STRICT JSON object
 * that matches the schema validated in `schema.js`.
 */

export const QUESTION_JSON_CONTRACT = `
Return ONLY a single JSON object (no markdown, no code fences, no prose) with this exact shape:

{
  "topic": string,
  "difficulty": "easy" | "medium" | "hard",
  "questions": [
    {
      "id": string,                // stable unique id, e.g. "q1"
      "prompt": string,            // the question text
      "options": [                 // exactly 4 options
        { "id": "a", "text": string },
        { "id": "b", "text": string },
        { "id": "c", "text": string },
        { "id": "d", "text": string }
      ],
      "correctOptionId": "a" | "b" | "c" | "d",
      "explanation": string        // 1-2 sentences why the answer is correct
    }
  ]
}

Rules:
- Produce EXACTLY the requested number of questions.
- Each question MUST have EXACTLY 4 options with ids "a","b","c","d".
- Exactly one correct option per question.
- Do not repeat questions. Keep options plausible and mutually exclusive.
- Output must be valid, parseable JSON. No trailing commas.
`;

export function buildSystemPrompt() {
  return [
    'You are an expert exam-item writer for standardized academic tests',
    '(IELTS, GRE, SAT and general aptitude).',
    'You write clear, unambiguous multiple-choice questions.',
    'You always respond with strict JSON that matches the provided contract.',
  ].join(' ');
}

export function buildUserPrompt({ topic, difficulty = 'medium', count = 10, examType = 'general' }) {
  return `
Generate a mock test question set.

Exam type: ${examType}
Topic: ${topic}
Difficulty: ${difficulty}
Number of questions: ${count}

${QUESTION_JSON_CONTRACT}
`.trim();
}
