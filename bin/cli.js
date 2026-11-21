#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { returnString } from '../src/index.js';

const args = process.argv.slice(2);

function printHelp() {
    console.log(`
========================================================================
  🚀 @keshavsoft/json-to-html-zero
  Zero-Dependency Declarative JSON Specification to HTML5 Compiler
========================================================================

Usage:
  npx @keshavsoft/json-to-html-zero <inputFile.json> [outputFile.html] [options]

Arguments:
  <inputFile.json>    Path to declarative JSON specification file
  [outputFile.html]   Optional destination path for compiled HTML
                      (If omitted, output is printed to stdout)

Options:
  -i, --indent=<n>    Leading indentation spaces (default: 0)
  -v, --version       Show package version
  -h, --help          Show this guide

Examples:
  npx @keshavsoft/json-to-html-zero table.json table.html
  npx @keshavsoft/json-to-html-zero spec.json --indent=2
========================================================================
`);
}

if (args.length === 0 || args.includes('-h') || args.includes('--help')) {
    printHelp();
    process.exit(0);
}

if (args.includes('-v') || args.includes('--version')) {
    console.log(`@keshavsoft/json-to-html-zero v1.0.0`);
    process.exit(0);
}

// Parse input & output paths
let inputPath = null;
let outputPath = null;
let indent = 0;

for (const arg of args) {
    if (arg.startsWith('--indent=')) {
        indent = parseInt(arg.split('=')[1], 10) || 0;
    } else if (!arg.startsWith('-')) {
        if (!inputPath) {
            inputPath = arg;
        } else if (!outputPath) {
            outputPath = arg;
        }
    }
}

if (!inputPath) {
    console.error('❌ Error: Missing required <inputFile.json>');
    printHelp();
    process.exit(1);
}

const resolvedInput = path.resolve(process.cwd(), inputPath);

if (!fs.existsSync(resolvedInput)) {
    console.error(`❌ Error: File not found at: ${resolvedInput}`);
    process.exit(1);
}

try {
    const rawContent = fs.readFileSync(resolvedInput, 'utf8');
    const jsonSpec = JSON.parse(rawContent);

    const compiledHtml = returnString(jsonSpec, indent);

    if (outputPath) {
        const resolvedOutput = path.resolve(process.cwd(), outputPath);
        fs.mkdirSync(path.dirname(resolvedOutput), { recursive: true });
        fs.writeFileSync(resolvedOutput, compiledHtml, 'utf8');
        console.log(`✓ Compiled ${resolvedInput} -> ${resolvedOutput}`);
    } else {
        console.log(compiledHtml);
    }
} catch (err) {
    console.error(`❌ Compilation failed:`, err.message);
    process.exit(1);
}
