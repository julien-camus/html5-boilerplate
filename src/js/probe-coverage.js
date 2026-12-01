/* Throwaway probe: new code with no tests, to push coverage on new code down. */
function classify(n) {
  if (n < 0) { return "negative"; }
  if (n === 0) { return "zero"; }
  if (n < 10) { return "small"; }
  if (n < 100) { return "medium"; }
  if (n < 1000) { return "large"; }
  return "huge";
}
function pick(list, kind) {
  const out = [];
  for (const item of list) { if (classify(item) === kind) { out.push(item); } }
  return out;
}
module.exports = { classify, pick };
