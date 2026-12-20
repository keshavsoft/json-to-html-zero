import { VOID_ELEMENTS, BOOLEAN_ATTRS } from './constants.js';
import { escapeHtml } from './escapeHtml.js';

/**
 * specToHtml (v3) - V2-compatible compiler with an explicit rawHtml slot.
 *
 * Capabilities:
 * - W3C void element enforcement (<col>, <input>, <img>, etc.)
 * - Strict boolean attribute handling (disabled, checked, etc.)
 * - Safe HTML entity escaping for text and attributes
 * - Mixed-content and deep tree preservation
 * - Zero external dependencies; native V8 execution speed
 *
 * @param {Object} inArgs
 * @param {Object|Array} inArgs.inSpec - The specification node or array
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

    // 1. Build Attribute Dictionary (shallow copy to avoid mutating caller specs)
    let attrStr = '';
    const attrs = localSpec.attributes && typeof localSpec.attributes === 'object'
        ? { ...localSpec.attributes }
        : {};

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
                // If boolean is truthy, output attribute name only
                if (v && v !== 'false') attrStr += ` ${k}`;
            } else if (v !== null && v !== undefined) {
                attrStr += ` ${k}="${escapeHtml(v)}"`;
            }
        }
    }

    // Explicit trusted-HTML slot for composing already-rendered library fragments.
    if (typeof localSpec.rawHtml === 'string') {
        return `${spaces}<${tagName}${attrStr}>${localSpec.rawHtml}</${tagName}>`;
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
