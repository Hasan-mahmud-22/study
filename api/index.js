import { app } from './_lib/app.js';

/**
 * One serverless entry point for the complete Express API.
 * vercel.json forwards /api/* here with the original sub-path in `path`.
 */
export default function handler(req, res) {
  const pathValue = req.query?.path;
  if (pathValue) {
    const normalized = Array.isArray(pathValue) ? pathValue.join('/') : String(pathValue);
    const query = new URL(req.url, 'http://localhost').searchParams;
    query.delete('path');
    const suffix = query.toString();
    req.url = `/api/${normalized}${suffix ? `?${suffix}` : ''}`;
  } else {
    req.url = '/api';
  }
  return app(req, res);
}
