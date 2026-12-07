import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { d as t } from "./form-BLe_4HxQ.js";
import { l as n, n as r, t as i } from "./glass-popup-_iZbIfPc.js";
import { a, i as o, n as s, r as c, t as l } from "./button-C6MOcIJa.js";
import { a as u, n as d, r as f, t as p } from "./collection-Hh-JWlD_.js";
import { r as m } from "./env-DFdBg4kd.js";
import { n as h, t as g } from "./selects-CC7cn8qJ.js";
import { A as _, C as v, U as y, d as b, f as x, g as S, k as C, n as w } from "./use-primitive-pI7agA-m.js";
import { n as T, t as E } from "./jsx-runtime-CeLZwjoV.js";
import { a as D, n as O, o as k, r as A, t as j } from "./glass-layer-KeBB3ALq.js";
// node_modules/@ui-sdk/core/dist/foundation/focus/roving-scope.js
var M = (e) => !!e.props.disabled?.(), N = (e) => e.props.focusable?.() ?? !0;
function ee(e) {
	let t = !1;
	return () => {
		t || (t = !0, queueMicrotask(() => {
			t = !1, e();
		}));
	};
}
var P = { stop: !0 };
function te(e, t, n) {
	let r = [
		C(e, P, n),
		g(e, "stop", t, n),
		g(e, "stop", null, n)
	];
	return () => r.forEach((e) => e());
}
// node_modules/@ui-sdk/core/dist/components/toolbar/toolbar-fields.js
function ne(e, t) {
	if (!(e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement) || e.selectionStart === null) return;
	let n = t ? e.value.length : 0;
	e.setSelectionRange(n, n);
}
function re(e, t) {
	return t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement ? p(e.key, {
		start: t.selectionStart,
		end: t.selectionEnd,
		length: t.value.length,
		rtl: m(t),
		usesUpDown: t instanceof HTMLTextAreaElement || t.type === "number"
	}) : !1;
}
// node_modules/@ui-sdk/core/dist/foundation/focus/roving-focus.js
function ie() {
	let e;
	return (t, n) => (e === void 0 && n && (e = t), e === t);
}
function ae(e, t) {
	let { store: n } = e, r = t.key, i = t.remember ?? !0, a = y(), o = ie(), s = null, c = !1, l = (e) => {
		c = !0, n.set({ [r]: e }), c = !1;
	}, p = null, h = null, g = () => t.orientation?.() ?? "vertical", b = (e) => t.disabled?.(e) ?? !1, x = (e) => t.focusable?.(e) ?? !0, S = (e) => t.preferred?.(e) ?? !1;
	function C(e = S) {
		let t = a.list();
		if (!t.length || p && !t.some(({ part: e }) => e.key === p.key && x(e))) return;
		let n = t.map(({ part: t }) => ({
			key: t.key,
			disabled: b(t),
			focusable: x(t),
			preferred: e(t)
		}));
		return f(n, s);
	}
	function w() {
		let e = C();
		e !== void 0 && l(e);
	}
	let T = !1, E = !1;
	function D(e) {
		E ||= e, T || (T = !0, _(() => {
			T = !1, w(), A(), E && t.onItemsChange?.(), E = !1;
		}));
	}
	function O(e, t) {
		let n = p = {
			key: e,
			from: t
		}, r = s;
		i && (s = e), l(e), setTimeout(() => {
			A(), p === n && (p = null, s === e && (s = r), D(!1));
		});
	}
	let k = (e) => (e.focus(), e.ownerDocument.activeElement === e);
	function A() {
		if (!p) return;
		let e = a.list().find(({ part: e }) => e.key === p.key);
		if (!e || !x(e.part)) return;
		let t = e.el.ownerDocument.activeElement;
		(t !== p.from && t !== null && t !== e.el.ownerDocument.body || k(e.el)) && (p = null);
	}
	let j = n.get()[r];
	e.onDestroy(n.subscribe(() => {
		let e = j;
		j = n.get()[r], j === null && e !== null && !c && (s = null), j === e && a.size() && D(!1);
	}));
	function M() {
		return a.list().filter(({ part: e }) => x(e)).map(({ part: e, el: t }) => ({
			key: e.key,
			props: e.props,
			el: t
		}));
	}
	let N = {
		bind(e, t) {
			let o = a.add({
				key: t.key,
				el: e,
				part: t
			});
			if (p?.left && p.from === e) {
				let i = p.key;
				p.key = t.key, s === i && (s = t.key), n.get()[r] === i && l(t.key), e.ownerDocument.activeElement === e && (h = e);
			}
			let c = () => {
				h = e, i && N.remember(t.key);
			}, u = () => {
				h === e && (h = null);
			};
			e.addEventListener("focus", c), e.addEventListener("blur", u);
			let d = b(t), f = S(t), m = v(t, () => {
				(b(t) !== d || S(t) !== f) && (d = b(t), f = S(t), D(!1));
			});
			return D(!0), () => {
				m(), e.removeEventListener("focus", c), e.removeEventListener("blur", u);
				let i = e.ownerDocument, a = !!i && (i.activeElement === e || h === e && i.activeElement === i.body);
				if (h === e && (h = null), o(), a && !p && n.get()[r] === t.key) {
					let n = p = {
						key: t.key,
						from: e,
						left: !0
					};
					setTimeout(() => {
						p === n && (p = null, D(!1));
					});
				}
				D(!0);
			};
		},
		tabIndex(e, n) {
			let i = e[r] ?? null;
			if (i !== null) return i === n.key ? "0" : "-1";
			let a = t.claims ? t.claims(e, n) : !b(n) && x(n);
			return o(n.key, a) ? "0" : "-1";
		},
		keydown(e, n) {
			if (e.defaultPrevented || e.altKey) return;
			let r = M(), i = r.find((e) => e.el === n);
			if (!i) return;
			let a = m(n), o;
			if (t.move) o = t.move(e, {
				from: i,
				items: r,
				rtl: a
			});
			else if (!e.ctrlKey && !e.metaKey) {
				let n = u(e.key, g(), a);
				n !== void 0 && (o = r[d(r.indexOf(i), n, r.length, t.loop?.() ?? !1)]?.key);
			}
			if (o === void 0) return;
			e.preventDefault();
			let s = r.find((e) => e.key === o);
			return (!s || s !== i && !k(s.el)) && O(o, n), {
				key: o,
				from: i.key,
				shift: e.shiftKey
			};
		},
		items: M,
		focus(e) {
			if (e !== void 0) {
				let t = a.list().find(({ part: t }) => t.key === e);
				if (t && x(t.part) && k(t.el)) return;
				O(e, typeof document > "u" ? null : document.activeElement);
				return;
			}
			let t = a.list();
			(t.find((e) => e.key === j) ?? t[0])?.el.focus();
		},
		remember(e) {
			i && (s = e, l(e));
		},
		check: w,
		stopFor: (e) => a.list().some(({ part: t }) => e(t)) ? C(e) : void 0
	};
	return N;
}
// node_modules/@ui-sdk/core/dist/components/toolbar/toolbar.js
var F = (e, t) => e.elements[t] ?? (e.bound ? "button" : "unknown"), I = (e) => e === "horizontal" ? "vertical" : "horizontal", L = (e) => e.disabled || e.formDisabled, R = (e, t) => !!(t.disabled || t.groupDisabled || L(e)), z = (e, t) => !R(e, t) || (t.focusableWhenDisabled ?? !0), oe = /* @__PURE__ */ new Set([
	"Enter",
	" ",
	"ArrowUp",
	"ArrowDown",
	"ArrowLeft",
	"ArrowRight"
]);
function se(e) {
	let { store: t, options: n, props: r } = e, i = () => t.get().orientation, a = ae(e, {
		slot: "button",
		key: "stop",
		orientation: i,
		loop: () => n().loop ?? !0,
		disabled: M,
		focusable: N
	}), o = /* @__PURE__ */ new Map();
	function s(e, t) {
		if (e.shiftKey || o.get(t)?.(e)) return;
		let n = a.keydown(e, t), r = n && n.key !== n.from && a.items().find((e) => e.key === n.key);
		if (!r) return;
		let s = u(e.key, i(), m(t));
		ne(r.el, s === "last" || typeof s == "number" && s > 0);
	}
	let c = {
		bind: a.bind,
		claim: (e) => a.tabIndex(t.get(), e) === "0",
		queueCheck: ee(a.check),
		keydown: s,
		stop: () => t.get().stop,
		follow: (e, n) => te(t, e, n),
		orientation: i,
		disabled: () => L(t.get())
	}, d = {
		...c,
		disabled: () => !0
	}, f = (e, t) => r(e, t) ?? {};
	function p(e, n, r) {
		let { slot: i, key: l } = e, u = () => R(t.get(), f(i, l)), d = () => z(t.get(), f(i, l)), p = a.bind(n, {
			key: l,
			props: {
				disabled: u,
				focusable: d
			}
		}), m = [u(), d()], h = v(e, () => {
			(m[0] !== u() || m[1] !== d()) && (m = [u(), d()], c.queueCheck());
		});
		r && o.set(n, r);
		let g = (e) => {
			if (u()) {
				if (e instanceof KeyboardEvent) {
					if (!oe.has(e.key)) return;
					s(e, n), r?.(e) || e.preventDefault(), e.stopImmediatePropagation();
				} else e.type !== "pointerdown" && e.preventDefault(), e.stopImmediatePropagation();
			}
		}, _ = [
			"click",
			"pointerdown",
			"keydown"
		];
		for (let e of _) n.addEventListener(e, g, !0);
		return () => {
			h(), p(), o.get(n) === r && o.delete(n);
			for (let e of _) n.removeEventListener(e, g, !0);
		};
	}
	return {
		focus: () => a.focus(),
		internal: {
			orientation: i,
			scope: c,
			scopeIn: (e) => e ? d : c,
			join: p,
			isStop: (e, n) => a.tabIndex(t.get(), {
				key: e,
				props: { disabled: () => !n }
			}) === "0",
			keydown: (e) => s(e, e.target),
			setElement(e, n) {
				let r = l(n), { elements: i } = t.get();
				(i[e] ?? "button") !== r && t.set({ elements: {
					...i,
					[e]: r
				} });
			}
		}
	};
}
var ce = se;
function B(e, t, n, r) {
	let i = R(e, n), a = z(e, n);
	return {
		disabled: i,
		focusable: a,
		tabindex: a ? r.internal.isStop(t, !i) ? "0" : "-1" : void 0,
		data: {
			"data-disabled": i ? "" : void 0,
			"data-orientation": e.orientation
		}
	};
}
var V = (e) => ({
	orientation: e.orientation === "vertical" ? "vertical" : "horizontal",
	disabled: !!e.disabled
}), H = /* @__PURE__ */ S({
	name: "toolbar",
	options: {
		orientation: "string",
		loop: "boolean",
		disabled: "boolean",
		controller: "value"
	},
	state: (e) => ({
		...V(e),
		formDisabled: !1,
		stop: null,
		elements: {},
		bound: !1
	}),
	sync: V,
	api: ce,
	slots: (e) => ({
		root: e({
			role: "toolbar",
			keys: (e) => [
				...e.orientation === "vertical" ? ["ArrowUp", "ArrowDown"] : ["ArrowLeft", "ArrowRight"],
				"Home",
				"End"
			],
			state: (e) => ({
				orientation: e.orientation,
				disabled: L(e)
			}),
			attrs: (e) => ({
				"aria-orientation": e.orientation,
				"data-orientation": e.orientation,
				"data-disabled": L(e) ? "" : void 0
			}),
			on: { keydown: (e, { api: t }) => t.internal.keydown(e) },
			bind: (e, { store: r }) => {
				let i = [n(r, "bound", { now: !0 }), t(e, r)];
				return () => i.forEach((e) => e());
			}
		}),
		button: e({
			...a((e, { key: t }) => F(e, t)),
			focus: "roving",
			press: { none: "The author's click does the work, and Enter and Space on other elements send one." },
			props: {
				id: "id",
				disabled: "boolean",
				focusableWhenDisabled: "boolean",
				groupDisabled: {
					kind: "boolean",
					from: "group.disabled"
				}
			},
			selects: h({
				stop: ({ key: e }) => [e, null],
				elements: ({ key: e }) => [e]
			}),
			state: (e, { props: t }) => ({
				disabled: R(e, t),
				orientation: e.orientation
			}),
			attrs: (e, { key: t, props: n, api: r }) => {
				let i = B(e, t, n, r);
				return {
					...s(F(e, t), {
						type: "button",
						disabled: i.disabled,
						focusable: i.focusable,
						tabindex: i.tabindex
					}),
					...i.data
				};
			},
			on: {
				keydown: (e, { el: t }) => c(e, t),
				keyup: (e, { el: t }) => o(e, t)
			},
			bind(e, t) {
				return t.api.internal.setElement(t.key, e), t.api.internal.join(t, e);
			}
		}),
		link: e({
			props: {
				id: "id",
				groupDisabled: {
					kind: "boolean",
					from: "group.disabled"
				}
			},
			selects: h({
				stop: ({ key: e }) => [e, null],
				elements: [],
				bound: []
			}),
			state: (e, { props: t }) => ({
				disabled: R(e, t),
				orientation: e.orientation
			}),
			attrs: (e, { key: t, props: n, api: r }) => {
				let i = B(e, t, n, r);
				return {
					tabindex: i.tabindex,
					"aria-disabled": i.disabled ? "true" : void 0,
					...i.data
				};
			},
			bind: (e, t) => t.api.internal.join(t, e)
		}),
		input: e({
			props: {
				id: "id",
				disabled: "boolean",
				focusableWhenDisabled: "boolean",
				groupDisabled: {
					kind: "boolean",
					from: "group.disabled"
				}
			},
			selects: h({
				stop: ({ key: e }) => [e, null],
				elements: [],
				bound: []
			}),
			state: (e, { props: t }) => ({
				disabled: R(e, t),
				orientation: e.orientation
			}),
			attrs: (e, { key: t, props: n, api: r }) => {
				let i = B(e, t, n, r), a = i.disabled && !i.focusable;
				return {
					tabindex: i.tabindex,
					disabled: a ? "" : void 0,
					readonly: i.disabled && !a ? "" : void 0,
					"aria-disabled": i.disabled && !a ? "true" : void 0,
					...i.data
				};
			},
			bind: (e, t) => t.api.internal.join(t, e, (t) => re(t, e))
		}),
		group: e({
			role: "group",
			props: {
				id: "id",
				disabled: "boolean"
			},
			state: (e, { props: t }) => ({
				disabled: !!t.disabled || L(e),
				orientation: e.orientation
			}),
			attrs: (e, { props: t }) => ({
				"data-disabled": t.disabled || L(e) ? "" : void 0,
				"data-orientation": e.orientation
			})
		}),
		separator: e({
			role: "separator",
			state: (e) => ({ orientation: I(e.orientation) }),
			attrs: (e) => ({
				"aria-orientation": I(e.orientation),
				"data-orientation": I(e.orientation)
			})
		})
	})
}), U = /* @__PURE__ */ e(T(), 1), W = U.createContext(null), le = U.createContext(!1), G = E(), K = w(H, {
	button: "button",
	link: "a",
	input: "input",
	separator: "div"
});
function ue({ orientation: e, loop: t, disabled: n, controller: r, debug: i, ...a }) {
	let o = x(H, {
		orientation: e,
		loop: t,
		disabled: n,
		controller: r,
		debug: i
	});
	return /* @__PURE__ */ (0, G.jsx)(W.Provider, {
		value: o,
		children: b(o, "root", {}, a)
	});
}
var de = K.Button;
K.Link, K.Input;
function fe({ disabled: e, children: t, ...n }) {
	let r = (e) => /* @__PURE__ */ (0, G.jsx)(le.Provider, {
		value: e.disabled,
		children: typeof t == "function" ? t(e) : t
	});
	return b(H, "group", {
		id: U.useId(),
		disabled: e
	}, {
		...n,
		children: r
	});
}
var pe = K.Separator, q = (0, U.createContext)({
	size: "md",
	vertical: !1
}), J = (0, U.createContext)(!1);
function Y({ children: e, orientation: t, disabled: n, loop: r, ...i }) {
	return (0, U.useContext)(J) ? /* @__PURE__ */ (0, G.jsx)(fe, {
		disabled: n,
		...i,
		children: e
	}) : /* @__PURE__ */ (0, G.jsx)(ue, {
		orientation: t,
		disabled: n,
		loop: r,
		...i,
		children: /* @__PURE__ */ (0, G.jsx)(J.Provider, {
			value: !0,
			children: e
		})
	});
}
var X = {
	sm: {
		pad: "p-0.5",
		stacked: "rounded-[16px]"
	},
	md: {
		pad: "p-1",
		stacked: "rounded-[20px]"
	},
	lg: {
		pad: "p-1",
		stacked: "rounded-[24px]"
	}
}, me = {
	sm: "h-3.5",
	md: "h-4",
	lg: "h-5"
}, Z = {
	sm: "h-7 min-w-7 gap-1.5 px-3 text-[13px] [&_svg]:size-3.5",
	md: "h-8 min-w-8 gap-2 px-3.5 text-sm [&_svg]:size-4",
	lg: "h-10 min-w-10 gap-2 px-4.5 text-[15px] [&_svg]:size-[18px]"
}, he = {
	sm: 12,
	md: 14,
	lg: 18
}, ge = {
	sm: 6,
	md: 8,
	lg: 8
}, _e = 1200, Q = {
	shadowOffset: .35,
	shadowSoftness: .35
}, ve = "bg-white text-neutral-900", ye = {
	clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
	tinted: ""
};
function $({ children: e, orientation: t = "horizontal", size: n = "md", material: a = "tinted", tint: o, disabled: s, loop: c, tempo: l, className: u = "", ...d }) {
	let f = t === "vertical", p = (0, U.useContext)(r);
	if (U.Children.toArray(e).some((e) => (0, U.isValidElement)(e) && e.type === $)) return /* @__PURE__ */ (0, G.jsx)(Y, {
		orientation: t,
		disabled: s,
		loop: c,
		"data-glass-tempo": l,
		className: `inline-flex shrink-0 gap-2 ${f ? "flex-col items-stretch" : "items-center"} ${u}`,
		...d,
		children: e
	});
	let m = a === "tinted" && !/(^|\s)!?bg-/.test(u) ? ve : "", h = /(^|\s)!?rounded-/.test(u) ? "" : f ? X[n].stacked : "rounded-full";
	return /* @__PURE__ */ (0, G.jsxs)(Y, {
		orientation: t,
		disabled: s,
		loop: c,
		"data-glass-host": "",
		"data-glass-tempo": l,
		"data-glass-fill": p && a === "tinted" ? "" : void 0,
		className: `inline-flex shrink-0 ${f ? "flex-col items-stretch" : "items-center"} ${h} ${X[n].pad} font-semibold whitespace-nowrap select-none ${ye[a]} ${m} ${u}`,
		...d,
		children: [p ? /* @__PURE__ */ (0, G.jsx)(i, { popup: p }) : /* @__PURE__ */ (0, G.jsx)(O, {
			material: a,
			tint: o,
			optics: f ? Q : void 0
		}), /* @__PURE__ */ (0, G.jsx)(q.Provider, {
			value: {
				size: n,
				vertical: f
			},
			children: e
		})]
	});
}
function be({ children: e, asChild: t = !1, reveal: n, className: r = "", type: i = "button", ...a }) {
	let { size: o } = (0, U.useContext)(q), s = (0, U.useContext)(J), c = `inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full ${Z[o]} outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40 [&_svg]:shrink-0`, [l, u] = (0, U.useState)(!1), d = (0, U.useRef)(0);
	(0, U.useEffect)(() => () => clearTimeout(d.current), []);
	let f = n !== void 0 && !t, p = (e, t, n = 0) => {
		clearTimeout(d.current);
		let r = () => {
			u(t), k(e.closest("[role=\"toolbar\"]") ?? e.closest("[data-glass-host]") ?? e);
		};
		n ? d.current = window.setTimeout(r, n) : r();
	}, { onPointerEnter: m, onPointerLeave: h, onFocus: g, onBlur: _, style: v, ...y } = a, b = f ? {
		"aria-label": n,
		...y,
		style: {
			"--glass-gap": `${ge[o]}px`,
			...v,
			paddingInline: `calc(${he[o]}px * max(var(--glass-open, 0), ${+!!l}))`
		},
		onPointerEnter: (e) => (m?.(e), p(e.currentTarget, !0)),
		onPointerLeave: (e) => (h?.(e), p(e.currentTarget, !1, e.pointerType === "touch" ? _e : 0)),
		onFocus: (e) => (g?.(e), e.currentTarget.matches(":focus-visible") && p(e.currentTarget, !0)),
		onBlur: (e) => (_?.(e), p(e.currentTarget, !1))
	} : a, x = f ? `transition-[padding] ${j}` : "", S = f ? /* @__PURE__ */ (0, G.jsx)(A, {
		word: n,
		shown: l,
		keep: !0,
		children: e
	}) : /* @__PURE__ */ (0, G.jsx)(D, { children: e });
	if (s) return /* @__PURE__ */ (0, G.jsx)(de, {
		render: t ? U.Children.only(e) : void 0,
		type: i,
		className: `${c} ${x} ${r}`,
		...b,
		children: t ? void 0 : S
	});
	if (t) {
		let t = U.Children.only(e);
		return (0, U.cloneElement)(t, {
			...a,
			className: `${c} ${t.props.className ?? ""} ${r}`
		});
	}
	return /* @__PURE__ */ (0, G.jsx)("button", {
		type: i,
		className: `${c} ${x} ${r}`,
		...b,
		children: S
	});
}
function xe({ className: e = "" }) {
	let { size: t, vertical: n } = (0, U.useContext)(q), r = (0, U.useContext)(J), i = /* @__PURE__ */ (0, G.jsx)("span", {
		role: "separator",
		"aria-orientation": n ? "horizontal" : "vertical",
		className: `shrink-0 bg-current opacity-20 ${n ? "mx-2.5 my-0.5 h-px" : `mx-0.5 ${me[t]} w-px`} ${e}`
	});
	return r ? /* @__PURE__ */ (0, G.jsx)(pe, { render: i }) : i;
}
function Se({ children: e, className: t = "", ...n }) {
	let { size: r } = (0, U.useContext)(q);
	return /* @__PURE__ */ (0, G.jsx)("span", {
		className: `inline-flex shrink-0 items-center justify-center ${Z[r]} font-medium opacity-70 ${t}`,
		...n,
		children: e
	});
}
export { $ as GlassButtonGroup, $ as default, be as GlassButtonGroupItem, xe as GlassButtonGroupSeparator, Se as GlassButtonGroupText };
