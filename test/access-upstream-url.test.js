"use strict";
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { upstreamUrl } = require("../src/main/access-url");

describe("upstreamUrl", () => {
	const target = "http://127.0.0.1:7421";
	it("joins a normal request path", () => {
		assert.equal(upstreamUrl(target, "/status?x=1"), "http://127.0.0.1:7421/status?x=1");
	});
	it("rejects userinfo smuggling via a request url starting with @", () => {
		assert.throws(() => upstreamUrl(target, "@evil.example"), /refused|invalid/i);
	});
	it("rejects absolute or protocol-relative request urls", () => {
		assert.throws(() => upstreamUrl(target, "http://evil.example/"), /refused|invalid/i);
		assert.throws(() => upstreamUrl(target, "//evil.example/secret"), /refused|invalid/i);
	});
});
