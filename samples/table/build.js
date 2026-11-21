import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import jsonToHtml from '../../src/index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const spec = JSON.parse(fs.readFileSync(path.join(__dirname, 'table.json'), 'utf8'));

console.log('--- Sample 1: Data Table ---');
const html = jsonToHtml(spec);
console.log(html);
