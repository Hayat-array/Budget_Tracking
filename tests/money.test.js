const test = require('node:test');
const assert = require('node:assert/strict');
const { parseMoneyToCents, formatMoney } = require('../money.js');

test('preserves decimal amounts exactly', () => {
  assert.equal(parseMoneyToCents('199.50'), 19950);
  assert.equal(parseMoneyToCents('0.01'), 1);
  assert.equal(parseMoneyToCents('200'), 20000);
});

test('addition and subtraction stay exact', () => {
  const budget = parseMoneyToCents('1000.00');
  const first = parseMoneyToCents('199.50');
  const second = parseMoneyToCents('0.30');
  assert.equal(formatMoney(budget - first - second), '800.20');
  assert.equal(formatMoney(first + second - second), '199.50');
});

test('rejects malformed or overprecise input', () => {
  for (const value of ['', 'abc', '12.345', '1e3', 'NaN']) {
    assert.ok(Number.isNaN(parseMoneyToCents(value)), value);
  }
});

test('formats negative and zero balances', () => {
  assert.equal(formatMoney(parseMoneyToCents('-1.25')), '-1.25');
  assert.equal(formatMoney(0), '0.00');
});
