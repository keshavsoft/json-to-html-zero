import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { returnString } from '../../src/v2/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const basePath = path.join(__dirname, 'base.html');
const specPath = path.join(__dirname, 'table.json');
const outputPath = path.join(__dirname, 'index.html');
const placeholder = '<!-- JSON_TO_HTML_OUTPUT -->';

const baseHtml = fs.readFileSync(basePath, 'utf8');
const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'));

const markerCount = baseHtml.split(placeholder).length - 1;
if (markerCount !== 1) {
    throw new Error(`The base.html file must contain the insertion marker exactly once; found ${markerCount}.`);
}

const generatedHtml = returnString(spec, 4);
const finalHtml = baseHtml.replace(placeholder, generatedHtml);

fs.writeFileSync(outputPath, finalHtml, 'utf8');

console.log('V2 HTML sample generated successfully.');
console.log(`Base template : ${basePath}`);
console.log(`JSON input    : ${specPath}`);
console.log(`HTML output   : ${outputPath}`);
console.log(`Generated HTML: ${generatedHtml.length} characters`);
