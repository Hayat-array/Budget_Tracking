// Represent money as integer cents to avoid floating-point rounding errors.
// Invalid amounts return NaN so the caller can display a validation error.
function parseMoneyToCents(value) {
  const text = String(value ?? '').trim();
  if (!/^-?\d+(?:\.\d{1,2})?$/.test(text)) return NaN;
  const negative = text.startsWith('-');
  const digits = negative ? text.slice(1) : text;
  const [whole, fraction = ''] = digits.split('.');
  const cents = Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
  return Number.isSafeInteger(cents) ? (negative ? -cents : cents) : NaN;
}

function formatMoney(cents) {
  return (cents / 100).toFixed(2);
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { parseMoneyToCents, formatMoney };
}
