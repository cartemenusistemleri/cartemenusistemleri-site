// node_modules/@ui-sdk/core/dist/foundation/platform/style.js
function e(e, t, n) {
	let r = e.style.getPropertyValue(t), i = e.style.getPropertyPriority(t);
	e.style.setProperty(t, n);
	let a = e.style.getPropertyValue(t);
	return () => {
		e.style.getPropertyValue(t) === a && (r ? e.style.setProperty(t, r, i) : e.style.removeProperty(t));
	};
}
var t = /* @__PURE__ */ new Set();
function n(e) {
	if (typeof CSS < "u" && CSS.registerProperty) {
		for (let n of e) if (!t.has(n)) {
			t.add(n);
			try {
				CSS.registerProperty({
					name: n,
					syntax: "*",
					inherits: !1
				});
			} catch {}
		}
	}
}
var r = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.styles@1")] ??= /* @__PURE__ */ new WeakMap(), i = /* @__PURE__ */ new WeakMap();
function a(e) {
	if (i.has(e)) return i.get(e);
	let t;
	for (let n = e; n && !t; n = n.defaultView?.frameElement?.ownerDocument) t = n.head?.querySelector("meta[property=\"csp-nonce\"]");
	let n = t ? t.nonce || t.getAttribute("nonce") || "" : null;
	return i.set(e, n), n;
}
function o(e, t, n) {
	if (!e.head) return;
	let r = e.defaultView;
	a(e) === "" && r && "adoptedStyleSheets" in e ? l(e, r, t, n) : c(e, t, n);
}
var s = /* @__PURE__ */ new WeakMap();
function c(e, t, n) {
	let r = e.getElementById(t);
	if (r) {
		if (s.get(r) === n) return;
		r.textContent !== n && (r.textContent = n), s.set(r, n);
		return;
	}
	let i = e.createElement("style");
	i.id = t;
	let o = a(e);
	o && (i.nonce = o), i.textContent = n, s.set(i, n);
	let c = e.head.querySelectorAll(":scope > style[id^=\"ui-sdk-\"]");
	c.length ? c[c.length - 1].after(i) : e.head.prepend(i);
}
function l(e, t, n, i) {
	let a = r().get(e);
	a || r().set(e, a = /* @__PURE__ */ new Map());
	let o = a.get(n);
	o || a.set(n, o = {
		sheet: new t.CSSStyleSheet(),
		css: ""
	}), o.css !== i && (o.sheet.replaceSync(i), o.css = i), e.adoptedStyleSheets.includes(o.sheet) || (e.adoptedStyleSheets = [...e.adoptedStyleSheets, o.sheet]);
}
function u(e) {
	o(e, "ui-sdk-hidden", "@layer ui-sdk { :where([data-slot][hidden]:not([hidden=\"until-found\"])) { display: none !important } }");
}
var d;
function f(e) {
	typeof window < "u" && (performance.getEntriesByType("paint").length ? d ? d.push(e) : (d = [e], (window.requestIdleCallback ?? setTimeout)(() => {
		let e = d;
		d = void 0, e.forEach((e) => e());
	})) : e());
}
function p(e) {
	let t, n = requestAnimationFrame(() => {
		t = setTimeout(e);
	});
	return () => {
		cancelAnimationFrame(n), clearTimeout(t);
	};
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/events.js
function m(e, t, n, r) {
	return e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r);
}
var h = () => new Event("select", { cancelable: !0 });
function g(e) {
	let t = "nativeEvent" in e ? e.nativeEvent : e;
	return t.isComposing === !0 || t.keyCode === 229;
}
export { f as a, e as c, p as i, o as l, m as n, u as o, h as r, n as s, g as t };
