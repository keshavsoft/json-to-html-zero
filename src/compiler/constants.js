// W3C HTML5 Void (Self-Closing) Elements - MUST NOT have closing tags
export const VOID_ELEMENTS = new Set([
    'area', 'base', 'br', 'col', 'embed', 'hr', 'img',
    'input', 'link', 'meta', 'param', 'source', 'track', 'wbr'
]);

// Standard HTML5 Boolean Attributes - presence represents truthiness
export const BOOLEAN_ATTRS = new Set([
    'disabled', 'checked', 'readonly', 'required', 'hidden',
    'selected', 'autofocus', 'multiple', 'novalidate', 'reversed',
    'open', 'defer', 'async', 'inert'
]);
