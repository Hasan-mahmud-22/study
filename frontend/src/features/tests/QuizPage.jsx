import { useState } from 'react';
import QuizSetup from './QuizSetup.jsx';
import QuizRunner from './QuizRunner.jsx';
import QuizResults from './QuizResults.jsx';
import { quizApi } from '../../services/api.js';

const STAGE = { SETUP: 'setup', RUNNING: 'running', RESULTS: 'results' };

export default function QuizPage() {
  const [stage, setStage] = useState(STAGE.SETUP);
  const [quiz, setQuiz] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function handleStart(config) {
    setLoading(true); setError('');
    try {
      const generated = await quizApi.generate(config);
      setQuiz(generated);
      setStage(STAGE.RUNNING);
    } catch (err) {
      setError(err?.response?.data?.message || 'Could not generate the test. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(payload) {
    setSubmitting(true); setError('');
    try {
      const res = await quizApi.submit(quiz.id, payload);
      setResult(res);
      setStage(STAGE.RESULTS);
    } catch (err) {
      setError(err?.response?.data?.message || 'Could not submit the test. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  function reset() {
    setQuiz(null); setResult(null); setError(''); setStage(STAGE.SETUP);
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      {stage === STAGE.SETUP && <QuizSetup onStart={handleStart} loading={loading} error={error} />}
      {stage === STAGE.RUNNING && quiz && <QuizRunner quiz={quiz} onSubmit={handleSubmit} submitting={submitting} error={error} />}
      {stage === STAGE.RESULTS && result && <QuizResults result={result} onRetake={reset} />}
    </div>
  );
}
