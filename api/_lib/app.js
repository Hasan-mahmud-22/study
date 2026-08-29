import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { fileURLToPath } from 'node:url';
import { env } from './config/env.js';
import apiRoutes from './routes/index.js';
import { notFound, errorHandler } from './middleware/error.js';

export const app = express();
app.use(helmet());
app.use(cors({ origin: env.frontendUrl === '*' ? true : env.frontendUrl.split(',').map((x) => x.trim()) }));
app.use(express.json({ limit: '1mb' }));
app.use(morgan(env.nodeEnv === 'production' ? 'combined' : 'dev'));
app.use('/api', apiRoutes);
app.use(notFound);
app.use(errorHandler);

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  app.listen(env.port, () => {
    console.log(`StudyBridge API running on http://localhost:${env.port}`);
    console.log(`LLM provider: ${env.llmProvider}`);
  });
}
