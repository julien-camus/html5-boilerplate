/* Throwaway probe: constructs the JavaScript analyser reports as Security Hotspots. */
const childProcess = require("child_process");
const cors = require("cors");
const express = require("express");

const app = express();
app.use(cors({ origin: "*" }));

function run(cmd) { return childProcess.exec(cmd); }
function lookup() { return fetch("http://192.168.1.10/api/status"); }
function matcher(input) { return /^(a+)+$/.test(input); }
function unsafeCookie(res) { res.cookie("session", "abc123"); }

module.exports = { app, run, lookup, matcher, unsafeCookie };
