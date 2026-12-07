// node_modules/@ui-sdk/core/dist/foundation/text/locale.js
function e(e) {
	try {
		return Intl.getCanonicalLocales(e ? e.split(/[.@]/)[0].replaceAll("_", "-") : [])[0];
	} catch {}
}
function t() {
	if (typeof navigator < "u") return e(navigator.languages?.[0] ?? navigator.language);
}
function n(n) {
	if (typeof document < "u") return e((n ?? document.documentElement).closest("[lang]")?.getAttribute("lang")) ?? t();
}
function r(e, t) {
	let r = () => t(n(e) ?? null);
	e.isConnected ? r() : queueMicrotask(r);
}
var i = (e) => e.locale ?? e.pageLocale ?? "en-US", a = "abcdefghijklmnopqrstuvwxyz", o = /\p{Diacritic}/gu, s = /\p{Script=Latin}/u, c = /^[\u0000-\u007f]*$/, l = /^(tr|az|lt)\b/i;
function u(e) {
	let t = new Intl.Collator(e, {
		sensitivity: "base",
		usage: "search"
	}), n = l.test(e ?? "") ? (t) => t.toLocaleLowerCase(e) : (e) => e.toLowerCase(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
	function u(e) {
		let i = r.get(e);
		if (i !== void 0) return i;
		let c = n(e);
		if (e < "") return r.set(e, c), c;
		let l = n(e.normalize("NFD").replace(o, ""));
		return l.length === e.length && l !== c && t.compare(e, l) === 0 ? i = l : s.test(e) && (i = [...a].find((n) => t.compare(e, n) === 0)), i ??= c.length === e.length ? c : e, r.set(e, i), i;
	}
	function d(e) {
		let t = i.get(e);
		if (t !== void 0) return t;
		if (c.test(e)) t = n(e);
		else {
			t = "";
			for (let n of e) t += u(n);
		}
		return i.size > 5e4 && i.clear(), i.set(e, t), t;
	}
	return {
		locale: e,
		fold: d
	};
}
var d, f = !1;
function p() {
	return d ||= (!f && typeof window < "u" && (f = !0, window.addEventListener("languagechange", () => d = void 0)), u(t()));
}
var m = (e) => p().fold(e);
function h(e) {
	let t = 0;
	for (; t < e.length && e.charCodeAt(t) <= 32;) t++;
	return t;
}
var g = /* @__PURE__ */ new Set([
	" ",
	"-",
	"_",
	"/",
	".",
	":",
	",",
	"(",
	")",
	"[",
	"]",
	"@",
	"#"
]), _ = (e, t) => t === 0 || g.has(e[t - 1]);
function v(e, t, n) {
	let r = m(t.trim());
	if (!r) return [];
	let i = m(e), a = i.indexOf(r);
	if (n === "startsWith") {
		let e = h(i);
		return i.startsWith(r, e) ? [{
			start: e,
			end: e + r.length
		}] : [];
	}
	if (a !== -1) {
		let e = n === "fuzzy" ? y(i, r, a) : a;
		return [{
			start: e,
			end: e + r.length
		}];
	}
	return n === "fuzzy" ? b(i, r) : [];
}
function y(e, t, n) {
	for (let r = n; r !== -1; r = e.indexOf(t, r + 1)) if (_(e, r)) return r;
	return n;
}
function b(e, t) {
	let n = [], r = 0;
	for (let i of t) {
		if (i === " ") continue;
		let t = e.indexOf(i, r);
		if (t === -1) return [];
		let a = n.at(-1);
		a && a.end === t ? a.end = t + 1 : n.push({
			start: t,
			end: t + 1
		}), r = t + 1;
	}
	return n;
}
function x(e, t) {
	if (!t.length) return [{
		text: e,
		match: !1
	}];
	let n = [], r = 0;
	for (let { start: i, end: a } of t) i > r && n.push({
		text: e.slice(r, i),
		match: !1
	}), n.push({
		text: e.slice(i, a),
		match: !0
	}), r = a;
	return r < e.length && n.push({
		text: e.slice(r),
		match: !1
	}), n;
}
// node_modules/@ui-sdk/core/dist/foundation/text/typeahead.js
var S = (e) => m(e).trim();
function C(e) {
	return e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey;
}
function w(e) {
	let t = "", n = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
	for (; n.nextNode();) {
		let r = n.currentNode, i = r.parentElement?.closest("[aria-hidden=\"true\"], [hidden]");
		(!i || !e.contains(i) || i === e && i.getAttribute("aria-hidden") !== "true") && (t += r.textContent);
	}
	return t;
}
function T(e) {
	return w(e).replace(/\s+/g, " ").trim() || (e.getAttribute("aria-label") ?? "");
}
function E(e, t) {
	return t.length === 1 ? e + 1 : Math.max(e, 0);
}
function D(e = 500) {
	let t = "", n = "", r = !1, i;
	function a() {
		t = "", n = "", r = !1, clearTimeout(i);
	}
	function o(e, t, n) {
		let r = e.length;
		for (let i = 0; i < r; i++) {
			let a = ((n + i) % r + r) % r;
			if (S(e[a]).startsWith(t)) return a;
		}
		return -1;
	}
	function s(s, c, l) {
		if (s.length !== 1 || s === " " && !t) return -1;
		clearTimeout(i), i = setTimeout(a, e);
		let u = S(s) || s;
		if (r = u === n && (r || t.length === 1), n = u, t += u, r) {
			let e = o(c, t, Math.max(l, 0));
			return e === -1 ? o(c, u, E(l, u)) : e;
		}
		return o(c, t, E(l, t));
	}
	return Object.assign(s, {
		reset: a,
		active: () => t.length > 0
	});
}
export { m as a, x as c, w as i, r as l, C as n, h as o, T as r, v as s, D as t, i as u };
