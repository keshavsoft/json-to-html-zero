# @keshavsoft/json-to-html-zero

> **Zero-dependency, pure JavaScript compiler** that translates declarative JSON specifications into clean, standard-compliant HTML5 strings.

---

## ⚡ Why Zero Dependencies?
Traditional tools rely on **JSDOM** or headless browser instances to serialize HTML strings. That brings 50+ third-party packages, massive memory usage, and slow cold-start times.

`json-to-html-zero` compiles directly from JSON to HTML5 using an **Abstract Syntax Tree (AST) recursive walker**:
- 🚀 **Sub-millisecond execution** (~0.3 ms for 100+ tags).
- 📦 **0 external dependencies** (0 kB node_modules).
- 🛡️ **Handles W3C void tags** (`<col>`, `<img>`, `<input>`) and boolean attributes correctly.
- 🔒 **Built-in HTML entity escaping** to protect against malformed markup.
