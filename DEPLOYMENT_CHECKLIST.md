# Vercel Deployment Checklist

- [ ] Upload the extracted project to a Git repository.
- [ ] Import the repository into Vercel.
- [ ] Add `DATABASE_URL` using a pooled PostgreSQL connection.
- [ ] Choose `LLM_PROVIDER`: `demo`, `openai`, or `anthropic`.
- [ ] Add the selected provider API key and model.
- [ ] Set `FRONTEND_URL=*` (or your exact production origin).
- [ ] Run `npm run db:deploy` once against the production database.
- [ ] Deploy/redeploy the Vercel project.
- [ ] Open `/api/health` and confirm `{"status":"ok"...}`.
- [ ] Generate a test, answer it, submit it, and verify the result page.
