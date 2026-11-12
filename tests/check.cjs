'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const utils = require('../assets/js/utils.js');

// Removing escaping, query normalization, or currency conversion breaks these checks.
const payload = `<img src=x onerror="alert('x')"> &`;
assert.equal(utils.escapeHTML(payload), '&lt;img src=x onerror=&quot;alert(&#39;x&#39;)&quot;&gt; &amp;');
assert.equal(utils.escapeHTML(42), '42');
assert.equal(utils.escapeHTML('Catalogify'), 'Catalogify');
const products = [
  { title: 'MacBook Air', spec: '32GB RAM' },
  { title: 'Sony Headphones', spec: 'Noise Canceller' }
];
assert.deepEqual(utils.filterProducts(products, '  MACBOOK  '), [products[0]]);
assert.deepEqual(utils.filterProducts(products, 'noise'), [products[1]]);
assert.deepEqual(utils.filterProducts(products, payload), []);
assert.deepEqual(utils.filterProducts(products, ''), products);
assert.notEqual(utils.filterProducts(products, ''), products);
assert.deepEqual(utils.filterProducts(products, 'missing'), []);
assert.equal(utils.formatPrice(24999000, 'IDR', 15800), 'Rp 24.999.000');
assert.equal(utils.formatPrice(31600, 'USD', 15800), '$2');
assert.equal(utils.formatPrice(23700, 'USD', 15800), '$2');
assert.equal(utils.formatPrice(0, 'IDR', 15800), 'Rp 0');

// Minimal DOM boundary for exercising the actual browser functions without dependencies.
const elements = Object.fromEntries(['sn-input', 'warranty-result', 'main-viewport', 'global-search', 'chat-input', 'chat-box'].map(id => [id, { value: '', innerHTML: '', className: '' }]));
const timers = [];
const context = vm.createContext({
  CatalogifyUtils: utils,
  window: { addEventListener() {} },
  document: { getElementById: id => elements[id], querySelector: () => null },
  setTimeout: fn => timers.push(fn)
});
vm.runInContext(fs.readFileSync(path.join(__dirname, '../assets/js/app.js'), 'utf8'), context);
elements['sn-input'].value = payload;
context.checkWarranty();
assert.ok(elements['warranty-result'].innerHTML.includes(utils.escapeHTML(payload.toUpperCase())));
assert.ok(!elements['warranty-result'].innerHTML.includes('<IMG'));
elements['chat-input'].value = payload;
vm.runInContext('state.currentMenu = 6', context);
context.sendChatMessage();
assert.ok(elements['main-viewport'].innerHTML.includes(utils.escapeHTML(payload)));
assert.ok(!elements['main-viewport'].innerHTML.includes(payload));
timers.shift()();
assert.ok(elements['main-viewport'].innerHTML.includes('Terima kasih atas pertanyaannya!'));
vm.runInContext('state.currentMenu = 1', context);
elements['main-viewport'].innerHTML = 'already rendered';
elements['global-search'].value = '  Sony  ';
context.triggerSearch();
assert.ok(elements['main-viewport'].innerHTML.includes('Menampilkan 1 Produk Elektronik'));
console.log('Catalogify escaping, filtering, price, warranty, chat, and search checks passed.');
