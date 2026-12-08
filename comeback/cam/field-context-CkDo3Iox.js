import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { S as t, _ as n, h as r, m as i, s as a } from "./use-primitive-DBU3jVmm.js";
import { n as o } from "./jsx-runtime-CeLZwjoV.js";
// node_modules/@ui-sdk/react/dist/field-context.js
var s = /* @__PURE__ */ e(o(), 1), c = s.createContext(null), l = () => () => {}, u = () => 0;
function d(e) {
	return f(s.useContext(c), e);
}
function f(e, r) {
	let i = e ? () => n(e.instance) : u;
	return s.useSyncExternalStore(e ? e.instance.subscribe : l, i, i), e ? {
		name: e.name,
		disabled: e.disabled,
		props: (n) => {
			let i = n["aria-labelledby"], o = a(e, "control", {
				id: (r ?? n).id,
				describedBy: n["aria-describedby"]
			}, {
				...n,
				id: void 0,
				"aria-labelledby": t(i) ? void 0 : i
			});
			return {
				...o,
				"aria-labelledby": o["aria-labelledby"] ?? i,
				"data-slot": n["data-slot"]
			};
		}
	} : null;
}
function p(e, t) {
	let n = r(t), i = s.isValidElement(n) ? n.props["aria-describedby"] : void 0;
	if (i === void 0 || !s.isValidElement(n)) return [e, n];
	let a = s.cloneElement(n, { "aria-describedby": void 0 });
	return [{
		...e,
		"aria-describedby": i
	}, a];
}
function m(e, t, n, r) {
	return !e && !r ? n : (a, o) => {
		let [c, l] = e ? p(a, n) : [a, n];
		return s.createElement(s.Fragment, null, i(t, e ? e.props(c) : c, l, o), r);
	};
}
export { d as n, m as t };
