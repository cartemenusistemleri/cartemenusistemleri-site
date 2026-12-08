import { M as e, k as t } from "./popup-C55VfJ0F.js";
import { t as n } from "./elements-Zv1pfuf1.js";
import { n as r } from "./shortcuts-CcGnSzph.js";
// node_modules/@ui-sdk/core/dist/foundation/shortcuts/shortcut-slot.js
function i(e, n) {
	return e ? t(e, n) : "";
}
function a(t) {
	queueMicrotask(() => t.get().apple !== e() && t.set({ apple: e() }));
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
