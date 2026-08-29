import test from 'node:test';
import assert from 'node:assert/strict';
import { extractJson, validateQuestionSet, toClientQuestions } from '../api/_lib/modules/tests/schema.js';
import { generateDemoQuestionSet } from '../api/_lib/modules/tests/demoQuestions.js';

test('extracts fenced JSON and validates four options', () => {
  const raw = '```json\n{"topic":"Math","difficulty":"easy","questions":[{"id":"q1","prompt":"1+1?","options":[{"id":"a","text":"1"},{"id":"b","text":"2"},{"id":"c","text":"3"},{"id":"d","text":"4"}],"correctOptionId":"b","explanation":"Addition."}]}\n```';
  const set = validateQuestionSet(extractJson(raw));
  assert.equal(set.questions[0].correctOptionId, 'b');
  assert.equal(set.questions[0].options.length, 4);
});

test('client payload never includes answer keys', () => {
  const full = generateDemoQuestionSet({ topic: 'mathematics', count: 3 });
  const client = toClientQuestions(full);
  assert.equal(client.questions.length, 3);
  assert.equal('correctOptionId' in client.questions[0], false);
  assert.equal('explanation' in client.questions[0], false);
});

test('rejects invalid option count', () => {
  assert.throws(() => validateQuestionSet({ questions: [{ prompt: 'x', options: [] }] }));
});
