# StudyBridge Mock Test — Vercel Ready

A complete React + Express mock-test feature with AI question generation, countdown timer, server-side scoring, result review, and PostgreSQL performance logging.

## Included

### Frontend
- React 19 + Vite + Tailwind CSS
- Test setup: topic, exam, difficulty, question count, duration
- Dynamic questions and real-time answer selection
- Countdown timer and automatic submission
- Question navigator and progress state
- Immediate score summary
- Per-question correct/wrong/skipped review and explanations

### Backend
- Express API as a Vercel Function
- OpenAI and Anthropic providers
- Strict JSON prompt contract, parsing, validation, and one retry
- Offline `demo` question provider
- Server-side scoring (answer keys never sent before submission)
- Prisma/PostgreSQL quiz and attempt persistence
- Performance-history endpoint

## API

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/health` | Health check |
| POST | `/api/quiz/generate` | Generate and save a quiz |
| GET | `/api/quiz/:quizId` | Load a quiz without answers |
| POST | `/api/quiz/:quizId/submit` | Score answers and save attempt |
| GET | `/api/quiz/performance` | List recent attempts |

## Deploy to Vercel

1. Extract this folder and push it to a GitHub/GitLab/Bitbucket repository.
2. In Vercel, choose **Add New → Project**, import the repository, and keep the project root as this folder.
3. Add the Environment Variables listed below.
4. Deploy.
5. Run the included database migration once from your computer or CI:

```bash
npm install
DATABASE_URL="your-postgres-url" npm run db:deploy
```

The Vercel build command and output directory are already configured in `vercel.json`. The frontend uses `/api` in production, so no public API URL is required.

### Required production variables

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST/DATABASE?sslmode=require"
LLM_PROVIDER=demo
FRONTEND_URL=*
NODE_ENV=production
```

`DATABASE_URL` must be a Vercel-compatible/pooled PostgreSQL connection (for example, Vercel Postgres, Neon, or Supabase). Persistent storage is required because serverless function memory is not durable.

### OpenAI mode

```env
LLM_PROVIDER=openai
OPENAI_API_KEY=your_key
OPENAI_MODEL=gpt-5-mini
```

### Anthropic mode

```env
LLM_PROVIDER=anthropic
ANTHROPIC_API_KEY=your_key
ANTHROPIC_MODEL=your_supported_claude_model
```

Model names can change; set the exact model available to your API account in Vercel rather than relying on the example default.

## Local development

```bash
npm install
cp .env.example .env
npm run db:deploy        # when DATABASE_URL is configured
npm run dev
```

- Frontend: `http://localhost:5173`
- API: `http://localhost:5001/api/health`

For quick UI testing, use `LLM_PROVIDER=demo`. Without `DATABASE_URL`, local development uses temporary in-memory storage. Production should always use PostgreSQL.

## Folder layout

```text
api/
  index.js               # Vercel Function entry
  _lib/                  # Express application and quiz modules
frontend/                # React/Vite SPA
prisma/                  # Schema and SQL migration
vercel.json              # Build, function, API and SPA routing config
```

## Security notes

- LLM API keys stay server-side.
- Correct answers are removed from generate/get responses.
- Scores are calculated by the server, not trusted from the browser.
- Add your authentication middleware and derive `userId` from a verified session/JWT before using this in a multi-user production system.
