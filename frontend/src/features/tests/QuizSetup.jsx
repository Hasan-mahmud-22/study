import { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';

const TOPICS = ['Mathematics', 'English', 'Science'];
const EXAM_TYPES = ['general', 'IELTS', 'GRE', 'SAT'];
const DIFFICULTIES = ['easy', 'medium', 'hard'];

export default function QuizSetup({ onStart, loading, error }) {
  const [form, setForm] = useState({
    topic: 'Mathematics', examType: 'general', difficulty: 'medium', count: 10, durationMin: 10,
  });
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    onStart({
      topic: form.topic,
      examType: form.examType,
      difficulty: form.difficulty,
      count: Number(form.count),
      durationSec: Number(form.durationMin) * 60,
    });
  };

  return (
    <div className="mx-auto max-w-xl">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-indigo-600 text-white">
            <Sparkles size={22} />
          </span>
          <div>
            <h1 className="text-xl font-semibold text-slate-900">Generate a Mock Test</h1>
            <p className="text-sm text-slate-500">AI-generated questions, tailored to your prep.</p>
          </div>
        </div>

        <form onSubmit={submit} className="space-y-5">
          <Field label="Topic">
            <select value={form.topic} onChange={set('topic')} className={selectCls}>
              {TOPICS.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Exam type">
              <select value={form.examType} onChange={set('examType')} className={selectCls}>
                {EXAM_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </Field>
            <Field label="Difficulty">
              <select value={form.difficulty} onChange={set('difficulty')} className={selectCls}>
                {DIFFICULTIES.map((t) => <option key={t} value={t}>{t[0].toUpperCase() + t.slice(1)}</option>)}
              </select>
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Questions">
              <input type="number" min={3} max={25} value={form.count} onChange={set('count')} className={selectCls} />
            </Field>
            <Field label="Time limit (min)">
              <input type="number" min={1} max={120} value={form.durationMin} onChange={set('durationMin')} className={selectCls} />
            </Field>
          </div>

          {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}

          <button type="submit" disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 font-medium text-white transition hover:bg-indigo-700 disabled:opacity-60">
            {loading ? <><Loader2 className="animate-spin" size={18} /> Generating…</> : <>Start Mock Test</>}
          </button>
        </form>
      </div>
    </div>
  );
}

const selectCls = 'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200';

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-slate-700">{label}</span>
      {children}
    </label>
  );
}
