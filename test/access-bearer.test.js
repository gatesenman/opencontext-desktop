"use strict";
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { matchBearer } = require("../src/main/access-auth");

const tokens = [{ id: "1", value: "oc_secret-token-value-aaaa" }];

describe("matchBearer", () => {
	it("accepts BEARER followed by a tab before the token", () => {
		assert.equal(matchBearer("BEARER\toc_secret-token-value-aaaa", tokens)?.id, "1");
	});
	it("rejects a missing or non-bearer scheme", () => {
		assert.equal(matchBearer("oc_secret-token-value-aaaa", tokens), null);
		assert.equal(matchBearer("Basic oc_secret-token-value-aaaa", tokens), null);
	});
});
