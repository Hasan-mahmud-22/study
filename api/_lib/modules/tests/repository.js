import { randomUUID } from 'node:crypto';
import { prisma } from '../../config/prisma.js';

const memory = { quizzes: new Map(), attempts: new Map() };

export async function createQuiz(data) {
  if (prisma) {
    return prisma.quiz.create({ data: {
      topic: data.topic,
      examType: data.examType,
      difficulty: data.difficulty,
      durationSec: data.durationSec,
      questions: data.questions,
      provider: data.provider,
      model: data.model,
    }});
  }
  const row = { id: randomUUID(), ...data, createdAt: new Date().toISOString() };
  memory.quizzes.set(row.id, row);
  return row;
}

export async function getQuiz(id) {
  if (prisma) return prisma.quiz.findUnique({ where: { id } });
  return memory.quizzes.get(id) || null;
}

export async function createAttempt(data) {
  if (prisma) return prisma.attempt.create({ data });
  const row = { id: randomUUID(), ...data, submittedAt: new Date().toISOString() };
  memory.attempts.set(row.id, row);
  return row;
}

export async function getAttempts({ userId, limit = 20 } = {}) {
  if (prisma) {
    return prisma.attempt.findMany({
      where: userId ? { userId } : undefined,
      orderBy: { submittedAt: 'desc' },
      take: Math.min(limit, 100),
      select: {
        id: true, quizId: true, userId: true, score: true, total: true,
        percentage: true, correctCount: true, wrongCount: true,
        skippedCount: true, durationSec: true, submittedAt: true,
        quiz: { select: { topic: true, examType: true, difficulty: true } },
      },
    });
  }
  return [...memory.attempts.values()]
    .filter((a) => !userId || a.userId === userId)
    .sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt))
    .slice(0, limit);
}
