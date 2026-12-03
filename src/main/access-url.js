"use strict";

/**
 * Join the local daemon origin with an incoming request URL.
 * Only same-origin path requests are accepted — absolute URLs, protocol-
 * relative URLs and userinfo smuggling (@host) are rejected.
 */
function upstreamUrl(target, requestUrl) {
	const path = String(requestUrl ?? "");
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("@") || path.includes("\\")) {
		throw new Error("invalid request url refused");
	}
	const origin = new URL(target);
	const resolved = new URL(path, origin.origin + "/");
	if (resolved.origin !== origin.origin || resolved.username || resolved.password) {
		throw new Error("invalid request url refused");
	}
	return resolved.href;
}

module.exports = { upstreamUrl };
