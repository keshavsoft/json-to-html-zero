/**
 * specToHtml (v1) - Baseline recursive AST compiler.
 *
 * @param {Object} inArgs
 * @param {Object|Array} inArgs.inSpec - The specification node or array
 * @param {number} [inArgs.inIndent=0] - Leading space indentation
 * @returns {string} HTML string
 */
export const specToHtml = ({ inSpec, inIndent = 0 } = {}) => {
    const localSpec = inSpec;
    const localIndent = inIndent;

    if (localSpec === null || localSpec === undefined) return '';

    if (Array.isArray(localSpec)) {
        return localSpec.map((item) => specToHtml({ inSpec: item, inIndent: localIndent })).join('\n');
    }

    if (typeof localSpec === 'string' || typeof localSpec === 'number') {
        return ' '.repeat(localIndent) + String(localSpec);
    }

    const spaces = ' '.repeat(localIndent);
    const tagName = (localSpec.tagName || 'div').toLowerCase();

    let attrStr = '';
    if (localSpec.attributes && typeof localSpec.attributes === 'object') {
        for (const [k, v] of Object.entries(localSpec.attributes)) {
            attrStr += ` ${k}="${String(v).replace(/"/g, '&quot;')}"`;
        }
    }

    const voidElements = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
    if (voidElements.has(tagName)) {
        return `${spaces}<${tagName}${attrStr}>`;
    }

    if (localSpec.textContent !== undefined && localSpec.textContent !== null && (!localSpec.children || localSpec.children.length === 0)) {
        return `${spaces}<${tagName}${attrStr}>${localSpec.textContent}</${tagName}>`;
    }

    if (Array.isArray(localSpec.children) && localSpec.children.length > 0) {
        const childHtmls = localSpec.children.map((child) => {
            if (typeof child === 'string' || typeof child === 'number') {
                return `${spaces}    ${child}`;
            }
            return specToHtml({ inSpec: child, inIndent: localIndent + 4 });
        }).join('\n');
        return `${spaces}<${tagName}${attrStr}>\n${childHtmls}\n${spaces}</${tagName}>`;
    }

    return `${spaces}<${tagName}${attrStr}></${tagName}>`;
};

export default specToHtml;
