// node_modules/@ui-sdk/core/dist/foundation/focus/collection.js
function e(e, n, r) {
	if (n === "both") return t(e, r) ?? (e === "Home" ? "first" : e === "End" ? "last" : void 0);
	let i = n === "vertical" ? "ArrowDown" : r ? "ArrowLeft" : "ArrowRight", a = n === "vertical" ? "ArrowUp" : r ? "ArrowRight" : "ArrowLeft";
	if (e === i) return 1;
	if (e === a) return -1;
	if (e === "Home") return "first";
	if (e === "End") return "last";
}
function t(e, t) {
	if (e === "ArrowDown" || e === (t ? "ArrowLeft" : "ArrowRight")) return 1;
	if (e === "ArrowUp" || e === (t ? "ArrowRight" : "ArrowLeft")) return -1;
}
function n(e, t = null) {
	let n = e.filter((e) => e.focusable);
	if (t !== null && n.some((e) => e.key === t)) return t;
	let r = n.filter((e) => !e.disabled);
	return (r.find((e) => e.preferred) ?? r[0] ?? n[0])?.key ?? null;
}
function r(e, t) {
	return e === "Home" || e === "End" ? !0 : e === "ArrowUp" || e === "ArrowDown" ? t.usesUpDown : e !== "ArrowLeft" && e !== "ArrowRight" || t.start === null || t.end === null ? !1 : t.start === t.end ? e === (t.rtl ? "ArrowRight" : "ArrowLeft") ? t.start > 0 : t.end < t.length : !0;
}
function i(e, t, n, r) {
	if (t === "first") return 0;
	if (t === "last") return n - 1;
	let i = e + t;
	return r ? (i % n + n) % n : Math.max(0, Math.min(n - 1, i));
}
function a(e, t, n, r, i = 0, a = 0) {
	return n - i < e ? Math.max(0, n - i) : n + r + a > e + t ? Math.max(0, n + r + a - t) : e;
}
export { e as a, a as i, i as n, n as r, r as t };
