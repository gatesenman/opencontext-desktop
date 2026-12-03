"use strict";

const DANGEROUS_KEYS = new Set(["__proto__", "prototype", "constructor"]);

function clone(value) {
	return JSON.parse(JSON.stringify(value));
}

function merge(base, patch) {
	const out = clone(base);
	for (const [key, value] of Object.entries(patch ?? {})) {
		if (DANGEROUS_KEYS.has(key)) continue;
		if (value && typeof value === "object" && !Array.isArray(value)) {
			out[key] = merge(base[key] ?? {}, value);
		} else if (value !== undefined) {
			out[key] = value;
		}
	}
	return out;
}

function clampPort(value, fallback, min = 1024, max = 65535) {
	const number = typeof value === "number" ? value : Number.parseInt(String(value), 10);
	if (!Number.isInteger(number) || number < min || number > max) return fallback;
	return number;
}

function sanitizeSettings(settings) {
	const out = { ...(settings ?? {}) };
	if ("port" in out) out.port = clampPort(out.port, 7421);
	if ("tokenProxyPort" in out) out.tokenProxyPort = clampPort(out.tokenProxyPort, 7431);
	return out;
}

module.exports = { clone, merge, clampPort, sanitizeSettings };
