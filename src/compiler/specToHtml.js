import { VOID_ELEMENTS, BOOLEAN_ATTRS } from './constants.js';
import { escapeHtml } from './escapeHtml.js';

/**
 * specToHtml - Core Recursive AST Compiler.
 * Compiles a KeshavSoft JSON specification into indented, valid static HTML5.
 * Zero DOM dependencies; runs at pure string execution speed.
 *
 * @param {Object} inArgs
 * @param {Object|Array} inArgs.inSpec - Declarative JSON node or array of nodes
 * @param {number} [inArgs.inIndent=0] - Leading space indentation
 * @returns {string} Formatted HTML5 string
 */
export const specToHtml = ({ inSpec, inIndent = 0 } = {}) => {
    const localSpec = inSpec;
    const localIndent = inIndent;

    if (localSpec === null || localSpec === undefined) return '';

    // Array of specs
    if (Array.isArray(localSpec)) {
        return localSpec
            .map((item) => specToHtml({ inSpec: item, inIndent: localIndent }))
            .join('\n');
    }

    // Leaf text or number node
    if (typeof localSpec === 'string' || typeof localSpec === 'number') {
        return ' '.repeat(localIndent) + escapeHtml(localSpec);
    }

    const spaces = ' '.repeat(localIndent);
    const tagName = (localSpec.tagName || 'div').toLowerCase();

    // 1. Build Attribute Dictionary
    let attrStr = '';
    const attrs = localSpec.attributes || {};

    // Support classList shortcut if present
    if (localSpec.classList && !attrs.class) {
        attrs.class = Array.isArray(localSpec.classList)
            ? localSpec.classList.join(' ')
            : localSpec.classList;
    }

    if (typeof attrs === 'object' && attrs !== null) {
        for (const [k, v] of Object.entries(attrs)) {
            const attrName = k.toLowerCase();
            if (BOOLEAN_ATTRS.has(attrName)) {
                // If boolean is true, output just the attribute name
                if (v && v !== 'false') attrStr += ` ${k}`;
            } else if (v !== null && v !== undefined) {
                attrStr += ` ${k}="${escapeHtml(v)}"`;
            }
        }
    }

    // 2. Void elements (self-closing without </tag>)
    if (VOID_ELEMENTS.has(tagName)) {
        return `${spaces}<${tagName}${attrStr}>`;
    }

    // 3. Leaf text element
    if (localSpec.textContent !== undefined && localSpec.textContent !== null && (!localSpec.children || localSpec.children.length === 0)) {
        return `${spaces}<${tagName}${attrStr}>${escapeHtml(localSpec.textContent)}</${tagName}>`;
    }

    // 4. Container with children
    if (Array.isArray(localSpec.children) && localSpec.children.length > 0) {
        const childHtmls = localSpec.children
            .map((child) => {
                if (typeof child === 'string' || typeof child === 'number') {
                    return `${spaces}    ${escapeHtml(child)}`;
                }
                return specToHtml({ inSpec: child, inIndent: localIndent + 4 });
            })
            .join('\n');
        return `${spaces}<${tagName}${attrStr}>\n${childHtmls}\n${spaces}</${tagName}>`;
    }

    return `${spaces}<${tagName}${attrStr}></${tagName}>`;
};

export default specToHtml;
