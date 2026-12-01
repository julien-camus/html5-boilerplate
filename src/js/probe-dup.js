/* Throwaway probe: identical blocks for duplication. */
function a(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    total += items[i].price * items[i].quantity;
    if (total > 1000) { total -= 10; }
    if (items[i].discount) { total -= items[i].discount; }
    if (items[i].tax) { total += items[i].tax; }
  }
  return total;
}
function b(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    total += items[i].price * items[i].quantity;
    if (total > 1000) { total -= 10; }
    if (items[i].discount) { total -= items[i].discount; }
    if (items[i].tax) { total += items[i].tax; }
  }
  return total;
}
function c(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    total += items[i].price * items[i].quantity;
    if (total > 1000) { total -= 10; }
    if (items[i].discount) { total -= items[i].discount; }
    if (items[i].tax) { total += items[i].tax; }
  }
  return total;
}
function d(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    total += items[i].price * items[i].quantity;
    if (total > 1000) { total -= 10; }
    if (items[i].discount) { total -= items[i].discount; }
    if (items[i].tax) { total += items[i].tax; }
  }
  return total;
}
function e(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    total += items[i].price * items[i].quantity;
    if (total > 1000) { total -= 10; }
    if (items[i].discount) { total -= items[i].discount; }
    if (items[i].tax) { total += items[i].tax; }
  }
  return total;
}
module.exports = { a, b, c, d, e };
