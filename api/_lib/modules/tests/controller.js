import * as service from './service.js';

export async function generate(req, res) {
  const quiz = await service.generateQuiz(req.body || {});
  res.status(201).json({ quiz });
}

export async function getOne(req, res) {
  const quiz = await service.fetchQuiz(req.params.quizId);
  res.json({ quiz });
}

export async function submit(req, res) {
  const result = await service.submitQuiz(req.params.quizId, req.body || {});
  res.status(201).json({ result });
}

export async function performance(req, res) {
  const attempts = await service.listPerformance(req.query);
  res.json({ attempts });
}
