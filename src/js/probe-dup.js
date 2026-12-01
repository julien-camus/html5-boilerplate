/* Throwaway probe: identical 15-line blocks, to exceed the duplication threshold. */
function summarizeA(orders, rates, discounts) {
  var summary = { total: 0, taxed: 0, discounted: 0, lines: [] };
  for (var i = 0; i < orders.length; i++) {
    var order = orders[i];
    var base = order.price * order.quantity;
    var tax = base * (rates[order.region] || 0);
    var discount = discounts[order.code] ? base * discounts[order.code] : 0;
    summary.total += base;
    summary.taxed += tax;
    summary.discounted += discount;
    summary.lines.push({ id: order.id, net: base + tax - discount, region: order.region });
  }
  summary.grand = summary.total + summary.taxed - summary.discounted;
  return summary;
}
function summarizeB(orders, rates, discounts) {
  var summary = { total: 0, taxed: 0, discounted: 0, lines: [] };
  for (var i = 0; i < orders.length; i++) {
    var order = orders[i];
    var base = order.price * order.quantity;
    var tax = base * (rates[order.region] || 0);
    var discount = discounts[order.code] ? base * discounts[order.code] : 0;
    summary.total += base;
    summary.taxed += tax;
    summary.discounted += discount;
    summary.lines.push({ id: order.id, net: base + tax - discount, region: order.region });
  }
  summary.grand = summary.total + summary.taxed - summary.discounted;
  return summary;
}
function summarizeC(orders, rates, discounts) {
  var summary = { total: 0, taxed: 0, discounted: 0, lines: [] };
  for (var i = 0; i < orders.length; i++) {
    var order = orders[i];
    var base = order.price * order.quantity;
    var tax = base * (rates[order.region] || 0);
    var discount = discounts[order.code] ? base * discounts[order.code] : 0;
    summary.total += base;
    summary.taxed += tax;
    summary.discounted += discount;
    summary.lines.push({ id: order.id, net: base + tax - discount, region: order.region });
  }
  summary.grand = summary.total + summary.taxed - summary.discounted;
  return summary;
}
function summarizeD(orders, rates, discounts) {
  var summary = { total: 0, taxed: 0, discounted: 0, lines: [] };
  for (var i = 0; i < orders.length; i++) {
    var order = orders[i];
    var base = order.price * order.quantity;
    var tax = base * (rates[order.region] || 0);
    var discount = discounts[order.code] ? base * discounts[order.code] : 0;
    summary.total += base;
    summary.taxed += tax;
    summary.discounted += discount;
    summary.lines.push({ id: order.id, net: base + tax - discount, region: order.region });
  }
  summary.grand = summary.total + summary.taxed - summary.discounted;
  return summary;
}
module.exports = { summarizeA, summarizeB, summarizeC, summarizeD };
