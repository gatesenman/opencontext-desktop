"use strict";

const crypto = require("node:crypto");

/**
 * Match an HTTP Authorization header against issued access tokens.
 * The scheme is case-insensitive; any Unicode/ASCII whitespace may
 * separate `Bearer` from the token (tabs included).
 */
function matchBearer(header, tokens) {
	const value = String(header ?? "").trim();
	const matched = /^bearer[ \t\u00a0]+(.+)$/i.exec(value);
	if (!matched) return null;
	const raw = matched[1].trim();
	return (tokens ?? []).find((token) => {
		const a = Buffer.from(String(token.value));
		const b = Buffer.from(raw);
		return a.length === b.length && crypto.timingSafeEqual(a, b);
	}) ?? null;
}

module.exports = { matchBearer };
