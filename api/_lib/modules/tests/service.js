import { generateQuestionSet } from './llm.js';
import { createQuiz, getQuiz, createAttempt, getAttempts } from './repository.js';
import { toClientQuestions } from './schema.js';

function badRequest(message) {
  const error = new Error(message);
  error.statusCode = 400;
  return error;
}

function notFound(message) {
  const error = new Error(message);
  error.statusCode = 404;
  return error;
}

export async function generateQuiz(input) {
  const topic = String(input.topic || 'mathematics').trim();
  const examType = String(input.examType || 'general').trim();
  const difficulty = ['easy','medium','hard'].includes(input.difficulty) ? input.difficulty : 'medium';
  const count = Math.max(3, Math.min(Number(input.count) || 10, 25));
  const durationSec = Math.max(60, Math.min(Number(input.durationSec) || count * 60, 7200));

  const { questionSet, provider, model } = await generateQuestionSet({ topic, examType, difficulty, count });
  const quiz = await createQuiz({
    topic: questionSet.topic || topic,
    examType,
    difficulty: questionSet.difficulty || difficulty,
    durationSec,
    questions: questionSet.questions,
    provider,
    model,
  });

  return {
    id: quiz.id,
    examType: quiz.examType,
    durationSec: quiz.durationSec,
    provider: quiz.provider,
    createdAt: quiz.createdAt,
    ...toClientQuestions({ topic: quiz.topic, difficulty: quiz.difficulty, questions: quiz.questions }),
  };
}

export async function fetchQuiz(id) {
  const quiz = await getQuiz(id);
  if (!quiz) throw notFound('Quiz not found');
  return {
    id: quiz.id,
    examType: quiz.examType,
    durationSec: quiz.durationSec,
    createdAt: quiz.createdAt,
    ...toClientQuestions({ topic: quiz.topic, difficulty: quiz.difficulty, questions: quiz.questions }),
  };
}

export async function submitQuiz(quizId, payload) {
  const quiz = await getQuiz(quizId);
  if (!quiz) throw notFound('Quiz not found');
  if (!payload || !Array.isArray(payload.answers)) throw badRequest('answers must be an array');

  // Client answers can be [{questionId, optionId}] or a questionId -> optionId object.
  const selectedByQuestion = new Map(
    payload.answers
      .filter((a) => a && a.questionId)
      .map((a) => [String(a.questionId), a.optionId == null ? null : String(a.optionId)])
  );

  const questions = Array.isArray(quiz.questions) ? quiz.questions : [];
  const breakdown = questions.map((question) => {
    const selectedOptionId = selectedByQuestion.get(String(question.id)) || null;
    const isCorrect = selectedOptionId === question.correctOptionId;
    return {
      questionId: question.id,
      prompt: question.prompt,
      options: question.options,
      selectedOptionId,
      correctOptionId: question.correctOptionId,
      isCorrect,
      explanation: question.explanation || '',
    };
  });

  const correctCount = breakdown.filter((item) => item.isCorrect).length;
  const skippedCount = breakdown.filter((item) => !item.selectedOptionId).length;
  const wrongCount = questions.length - correctCount - skippedCount;
  const total = questions.length;
  const score = correctCount;
  const percentage = total ? Number(((correctCount / total) * 100).toFixed(2)) : 0;
  const durationSec = Math.max(0, Math.min(Number(payload.durationSec) || 0, quiz.durationSec));

  const attempt = await createAttempt({
    quizId,
    userId: payload.userId ? String(payload.userId) : null,
    score,
    total,
    percentage,
    correctCount,
    wrongCount,
    skippedCount,
    durationSec,
    answers: payload.answers,
    breakdown,
  });

  return {
    attemptId: attempt.id,
    quizId,
    topic: quiz.topic,
    examType: quiz.examType,
    difficulty: quiz.difficulty,
    score,
    total,
    percentage,
    correctCount,
    wrongCount,
    skippedCount,
    durationSec,
    submittedAt: attempt.submittedAt,
    breakdown,
  };
}

export async function listPerformance(query) {
  return getAttempts({ userId: query.userId, limit: Number(query.limit) || 20 });
}
