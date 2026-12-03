"use strict";
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { merge, sanitizeSettings } = require("../src/main/config-merge");

describe("config merge", () => {
	it("does not pollute Object.prototype via __proto__", () => {
		const base = { installed: false, settings: { port: 7421 } };
		const out = merge(base, JSON.parse('{"__proto__": {"polluted": true}}'));
		assert.equal({}.polluted, undefined);
		assert.equal(out.polluted, undefined);
		assert.equal(out.installed, false);
	});
	it("coerces and validates listen ports", () => {
		const s = sanitizeSettings({ port: "7421", tokenProxyPort: 80 });
		assert.equal(s.port, 7421);
		assert.equal(s.tokenProxyPort, 7431); // 80 is privileged / out of desktop range, fall back
	});
});
