# @keshavsoft/json-to-html-zero

Zero-dependency physical and static JSON specification to HTML5 compiler.

A pure JavaScript Abstract Syntax Tree (AST) recursive compiler that transforms declarative JSON specifications into clean, standards-compliant HTML5 strings without JSDOM, Virtual DOM, or external dependencies.

[![npm version](https://img.shields.io/npm/v/@keshavsoft/json-to-html-zero.svg)](https://www.npmjs.com/package/@keshavsoft/json-to-html-zero)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-success.svg)](package.json)
[![Live Demo](https://img.shields.io/badge/Live-Demo%20%26%20Showcase-emerald.svg)](https://keshavsoft.github.io/json-to-html-zero/)

---

## The Story & Philosophy

In modern web development, compiling data into HTML often drags in heavy runtime dependencies like JSDOM or headless browsers, requiring dozens of nested npm packages and significant memory overhead.

`json-to-html-zero` takes a different path: **Pure Recursive AST Compilation**.

By treating declarative JSON specifications as an Abstract Syntax Tree, it serializes clean HTML5 directly using pure language primitives.

### The 4-Pillar KeshavSoft Ecosystem

```
                            ┌─────────────────────────┐
                            │    Live Browser DOM     │
                            └────────────┬────────────┘
                                         │
                               tag-to-json (Inspector)
                                         │
                                         ▼
                            ┌─────────────────────────┐
                            │  KeshavSoft JSON Spec   │
                            │ ({tagName, attrs, ...}) │
                            └────────────┬────────────┘
                    ┌────────────────────┼────────────────────┐
                    │                                         │
              json-to-dom                               json-to-html-zero
          (Dynamic Client DOM)                     (Zero-Dependency Compiler)
                    │                                         │
                    ▼                                         ▼
             Live Browser UI                            Static HTML5
            (#targetHtmlId)                             (Pure String)
```

1. **`tag-to-json`**: Extracts live DOM elements from any webpage into clean JSON specs.
2. **`monaco-json-studio`**: Visualizes and edits declarative JSON specs with static scaffolding.
3. **`json-to-dom`**: Dynamically mounts specs to a live browser container at runtime.
4. **`json-to-html-zero`**: Compiles specs ahead-of-time (AOT) into 100% static, production-ready HTML5.

---

## Features

- ⚡ **Zero Dependencies**: 0 kB external packages. Runs instantly on any standard Node.js or browser environment.
- 🚀 **Sub-Millisecond Performance**: Compiles 100+ nested tags in under 1 millisecond.
- 🛡️ **W3C Void Elements Compliance**: Strictly handles self-closing tags (`<col>`, `<img>`, `<input>`, `<link>`, `<meta>`) without trailing tags.
- 🏷️ **Smart Boolean Attributes**: Correctly formats HTML5 booleans (`disabled`, `checked`, `required`).
- 🔒 **Safe Entity Escaping**: Automatically sanitizes attribute values and text content (`&`, `<`, `>`, `"`).
- 📦 **Dual Versioning**: Provides both `v1` (minimal recursive walker) and `v2` (production-grade with validation guards).

---

## Installation & CLI Usage

### Instant Run via NPX:

```bash
# Compile a JSON spec into an HTML file
npx @keshavsoft/json-to-html-zero table.json table.html

# Compile with 2-space indentation
npx @keshavsoft/json-to-html-zero spec.json --indent=2

# Output directly to stdout
npx @keshavsoft/json-to-html-zero card.json
```

---

## Programmatic Usage (ES Modules)

```javascript
import jsonToHtml, { returnString } from "@keshavsoft/json-to-html-zero";

const spec = {
  tagName: "table",
  attributes: { class: "table table-striped" },
  children: [
    {
      tagName: "thead",
      children: [
        {
          tagName: "tr",
          children: [
            { tagName: "th", textContent: "Item" },
            { tagName: "th", textContent: "Status" }
          ]
        }
      ]
    },
    {
      tagName: "tbody",
      children: [
        {
          tagName: "tr",
          children: [
            { tagName: "td", textContent: "Bolt 0.09mm" },
            { tagName: "td", textContent: "In Stock" }
          ]
        }
      ]
    }
  ]
};

// 1. Direct compilation
const html = jsonToHtml(spec);
console.log(html);

// 2. Or with custom indentation
const indentedHtml = returnString(spec, 4);
```

### Version Targeting

```javascript
// Target specific version engines
import { returnString as v1Compile } from "@keshavsoft/json-to-html-zero/v1";
import { returnString as v2Compile } from "@keshavsoft/json-to-html-zero/v2";
```

---

## Specification Schema

Each specification node adheres to the KeshavSoft declarative schema:

| Property | Type | Description |
| :--- | :--- | :--- |
| `tagName` | `string` | W3C HTML element name (e.g. `"div"`, `"table"`, `"span"`). Defaults to `"div"`. |
| `attributes` | `object` | Key-value dictionary of HTML attributes (`class`, `id`, `style`, `data-*`). |
| `textContent` | `string` | Text content for leaf elements. |
| `children` | `array` | Array of child specification nodes or raw text strings. |

---

## License

MIT © KeshavSoft
