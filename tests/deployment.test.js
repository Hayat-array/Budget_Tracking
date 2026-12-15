const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const config = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

test('Vercel serves the repository root where index.html exists', () => {
  assert.equal(config.outputDirectory, '.');
  assert.equal(config.framework, null);
  assert.ok(fs.existsSync(path.join(root, config.outputDirectory, 'index.html')));
});

test('homepage references assets deployed from the root', () => {
  for (const asset of ['/script.js', '/money.js', '/style.css', '/public/logo.png']) {
    assert.ok(fs.existsSync(path.join(root, asset.slice(1))), `Missing ${asset}`);
  }
  assert.match(html, /src="\/money\.js"/);
  assert.match(html, /src="\/script\.js"/);
  assert.match(html, /href="\/style\.css"/);
});

test('HTML contains the required budget and expense controls', () => {
  for (const id of ['total-amount', 'user-amount', 'product-title', 'total-amount-button', 'check-amount', 'list']) {
    assert.ok(html.includes(`id="${id}"`), `Missing ${id}`);
  }
});

test('HTML div wrappers are balanced', () => {
  let depth = 0;
  for (const tag of html.match(/<\/?div\b[^>]*>/g) || []) {
    depth += tag.startsWith('</') ? -1 : 1;
    assert.ok(depth >= 0, 'Unexpected closing div');
  }
  assert.equal(depth, 0, 'Unclosed div');
});
