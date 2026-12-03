"use strict";
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { renderMarkdown } = require("./_load-markdown.cjs");

describe("markdown URLs with parentheses", () => {
	it("keeps balanced parentheses inside the href", () => {
		const html = renderMarkdown("[Foo](https://en.wikipedia.org/wiki/Foo_(bar))");
		assert.match(html, /href="https:\/\/en\.wikipedia\.org\/wiki\/Foo_\(bar\)"/);
	});
});
