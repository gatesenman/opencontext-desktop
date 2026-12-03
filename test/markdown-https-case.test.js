"use strict";
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { renderMarkdown } = require("./_load-markdown.cjs");

describe("markdown link schemes", () => {
	it("recognizes uppercase HTTPS URLs", () => {
		const html = renderMarkdown("[docs](HTTPS://Example.COM/a)");
		assert.match(html, /href="https:\/\/Example\.COM\/a"/i);
		assert.match(html, /<a /);
	});
});
