/* Throwaway probe: constructs that SonarQube reports as Security Hotspots. */
const crypto = require("crypto");
function token() { return Math.random().toString(36).slice(2); }
function weakHash(s) { return crypto.createHash("md5").update(s).digest("hex"); }
function insecureUrl() { return "http://example.com/api"; }
module.exports = { token, weakHash, insecureUrl };
