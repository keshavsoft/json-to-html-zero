import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// 1. Import from our new, clean, zero-dependency engine
import { returnString } from './src/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 2. Read the sample table JSON from json-to-dom
const sampleJsonPath = path.resolve(__dirname, '..', 'json-to-dom', 'samples', 'v42', 'table', 'table.json');

console.log('========================================================================');
console.log('  🚀 KeshavSoft json-to-html-zero Test Runner');
console.log('========================================================================');
console.log(`📂 Reading sample spec: ${sampleJsonPath}`);

const tableSpec = JSON.parse(fs.readFileSync(sampleJsonPath, 'utf8'));

console.log(`✓ Loaded JSON spec: <${tableSpec.tagName}> with ${tableSpec.children?.length || 0} child blocks`);

// 3. Compile the JSON spec to HTML using the new zero-dependency compiler
console.log('\n⚙️ Compiling JSON spec to HTML...');
const startTime = performance.now();

const compiledTableHtml = returnString(tableSpec, 12);

const endTime = performance.now();
const duration = (endTime - startTime).toFixed(3);

console.log(`✅ Compiled successfully in ${duration} ms!`);

// 4. Output the compiled HTML table to terminal
console.log('\n======================== COMPILED HTML5 OUTPUT ========================');
console.log(compiledTableHtml);
console.log('========================================================================\n');

// 5. Wrap in full preview card and save to output/index.html
const outputDir = path.resolve(__dirname, 'output');
fs.mkdirSync(outputDir, { recursive: true });

const fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>json-to-html-zero Output</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <style>
    body {
      background-color: #0b0f19;
      color: #cbd5e1;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      padding: 40px 20px;
      min-height: 100vh;
    }
    .preview-card {
      background-color: #111827;
      border: 1px solid #1f2937;
      border-radius: 12px;
      padding: 24px;
      box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5);
      max-width: 900px;
      margin: 0 auto;
    }
    .badge-compiler {
      background-color: #10b981;
      color: #ffffff;
      font-size: 0.75rem;
      padding: 4px 12px;
      border-radius: 20px;
      font-weight: 600;
    }
    .table-dark {
      background-color: #1e293b !important;
      border-color: #334155 !important;
    }
    .table-hover tbody tr:hover {
      background-color: rgba(255, 255, 255, 0.05);
      color: #f8fafc;
    }
    .border {
      border-color: #334155 !important;
    }
  </style>
</head>
<body>
  <div class="preview-card">
    <div class="d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom border-secondary">
      <div>
        <h4 class="mb-1 text-white">Stock Items Table Output</h4>
        <small class="text-secondary">Compiled 100% statically via <code>json-to-html-zero</code> (Zero JSDOM / Zero Dependencies)</small>
      </div>
      <span class="badge-compiler">Compiled in ${duration} ms ✓</span>
    </div>

    <div class="table-responsive">
${compiledTableHtml}
    </div>

    <div class="mt-4 pt-3 border-top border-secondary text-secondary small d-flex justify-content-between">
      <span>Source: <code>json-to-dom/samples/v42/table/table.json</code></span>
      <span>Engine: <code>@keshavsoft/json-to-html-zero</code></span>
    </div>
  </div>
</body>
</html>
`;

const outputPath = path.join(outputDir, 'index.html');
fs.writeFileSync(outputPath, fullHtml, 'utf8');

console.log(`💾 Saved HTML output to: ${outputPath}`);
console.log('🎉 Done! You can run this anytime with: node json-to-html-zero/run_table_test.js\n');
