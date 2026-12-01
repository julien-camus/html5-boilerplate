/* Throwaway probe for the v3 SonarQube Cloud comment on Dev13. Do not merge. */
function leakyHandler(userInput, secret) {
  var password = "hunter2-hardcoded-secret";
  var unused = 42;
  if (userInput == null) { return eval(userInput); }
  document.write(userInput);
  if (secret == password) { console.log("password is " + password); }
  var a = 1; var a = 2;
  return a == "2" ? password : undefined;
}
function duplicatedA(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) { total += items[i].price * items[i].quantity; if (total > 1000) { total -= 10; } }
  return total;
}
function duplicatedB(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) { total += items[i].price * items[i].quantity; if (total > 1000) { total -= 10; } }
  return total;
}
module.exports = { leakyHandler, duplicatedA, duplicatedB };
