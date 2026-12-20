import test from 'node:test';
import assert from 'node:assert/strict';
import { returnString as v1Compile } from '../src/v1/index.js';
import { returnString as v2Compile } from '../src/v2/index.js';
import { returnString as v3Compile } from '../src/v3/index.js';

test('v1: Basic element and children compilation', () => {
    const spec = {
        tagName: 'div',
        attributes: { id: 'container', class: 'box' },
        children: [
            { tagName: 'h1', textContent: 'Hello World' },
            { tagName: 'p', textContent: 'Welcome to KeshavSoft' }
        ]
    };

    const html = v1Compile(spec);
    assert.match(html, /<div id="container" class="box">/);
    assert.match(html, /<h1>Hello World<\/h1>/);
    assert.match(html, /<p>Welcome to KeshavSoft<\/p>/);
});

test('v2: W3C Void Elements (<col>, <input>, <img>) must not have closing tags', () => {
    const spec = {
        tagName: 'div',
        children: [
            { tagName: 'col', attributes: { width: '50%' } },
            { tagName: 'input', attributes: { type: 'text', name: 'user' } },
            { tagName: 'img', attributes: { src: 'logo.png', alt: 'Logo' } }
        ]
    };

    const html = v2Compile(spec);
    assert.match(html, /<col width="50%">/);
    assert.doesNotMatch(html, /<\/col>/);
    assert.match(html, /<input type="text" name="user">/);
    assert.doesNotMatch(html, /<\/input>/);
    assert.match(html, /<img src="logo.png" alt="Logo">/);
    assert.doesNotMatch(html, /<\/img>/);
});

test('v2: Boolean attributes handling', () => {
    const spec = {
        tagName: 'button',
        attributes: {
            type: 'submit',
            disabled: true,
            required: false
        },
        textContent: 'Save'
    };

    const html = v2Compile(spec);
    assert.match(html, /disabled/);
    assert.doesNotMatch(html, /required/);
    assert.doesNotMatch(html, /disabled="true"/);
});

test('v2: HTML Entity escaping', () => {
    const spec = {
        tagName: 'span',
        attributes: { title: 'Tom & Jerry' },
        textContent: '5 < 10 & 10 > 5'
    };

    const html = v2Compile(spec);
    assert.match(html, /title="Tom &amp; Jerry"/);
    assert.match(html, /5 &lt; 10 &amp; 10 &gt; 5/);
});

test('v2: Array of specification nodes', () => {
    const specs = [
        { tagName: 'span', textContent: 'Item 1' },
        { tagName: 'span', textContent: 'Item 2' }
    ];

    const html = v2Compile(specs);
    assert.match(html, /<span>Item 1<\/span>/);
    assert.match(html, /<span>Item 2<\/span>/);
});

test('v3: rawHtml slot, non-mutating classList, and globalThis.ks.jsonToHtml', () => {
    const rawHtml = v3Compile({
        tagName: 'div',
        rawHtml: '<strong>Trusted</strong>'
    });
    assert.equal(rawHtml, '<div><strong>Trusted</strong></div>');

    const attrs = Object.freeze({ id: 'card' });
    const spec = Object.freeze({
        tagName: 'section',
        classList: ['card', 'shadow-sm'],
        attributes: attrs,
        textContent: 'Ready'
    });
    const sectionHtml = v3Compile(spec);
    assert.equal(sectionHtml, '<section id="card" class="card shadow-sm">Ready</section>');
    assert.equal(attrs.class, undefined);

    assert.equal(typeof globalThis.ks?.jsonToHtml?.returnString, 'function');
    assert.equal(globalThis.ks.jsonToHtml.meta.version, 'v3');
});
