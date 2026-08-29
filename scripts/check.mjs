import fs from 'node:fs';
import path from 'node:path';

const required = [
  'vercel.json', 'package.json', 'api/index.js', 'api/_lib/app.js',
  'frontend/index.html', 'frontend/src/main.jsx', 'prisma/schema.prisma',
  'prisma/migrations/20260829000000_init/migration.sql'
];
for (const file of required) {
  if (!fs.existsSync(path.resolve(file))) throw new Error(`Missing required file: ${file}`);
}
JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
JSON.parse(fs.readFileSync('package.json', 'utf8'));
console.log('Project structure and JSON configuration are valid.');
