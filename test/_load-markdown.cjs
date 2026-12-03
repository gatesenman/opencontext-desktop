"use strict";
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const source = fs.readFileSync(path.join(__dirname, "../src/renderer/markdown.js"), "utf8");
const window = {};
vm.runInNewContext(source, { window, String, Math });
module.exports = { renderMarkdown: window.renderMarkdown };
