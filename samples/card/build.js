import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import jsonToHtml from '../../src/index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const spec = JSON.parse(fs.readFileSync(path.join(__dirname, 'card.json'), 'utf8'));

console.log('--- Sample 2: UI Card Component ---');
const html = jsonToHtml(spec);
console.log(html);
