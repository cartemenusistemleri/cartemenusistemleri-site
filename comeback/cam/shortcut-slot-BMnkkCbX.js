import { A as e, N as t, s as n } from "./popup-mHmygy36.js";
import { n as r } from "./shortcuts-g1HcIiIy.js";
// node_modules/@ui-sdk/core/dist/foundation/shortcuts/shortcut-slot.js
function i(t, n) {
	return t ? e(t, n) : "";
}
function a(e) {
	queueMicrotask(() => e.get().apple !== t() && e.set({ apple: t() }));
}
function o(e, t, n, i) {
	let a, o, s = () => {
		let i = e() || void 0;
		i !== a && (o?.(), a = i, o = i ? r.register(i, t, n) : void 0);
	};
	s();
	let c = i(s);
	return () => {
		c(), o?.();
	};
}
function s(e, t, r, { beside: i = !1 } = {}) {
	return n(e, t).find((e) => e.el.contains(r) || i && !!r.parentElement?.contains(e.el))?.props?.shortcut;
}
function c(e, t) {
	return e({
		props: { shortcut: "string" },
		state: (e, { props: n, api: r }) => ({ text: i(n.shortcut ?? t(e, r), e.apple) }),
		attrs: () => ({
			"aria-hidden": "true",
			translate: "no"
		}),
		bind(e, { store: n, api: r, props: o }) {
			if (a(n), e.childNodes.length) return;
			let s = () => {
				let a = n.get();
				e.textContent = i(o.shortcut ?? t(a, r, e), a.apple);
			};
			s();
			let c = n.subscribe(s);
			return () => {
				c(), e.textContent = "";
			};
		}
	});
}
export { c as i, o as n, s as r, a as t };
