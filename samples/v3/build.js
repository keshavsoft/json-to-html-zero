import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import returnString from '../../src/v3/index.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const spec = JSON.parse(fs.readFileSync(path.join(here, 'page.json'), 'utf8'));
const html = `<!doctype html>\n<html lang="en">\n<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>V3 Sample</title></head>\n<body>\n${returnString(spec)}\n</body>\n</html>\n`;
fs.writeFileSync(path.join(here, 'index.html'), html);
console.log('Generated samples/v3/index.html');
