import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { A as t, D as n, E as r, I as i, L as a, M as o, O as s, a as c, d as l, f as u, i as d, k as f, l as ee, m as p, n as m, o as h, p as g, r as _, s as te, t as v, x as y } from "./popup-mHmygy36.js";
import { c as b, n as x, o as ne, r as re, s as ie, u as ae } from "./modal-attribute-sNpmugpF.js";
import { C as S, L as oe, P as C, U as se, a as ce, c as w, d as T, f as E, g as le, l as D, m as O, n as ue, o as k, t as A } from "./use-primitive-pI7agA-m.js";
import { r as de } from "./env-DFdBg4kd.js";
import { a as j, i as M, p as fe, s as N, t as pe } from "./presence-j-JhlKVp.js";
import { r as P, t as me } from "./typeahead-CeS_XskI.js";
import { n as he, r as F } from "./events-BMltcvYJ.js";
import { n as I } from "./shortcuts-g1HcIiIy.js";
import { a as L, i as ge, l as R, n as z, o as B, r as _e, s as ve, t as ye } from "./glass-popup-DK9Tbz7X.js";
import { n as V, o as be, t as H } from "./button-C6MOcIJa.js";
import { t as U } from "./shortcut-slot-BMnkkCbX.js";
import { n as W } from "./selects-CC7cn8qJ.js";
import { n as xe, t as Se } from "./jsx-runtime-CeLZwjoV.js";
import { a as Ce, i as we, n as Te, t as G } from "./children-D-xVt2rq.js";
// node_modules/@ui-sdk/core/dist/foundation/popups/safe-area.js
function Ee({ restTimeout: e = 300 } = {}) {
	let t, n, r = "x", i, a, o = !1;
	return {
		start(e, a, s = "x") {
			t = e, i = e, n = a, r = s, o = !1;
		},
		stop() {
			t = n = i = void 0, clearTimeout(a);
		},
		active: () => !!t && !o,
		contains(s, c) {
			if (!t || !n || o) return !1;
			let l = n.getBoundingClientRect(), u = r === "x" ? l.left >= t.x ? l.left : l.right : l.top >= t.y ? l.top : l.bottom, d = r === "x" ? De(s, t, {
				x: u,
				y: l.top - 8
			}, {
				x: u,
				y: l.bottom + 8
			}) : De(s, t, {
				x: l.left - 8,
				y: u
			}, {
				x: l.right + 8,
				y: u
			}), f = !i || Math.abs(u - s[r]) <= Math.abs(u - i[r]) + 1;
			return i = s, clearTimeout(a), !d || !f ? !1 : (a = setTimeout(() => {
				o = !0, c();
			}, e), !0);
		}
	};
}
function De(e, t, n, r) {
	let i = (e, t, n) => (e.x - n.x) * (t.y - n.y) - (t.x - n.x) * (e.y - n.y), a = i(e, t, n), o = i(e, n, r), s = i(e, r, t);
	return !((a < 0 || o < 0 || s < 0) && (a > 0 || o > 0 || s > 0));
}
// node_modules/@ui-sdk/core/dist/components/menu/menu-api.js
var Oe = "[role=\"menuitem\"],[role=\"menuitemcheckbox\"],[role=\"menuitemradio\"]";
function ke(e, t) {
	for (let n of e) typeof n != "string" && ((n.type ?? "item") === "item" && "shortcut" in n && n.shortcut && !n.disabled && t(n.value, n.shortcut), (n.type === "group" || n.type === "submenu" && !n.disabled) && ke(n.items, t));
}
function Ae(e, t, n, r) {
	e.set({ pending: [...e.get().pending, t] });
	let i = () => e.get().pending.filter((e) => e !== t);
	n.then(() => {
		e.set({ pending: i() }), r();
	}, (n) => e.set({
		pending: i(),
		error: {
			key: t,
			reason: n
		}
	}));
}
function je(e, t, n) {
	let r, i = [], o = (t) => {
		let r = `shortcut:${t}`;
		if (e.get().pending.includes(r)) return;
		e.get().error?.key === r && e.set({ error: null });
		let i = n(t);
		a(i) && Ae(e, r, i, () => {});
	}, s = () => {
		let { shortcutItems: n } = e.get();
		n !== r && (r = n, i.forEach((e) => e()), i = [], n && ke(n, (e, n) => i.push(I.register(n, () => o(e), { layer: t }))));
	};
	s();
	let c = e.subscribe(s);
	return () => {
		c(), i.forEach((e) => e());
	};
}
function Me(e) {
	let { id: t, store: n, options: a, element: o, props: c } = e;
	ee(e, ["highlighted"], (e) => e ? void 0 : { highlighted: null });
	let d = a().parent, p = se(), m = /* @__PURE__ */ new WeakMap(), h = /* @__PURE__ */ new Set(), g = me(), _ = Ee(), v = "none";
	i({
		...e,
		options: () => M().options()
	}, () => n.get().pending.length > 0);
	let y, b = 0, x = NaN, S = NaN, ce = d ? void 0 : a().menubar, w = () => ce?.();
	function T() {
		let e = n.get().trigger;
		if (e === null) return {
			el: o("trigger") ?? o("context-trigger"),
			context: !1
		};
		let t = o("trigger", e);
		return t ? {
			el: t,
			context: !1
		} : {
			el: o("context-trigger", e),
			context: !0
		};
	}
	let E = () => T().el, le = (t) => te(e, "trigger").some(({ el: e, props: r }) => e.contains(t) && !K(n.get(), r)), D = ae(e, {
		preset: re,
		behavior: { blur: d ? "never" : "always" },
		rules: () => ({
			trigger: E,
			dismiss(e, { event: t, focus: n, returnValue: r }) {
				if (e === "focus-out") return M().focusTrigger(), M().hide({
					reason: e,
					event: t,
					focus: !1
				});
				j({
					reason: e,
					event: t,
					focus: e !== "outside-press" && n === !0,
					returnValue: r
				});
			},
			contains(e, t) {
				if ([...h].some((t) => t.treeContains(e)) || w()?.internal.onTrigger(e) || t && le(e)) return !0;
				let { el: n, context: r } = T();
				return n?.contains(e) ? !r || t?.button === 2 : !1;
			},
			modal: () => ({
				...l(M().modalSetting()),
				...d && { inertAndLock: !1 }
			}),
			persistent: () => {
				let e = w()?.internal.element();
				return e && M().modalSetting() === !0 ? [e] : [];
			},
			parent: d && (() => d.internal.layer()),
			presentation: () => d ? d.presentation() : w() || T().context ? "popover" : a().presentation,
			onOpenChange(e) {
				d?.internal.childOpenChanged(t, e), w()?.internal.openChanged(t, e), e || (b++, clearTimeout(y), _.stop(), h.forEach((e) => e.hide({
					reason: "parent-close",
					focus: !1
				})), n.set({ highlighted: null }));
			},
			onEscape: d ? (e) => {
				j({
					reason: "escape-key",
					event: e,
					focus: !1
				}), z();
			} : void 0,
			open(e, n) {
				let { event: r } = e;
				(d ? [...d.internal.children] : []).every((e) => e === V || L(e, "submenu-switch")) && w()?.internal.opening(t, r) !== !1 && (v = e.focus ?? "first", U = e.reason === "trigger-hover", n(e.by ?? u(r)));
			},
			reopen(e) {
				v = e.focus ?? "first", G()?.focus({ preventScroll: !0 });
			},
			close({ reason: e, event: t }, n) {
				let i = I();
				if (i && !oe(N(e, t), () => L(i, "parent-close"))) return;
				let a = O.element(), o = a && r(a.ownerDocument), s = e === "parent-close" && !!o && f(a, o);
				n() && s && z();
			}
		})
	}), O = D.internal.popup, ue = D.internal.presentation, k = D.internal.control, { show: A, hide: j } = k;
	function M() {
		return d ? d.root() : V;
	}
	function pe(e) {
		let t = e === null ? void 0 : p.get(e);
		return t?.el.isConnected ? t : void 0;
	}
	let P = (e) => m.get(e);
	function F(e, { focus: t = !0, scroll: r = !1 } = {}) {
		let i = pe(e), a = I();
		(!a || i?.el === a.triggerElement() || e === null || L(a, "submenu-switch")) && (n.set({ highlighted: e }), t && (i ? (i.el.focus({ preventScroll: !0 }), r && i.el.scrollIntoView({ block: "nearest" })) : O.element()?.focus({ preventScroll: !0 })));
	}
	function I() {
		return [...h].find((e) => e.isOpen());
	}
	function L(e, t, n) {
		return !e.isOpen() || e.hide({
			reason: t,
			event: n,
			focus: !1
		});
	}
	function ge() {
		E()?.focus({ preventScroll: !0 });
	}
	let R;
	n.subscribe(() => {
		let e = pe(n.get().highlighted)?.el;
		e !== R && (R?.removeAttribute("data-highlighted"), e?.setAttribute("data-highlighted", ""), R = e);
	});
	function z() {
		let e = o("trigger"), t = e && d?.internal.entryOf(e)?.key;
		t !== void 0 && d && d.internal.highlight(t);
	}
	function B(e) {
		return e.checked ?? n.get().values[e.value] ?? e.defaultChecked ?? !1;
	}
	function _e(e) {
		let t = c("radio-group", e);
		return t?.value === void 0 ? n.get().values[`radio:${e}`] ?? t?.defaultValue ?? null : t.value;
	}
	function ve(e, t, r = "item-press") {
		let i = !B(e), a = C({
			reason: r,
			event: t
		}, N(r, t));
		if (e.onCheckedChange?.(i, a), a.canceled) return !1;
		let o = C({
			reason: r,
			event: t,
			value: e.value
		}, N(r, t));
		return M().options().onCheckedChange?.(i, o), !o.canceled && (e.checked === void 0 && n.set({ values: {
			...n.get().values,
			[e.value]: i
		} }), !0);
	}
	function ye(e, t, r, i = "item-press") {
		let a = c("radio-group", e);
		if (_e(e) === t) return !1;
		let o = C({
			reason: i,
			event: r
		}, N(i, r));
		if (a?.onValueChange?.(t, o), o.canceled) return !1;
		let s = C({
			reason: i,
			event: r,
			group: e
		}, N(i, r));
		return M().options().onValueChange?.(t, s), !s.canceled && (a?.value === void 0 && n.set({ values: {
			...n.get().values,
			[`radio:${e}`]: t
		} }), !0);
	}
	let V = {
		...k.api,
		id: t,
		options: a,
		getPayload: () => n.get().payload,
		focus: () => ge(),
		show: A,
		hide: j,
		parentMenu: () => d,
		popupElement: () => O.element(),
		itemProps: (e, t) => c(e, t),
		triggerElement: E,
		focusTriggerItem: z,
		checkboxValue: B,
		radioValue: _e,
		setCheckbox: ve,
		setRadio: ye,
		root: M,
		treeContains: Te,
		isMounted: () => n.get().mounted,
		modalSetting: () => ne(n.get().presentation, a().modal ?? w()?.internal.modal(), "pointer"),
		menubar: w,
		presentation: () => n.get().presentation,
		anchor: (e, t) => k.anchor() ?? (e ? ie(e, t, E) : E()),
		action(e, t) {
			let n = M();
			e !== void 0 && n.runAction(e, t), n.hide({
				reason: "item-press",
				event: t,
				focus: "unless-moved"
			});
		},
		runAction: (e, t) => a().onAction?.(e, { event: t }),
		wait(e, t, r) {
			let i = b;
			Ae(n, e, t, () => i === b && r());
		},
		isPending: (e) => n.get().pending.includes(e),
		clearError(e) {
			n.get().error?.key === e && n.set({ error: null });
		},
		focusTrigger: ge,
		internal: {
			findEntry: we,
			entryOf: P,
			children: h,
			safeArea: _,
			register(e, t) {
				let n = {
					...t,
					el: e
				}, r = p.add(n);
				return m.set(e, n), () => {
					r(), m.get(e) === n && m.delete(e);
				};
			},
			highlight: F,
			childOpenChanged(e, t) {
				t ? n.set({ openChild: e }) : n.get().openChild === e && n.set({ openChild: null });
			},
			hoverItem(e, t) {
				if (t.pointerType === "touch") return;
				let r = x !== t.clientX || S !== t.clientY;
				x = t.clientX, S = t.clientY, (r || n.get().highlighted === null) && be(e, t);
			},
			cancelHoverOpen: () => clearTimeout(y),
			trackPointer(e) {
				e.pointerType !== "touch" && (x = e.clientX, S = e.clientY);
			},
			popup: O,
			presentation: ue,
			layer: () => O.layer(),
			barArrow: W,
			barKeydown: xe,
			runPendingFocus: G,
			onKeyDown: De,
			pointerPress: Se,
			takeOver: k.takeOver,
			contextOpen: Ce,
			consumePressClick() {
				let e = H;
				return H = !1, e;
			}
		}
	};
	function be(e, t) {
		let r = P(e);
		if (!r) return;
		let i = I();
		i && i.triggerElement() !== e && (_.contains({
			x: t.clientX,
			y: t.clientY
		}, () => be(e, t)) || (_.stop(), !L(i, "submenu-switch", t))) || ((n.get().highlighted !== r.key || document.activeElement !== e) && F(r.key), clearTimeout(y), r.openSubmenu && !r.disabled() && n.get().presentation !== "sheet" && (y = setTimeout(() => !r.disabled() && r.openSubmenu("none", "trigger-hover", t), a().delay ?? 100)));
	}
	let H = !1, U = !1;
	function W(e, n) {
		let r = w()?.internal.menuArrow(t, e, n);
		return r === "close" && j({
			reason: "escape-key",
			event: n
		}), !!r;
	}
	function xe(e, r, i, a) {
		let o = w().internal.triggerKeydown(e, t, r, K(n.get(), a));
		o && A({
			focus: o,
			event: e,
			trigger: i,
			payload: a.payload
		});
	}
	function Se(e, t, r, i) {
		H = !0;
		let { open: a, trigger: o } = n.get(), c = !a || o !== null && o !== r;
		a ? c ? k.takeOver({
			trigger: r,
			payload: i,
			reason: "trigger-press",
			event: t
		}) : U || j({
			reason: "trigger-press",
			event: t
		}) : A({
			focus: "popup",
			event: t,
			trigger: r,
			payload: i
		}), U = !1;
		let l = {
			x: t.clientX,
			y: t.clientY,
			time: performance.now()
		}, u = he(window, "pointerup", (t) => {
			u();
			let n = t.composedPath()[0];
			if (f(e, n) || (H = !1), !c) return;
			let r = performance.now() - l.time >= 200, i = Math.hypot(t.clientX - l.x, t.clientY - l.y) > 4;
			if (!r || !i && f(e, n)) return;
			let a = s(n, Oe), o = a && we(a);
			o && !o.entry.disabled() && !o.entry.openSubmenu ? o.entry.activate(t) : a || f(e, n) || M().treeContains(n) || j({
				reason: "trigger-release",
				event: t,
				focus: !1
			});
		});
	}
	function Ce(e, { event: t, by: r, key: i, payload: a }) {
		n.get().open ? (k.takeOver({
			trigger: i,
			payload: a,
			anchor: e,
			reason: "trigger-press",
			event: t
		}), r === "keyboard" && A({
			focus: "first",
			event: t
		})) : A({
			focus: r === "keyboard" ? "first" : "popup",
			event: t,
			by: r,
			anchor: e,
			trigger: i,
			payload: a
		});
	}
	function we(e) {
		let t = P(e);
		if (t) return { entry: t };
		for (let t of h) {
			let n = t.internal.findEntry(e);
			if (n) return n;
		}
	}
	function Te(e) {
		let t = O.element() ?? o("content");
		return t && f(t, e) ? !0 : [...h].some((t) => t.treeContains(e));
	}
	function G() {
		let e = v;
		v = "none";
		let t = p.list();
		if (e === "first" && t.length) F(t[0].key, { scroll: !0 });
		else if (e === "last" && t.length) F(t.at(-1).key, { scroll: !0 });
		else if (e === "popup") return O.element();
	}
	function De(e) {
		if (e.target.closest("[role=\"menu\"]") !== O.element()) return;
		let t = p.list(), r = P(document.activeElement)?.key ?? n.get().highlighted, i = t.findIndex((e) => e.key === r), o = t[i], s = a().loop ?? !0, c = (n) => {
			if (e.preventDefault(), !t.length) return;
			let r = s ? (n + t.length) % t.length : Math.max(0, Math.min(t.length - 1, n));
			F(t[r].key, { scroll: !0 });
		}, l = de(O.element());
		switch (l && e.key === "ArrowRight" ? "ArrowLeft" : l && e.key === "ArrowLeft" ? "ArrowRight" : e.key) {
			case "ArrowDown": return c(i === -1 ? 0 : i + 1);
			case "ArrowUp": return c(i === -1 ? t.length - 1 : i - 1);
			case "Home":
			case "PageUp": return c(0);
			case "End":
			case "PageDown": return c(t.length - 1);
			case "ArrowRight":
				o?.openSubmenu && !o.disabled() ? (e.preventDefault(), o.openSubmenu("first", "trigger-press", e)) : M().internal.barArrow(1, e) && e.preventDefault();
				return;
			case "ArrowLeft":
				d ? (e.preventDefault(), j({
					reason: "escape-key",
					event: e,
					focus: !1
				}), z()) : W(-1, e) && e.preventDefault();
				return;
			case "Escape":
				e.preventDefault(), d ? (j({
					reason: "escape-key",
					event: e,
					focus: !1
				}), z()) : j({
					reason: "escape-key",
					event: e
				});
				return;
			case "Tab": return O.keydown(e);
			case "Enter":
			case " ":
				if (e.key === " " && g.active()) {
					let n = g(" ", t.map((e) => e.label()), i);
					if (n !== -1) {
						e.preventDefault(), F(t[n].key, { scroll: !0 });
						return;
					}
					g.reset();
				}
				if (!o || o.disabled() || o.openSubmenu || o.el.matches("a[href]")) {
					if (e.preventDefault(), !o || o.disabled()) return;
					let t = o.el;
					o.openSubmenu ? o.openSubmenu("first", "trigger-press", e) : oe(fe(e), () => t.click());
					return;
				}
				o.activate(e), e.preventDefault();
				return;
		}
		if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
			let n = g(e.key, t.map((e) => e.label()), i);
			n !== -1 && (e.preventDefault(), F(t[n].key, { scroll: !0 }));
		}
	}
	return V;
}
var Ne = Me, K = (e, t) => !!t.disabled || e.barDisabled, Pe = (e, t, n) => e.groupLabels.includes(n) ? `${t}-label-${j(n)}` : void 0, Fe = (e, t) => t || (e.trigger === null ? e.triggers.length > 0 : e.triggers.includes(e.trigger)), Ie = (e, t) => e.triggerElements[t] ?? "button", Le = (e) => ({
	trigger: e({
		props: {
			id: "id",
			disabled: "boolean",
			focusableWhenDisabled: "boolean",
			payload: "value",
			shortcut: "string"
		},
		selects: W({
			values: [],
			triggerElements: ({ key: e }) => [e]
		}),
		role: (e, { api: t, key: n }) => t.root() !== t || t.menubar() ? "menuitem" : Ie(e, n) === "other" ? "button" : void 0,
		roles: ["menuitem", "button"],
		focus: "roving",
		state: (e, { api: t, key: n, props: r }) => ({
			open: e.open && (t.root() !== t || e.trigger === null || e.trigger === n),
			disabled: K(e, r)
		}),
		attrs: (e, { id: t, key: r, api: i, props: a }) => {
			if (i.root() !== i) return {
				...p({
					...e,
					trigger: null
				}, t, "menu"),
				tabindex: "-1",
				"aria-disabled": a.disabled ? "true" : void 0,
				"data-disabled": a.disabled ? "" : void 0
			};
			if (i.menubar()) {
				let o = K(e, a), s = e.barStop ?? i.menubar().internal.isStop(t, !o);
				return {
					...p(e, t, "menu", r),
					type: "button",
					tabindex: s ? "0" : "-1",
					"aria-disabled": o ? "true" : void 0,
					"data-disabled": o ? "" : void 0,
					"aria-keyshortcuts": a.shortcut ? n(a.shortcut, e.apple) : void 0
				};
			}
			return {
				...p(e, t, "menu", r),
				...V(Ie(e, r), {
					type: "button",
					disabled: !!a.disabled,
					focusable: !!a.focusableWhenDisabled
				}),
				"data-disabled": a.disabled ? "" : void 0,
				"aria-keyshortcuts": a.shortcut ? n(a.shortcut, e.apple) : void 0
			};
		},
		on: {
			keydown(e, { api: t, el: n, key: r, props: i }) {
				if (t.root() !== t) return;
				if (t.menubar()) return t.internal.barKeydown(e, n, r, i);
				if (i.disabled) return;
				let a = n.tagName === "BUTTON", o = i.payload;
				e.key === "ArrowDown" || !a && (e.key === "Enter" || e.key === " ") ? (e.preventDefault(), t.show({
					focus: "first",
					event: e,
					trigger: r,
					payload: o
				})) : e.key === "ArrowUp" && (e.preventDefault(), t.show({
					focus: "last",
					event: e,
					trigger: r,
					payload: o
				}));
			},
			pointerdown(e, { api: t, el: n, key: r, props: i, store: a }) {
				t.root() === t && e.button === 0 && e.pointerType !== "touch" && (K(a.get(), i) || t.internal.pointerPress(n, e, r, i.payload));
			},
			pointermove(e, { api: t, el: n, id: r }) {
				t.parentMenu()?.internal.hoverItem(n, e), t.menubar()?.internal.hoverMove(r, e);
			},
			pointerenter(e, { api: t, id: n }) {
				t.menubar()?.internal.hover(n, e);
			},
			pointerleave(e, { api: t, id: n }) {
				if (e.pointerType === "touch") return;
				let r = t.popupElement();
				t.menubar()?.internal.leave(n, e, r), t.isOpen() && r ? t.parentMenu()?.internal.safeArea.start({
					x: e.clientX,
					y: e.clientY
				}, r) : t.parentMenu()?.internal.cancelHoverOpen();
			}
		},
		press({ api: e, key: t, props: n, el: r, store: i }, a) {
			if (e.root() !== e) {
				if (n.disabled || r?.getAttribute("aria-disabled") === "true") return;
				if (!e.isOpen()) {
					e.show({
						focus: a?.detail === 0 ? "first" : "none",
						event: a,
						reason: "trigger-press"
					});
					return;
				}
				if (e.presentation() !== "sheet") return;
				e.hide({
					reason: "trigger-press",
					event: a,
					focus: !1
				}), e.focusTriggerItem();
				return;
			}
			if (K(i.get(), n) || e.internal.consumePressClick()) return;
			let o = i.get().trigger;
			if (e.isOpen() && o !== null && o !== t) return e.internal.takeOver({
				trigger: t,
				payload: n.payload,
				reason: "trigger-press",
				event: a
			});
			e.isOpen() ? e.hide({
				reason: "trigger-press",
				event: a
			}) : e.show({
				focus: "first",
				event: a,
				reason: "trigger-press",
				trigger: t,
				payload: n.payload
			});
		},
		bind(e, { api: t, store: n, key: r, id: i }) {
			U(n);
			let a = t.parentMenu(), o = [];
			a && o.push(a.internal.register(e, {
				key: e.id,
				kind: "submenu",
				label: () => P(e),
				disabled: () => !!t.itemProps("trigger", r)?.disabled || e.getAttribute("aria-disabled") === "true",
				activate: (e) => t.show({
					focus: "first",
					event: e,
					reason: "trigger-press"
				}),
				openSubmenu: (e, n, r) => t.show({
					focus: e,
					reason: n,
					event: r
				})
			})), !a && n.get().trigger === null && n.set({ trigger: r }), a || o.push(R(n, "triggers", r));
			let s = t.menubar(), c = H(e);
			if (!a && !s && Ie(n.get(), r) !== c && n.set({ triggerElements: {
				...n.get().triggerElements,
				[r]: c
			} }), s) {
				let a = () => t.itemProps("trigger", r) ?? {}, c = () => {
					let e = s.internal.stop();
					n.set({
						barStop: e === null ? n.get().barStop : e === i,
						barDisabled: s.internal.disabled()
					});
				};
				o.push(s.internal.join(i, e, {
					isOpen: t.isOpen,
					disabled: () => K(n.get(), a()),
					open: (e) => t.show({
						...e,
						trigger: r,
						payload: a().payload
					}),
					close: (e) => t.hide(e)
				}), s.internal.subscribe(c)), c();
			}
			return a || o.push(I.register(() => t.itemProps("trigger", r)?.shortcut, (e) => {
				let i = t.itemProps("trigger", r) ?? {};
				K(n.get(), i) || (t.isOpen() ? t.hide({
					reason: "shortcut",
					event: e
				}) : t.show({
					focus: "first",
					event: e,
					trigger: r,
					payload: i.payload,
					reason: "shortcut"
				}));
			}, { layer: e })), a || o.push(je(n, e, t.runAction), () => {
				n.get().trigger === r && !n.get().open && n.set({ trigger: null }), setTimeout(() => {
					n.get().trigger === r && t.isOpen() && t.popupElement() && !t.triggerElement() && t.hide({ reason: "imperative" });
				});
			}), () => o.forEach((e) => e());
		}
	}),
	content: e({
		props: {
			side: "string",
			align: "string",
			sideOffset: "number",
			alignOffset: "number",
			collisionPadding: "number",
			arrowPadding: "number",
			container: "value",
			anchor: "string",
			finalFocus: "string",
			keepMounted: "boolean"
		},
		selects: W({ values: [] }),
		connect: y,
		role: "menu",
		keys: [
			"ArrowDown",
			"ArrowUp",
			"ArrowRight",
			"ArrowLeft",
			"Home",
			"End",
			"PageUp",
			"PageDown",
			"Enter",
			" ",
			"Escape",
			"Tab",
			"typeahead"
		],
		state: (e, { api: t }) => ({
			open: e.open,
			nested: t.root() !== t,
			presentation: e.presentation,
			payload: t.root() === t ? e.payload : t.root().getPayload()
		}),
		present: (e, { props: t }) => e.mounted || !!t.keepMounted,
		attrs: (e, { id: t, api: n }) => ({
			...g(e, t),
			"aria-labelledby": Fe(e, n.root() !== n) ? `${t}-trigger` : void 0,
			"data-presentation": e.presentation,
			"data-nested": n.root() === n ? void 0 : ""
		}),
		on: {
			keydown: (e, { api: t }) => t.internal.onKeyDown(e),
			focusin(e, { api: t, store: n }) {
				let r = t.internal.entryOf(e.target);
				r && n.get().highlighted !== r.key && n.set({ highlighted: r.key });
			},
			pointermove: (e, { api: t }) => t.internal.trackPointer(e),
			pointerenter(e, { api: t }) {
				t.parentMenu()?.internal.safeArea.stop(), t.menubar()?.internal.enterMenu();
			},
			pointerleave(e, { api: t, store: n, el: r }) {
				if (e.pointerType === "touch") return;
				let i = e.relatedTarget;
				i && r.contains(i) || t.internal.children.size && [...t.internal.children].some((e) => e.isOpen()) || n.get().highlighted !== null && t.internal.highlight(null);
			}
		},
		bind(e, t) {
			let { api: n, key: r, props: i } = t, a = n.parentMenu(), o = () => n.itemProps("content", r) ?? i, s;
			return n.internal.presentation.bind(e, {
				anchor: () => n.anchor(e, o().anchor),
				position: () => {
					let t = n.triggerElement();
					s ??= a ? Be(e) : 0;
					let r = o();
					return b(r, {
						side: r.side ?? (a || n.menubar()?.internal.orientation() === "vertical" ? de(t) ? "left" : "right" : "bottom"),
						align: "start",
						sideOffset: a ? 0 : 4,
						alignOffset: -s
					});
				},
				rendered: (e) => S(t, e),
				initialFocus: n.internal.runPendingFocus,
				drillIn: a && (() => [a.popupElement(), n.triggerElement()])
			});
		}
	}),
	viewport: e({
		selects: W({ values: [] }),
		present: (e, { api: t }) => e.presentation === "sheet" && t.root() === t
	}),
	item: e({
		props: {
			id: "id",
			value: "string",
			label: "string",
			disabled: "boolean",
			destructive: "boolean",
			shortcut: "string",
			closeOnSelect: "boolean",
			onSelect: "action"
		},
		selects: W({
			highlighted: ({ key: e }) => [e],
			pending: ({ key: e }) => [e],
			values: []
		}),
		role: "menuitem",
		focus: "roving",
		state: (e, { key: t, props: n }) => ({
			highlighted: e.highlighted === t,
			disabled: !!n.disabled,
			pending: e.pending.includes(t),
			error: e.error?.key === t ? e.error.reason : void 0
		}),
		attrs: (e, { id: t, key: r, props: i }) => ({
			id: `${t}-item-${j(r)}`,
			tabindex: "-1",
			"aria-disabled": i.disabled || e.pending.includes(r) ? "true" : void 0,
			"aria-busy": e.pending.includes(r) ? "true" : void 0,
			"data-disabled": i.disabled ? "" : void 0,
			"data-pending": e.pending.includes(r) ? "" : void 0,
			"data-destructive": i.destructive ? "" : void 0,
			"aria-keyshortcuts": i.shortcut ? n(i.shortcut, e.apple) : void 0
		}),
		on: { pointermove: (e, { api: t, el: n }) => t.internal.hoverItem(n, e) },
		press: ({ api: e, key: t, props: n }, r) => He(e, t, n, r),
		bind(e, { api: t, key: n, props: r, id: i }) {
			let a = () => t.itemProps("item", n) ?? r, o = [he(e, "click", (r) => Ue(t, n, a, e, r)), t.internal.register(e, {
				key: n,
				kind: "item",
				label: () => a().label ?? P(e),
				disabled: () => e.getAttribute("aria-disabled") === "true",
				activate: (e) => He(t, n, a(), e)
			})];
			return () => o.forEach((e) => e());
		}
	}),
	group: e({
		props: { id: "id" },
		selects: W({ values: [] }),
		role: "group",
		attrs: (e, { id: t, key: n }) => ({ "aria-labelledby": Pe(e, t, n) })
	}),
	"group-label": e({
		props: { group: "string" },
		selects: W({ values: [] }),
		attrs: (e, { id: t, props: n }) => ({ id: `${t}-label-${j(n.group ?? "")}` }),
		bind: (e, { store: t, props: n }) => R(t, "groupLabels", n.group)
	}),
	separator: e({
		selects: W({ values: [] }),
		role: "separator",
		attrs: () => ({ "aria-orientation": "horizontal" })
	}),
	shortcut: e({
		selects: W({ values: [] }),
		attrs: () => ({
			"aria-hidden": "true",
			translate: "no"
		})
	})
}), q = (e) => e, Re = { slots: {
	"checkbox-item": q({
		props: {
			value: "string",
			label: "string",
			disabled: "boolean",
			checked: "boolean",
			defaultChecked: "boolean",
			onCheckedChange: "callback",
			closeOnSelect: "boolean"
		},
		selects: W({
			highlighted: ({ key: e }) => [e],
			values: ({ props: e }) => [e.value]
		}),
		role: "menuitemcheckbox",
		focus: "roving",
		state: (e, { key: t, props: n, api: r }) => ({
			highlighted: e.highlighted === t,
			disabled: !!n.disabled,
			checked: r.checkboxValue(n)
		}),
		attrs: (e, { id: t, key: n, props: r, api: i }) => {
			let a = i.checkboxValue(r);
			return {
				id: `${t}-item-${j(n)}`,
				tabindex: "-1",
				"aria-checked": String(a),
				"aria-disabled": r.disabled ? "true" : void 0,
				"data-disabled": r.disabled ? "" : void 0,
				...M(a)
			};
		},
		on: { pointermove: (e, { api: t, el: n }) => t.internal.hoverItem(n, e) },
		press: ({ api: e, props: t }, n) => We(e, t, n),
		bind(e, { api: t, key: n, props: r }) {
			return t.internal.register(e, {
				key: n,
				kind: "checkbox",
				label: () => (t.itemProps("checkbox-item", n) ?? r).label ?? P(e),
				disabled: () => e.getAttribute("aria-disabled") === "true",
				activate: (e) => We(t, t.itemProps("checkbox-item", n) ?? r, e)
			});
		}
	}),
	"radio-group": q({
		props: {
			name: "id",
			value: "string",
			defaultValue: "string",
			onValueChange: "callback"
		},
		selects: W({ values: ({ props: e }) => [`radio:${e.name}`] }),
		role: "group",
		state: (e, { props: t, api: n }) => ({ value: n.radioValue(t.name) }),
		attrs: (e, { id: t, props: n }) => ({ "aria-labelledby": Pe(e, t, n.name) })
	}),
	"radio-item": q({
		props: {
			group: {
				kind: "string",
				from: "radio-group.name"
			},
			value: "string",
			label: "string",
			disabled: "boolean",
			closeOnSelect: "boolean"
		},
		selects: W({
			highlighted: ({ key: e, props: t }) => [`${t.group}:${e}`],
			values: ({ props: e }) => [`radio:${e.group}`]
		}),
		role: "menuitemradio",
		focus: "roving",
		state: (e, { key: t, props: n, api: r }) => ({
			highlighted: e.highlighted === `${n.group}:${t}`,
			disabled: !!n.disabled,
			checked: r.radioValue(n.group) === n.value
		}),
		attrs: (e, { id: t, key: n, props: r, api: i }) => {
			let a = i.radioValue(r.group) === r.value;
			return {
				id: `${t}-item-${j(r.group ?? "")}-${j(n)}`,
				tabindex: "-1",
				"aria-checked": String(a),
				"aria-disabled": r.disabled ? "true" : void 0,
				"data-disabled": r.disabled ? "" : void 0,
				...M(a)
			};
		},
		on: { pointermove: (e, { api: t, el: n }) => t.internal.hoverItem(n, e) },
		press: ({ api: e, props: t }, n) => Ge(e, t, n),
		bind(e, { api: t, key: n, props: r }) {
			return t.internal.register(e, {
				key: `${r.group}:${n}`,
				kind: "radio",
				label: () => (t.itemProps("radio-item", n) ?? r).label ?? P(e),
				disabled: () => e.getAttribute("aria-disabled") === "true",
				activate: (e) => Ge(t, t.itemProps("radio-item", n) ?? r, e)
			});
		}
	}),
	"item-indicator": q({
		props: {
			id: "id",
			item: "string",
			itemKey: "string",
			group: "string",
			keepMounted: "boolean"
		},
		selects: W({ values: ({ props: e, api: t }) => [ze(t, e)] }),
		present: (e, { props: t, api: n }) => !!t.keepMounted || J(n, t).checked,
		state: (e, { props: t, api: n }) => J(n, t),
		attrs: (e, { props: t, api: n }) => {
			let { checked: r, disabled: i } = J(n, t);
			return {
				"aria-hidden": "true",
				...M(r),
				"data-disabled": i ? "" : void 0
			};
		},
		bind: (e, { api: t, props: n }) => J(t, n).checked ? pe(e) : void 0
	})
} };
function ze(e, t) {
	if (t.item === "checkbox-item") return t.itemKey;
	let n = e.itemProps(t.item, t.itemKey);
	return `radio:${t.group ?? n?.group}`;
}
function J(e, t) {
	let n = e.itemProps(t.item, t.itemKey);
	return n ? {
		checked: t.item === "checkbox-item" ? e.checkboxValue(n) : e.radioValue(t.group ?? n.group) === n.value,
		disabled: !!n.disabled
	} : {
		checked: !1,
		disabled: !1
	};
}
function Be(e) {
	let t = getComputedStyle(e);
	return (parseFloat(t.paddingTop) || 0) + (parseFloat(t.borderTopWidth) || 0);
}
var Ve = /* @__PURE__ */ new WeakSet();
function He(e, t, n, r, i = r ?? F()) {
	if (n.disabled || e.isPending(t)) return;
	r && Ve.add(r), e.clearError(t);
	let o = [n.onSelect?.(i)], s = i.defaultPrevented;
	!s && n.value !== void 0 && o.push(e.root().runAction(n.value, r));
	let c = !s && n.closeOnSelect !== !1, l = o.filter(a);
	l.length ? e.wait(t, Promise.all(l), () => c && e.action(void 0, r)) : c && e.action(void 0, r);
}
function Ue(e, t, n, r, i) {
	r.matches("a[href]") && !be(i, r) && r.ownerDocument.defaultView?.addEventListener("click", (r) => {
		r === i && i.defaultPrevented && !Ve.has(i) && He(e, t, n(), i, F());
	}, { once: !0 });
}
function We(e, t, n) {
	t.disabled || e.setCheckbox(t, n) && t.closeOnSelect && e.action(void 0, n);
}
function Ge(e, t, n) {
	if (t.disabled) return;
	let r = t.group;
	(e.radioValue(r) === t.value || e.setRadio(r, t.value, n)) && t.closeOnSelect && e.action(void 0, n);
}
// node_modules/@ui-sdk/core/dist/components/menu/menu.js
var Y = /* @__PURE__ */ le({
	name: "menu",
	options: {
		container: "value",
		open: "boolean",
		defaultOpen: "boolean",
		onOpenChange: "callback",
		onOpenChangeComplete: "callback",
		onPayloadChange: "callback",
		onAction: "action",
		pendingAnnouncement: "string",
		onCheckedChange: "callback",
		onValueChange: "callback",
		items: "value",
		itemShortcuts: "boolean",
		loop: "boolean",
		delay: "number",
		presentation: "string",
		controller: "value",
		modal: x,
		dismissible: "boolean",
		onDismissAttempt: "callback",
		parent: "value",
		menubar: "value"
	},
	state: (e) => ({
		open: e.defaultOpen ?? !1,
		mounted: e.open ?? e.defaultOpen ?? !1,
		highlighted: null,
		values: {},
		presentation: "popover",
		openChild: null,
		apple: o(),
		trigger: null,
		payload: void 0,
		barStop: null,
		barDisabled: !e.parent && !!e.menubar?.()?.internal.disabled(),
		groupLabels: [],
		triggers: [],
		triggerElements: {},
		shortcutItems: void 0,
		pending: [],
		error: null
	}),
	live: ["highlighted", "shortcutItems"],
	sync: (e) => ({
		shortcutItems: e.itemShortcuts === !1 ? void 0 : e.items,
		...e.open === void 0 ? {} : { open: e.open }
	}),
	api: (e) => {
		let t = Ne(e);
		return e.options().parent?.internal.children.add(t), t;
	},
	slots: Le,
	agent: { actions: ["setOpen"] }
}), X = /* @__PURE__ */ e(xe(), 1), Ke = X.createContext(null), Z = Se(), qe = ue(Y, {
	trigger: "button",
	shortcut: "span",
	separator: "div"
});
k(Y, "radio-group");
var Je = X.createContext(void 0), Ye = X.createContext(null), Xe = X.createContext(null);
function Q() {
	return D(Y);
}
function Ze() {
	return w(Y, "radio-group")?.name;
}
function Qe({ children: e, items: t, container: n, ...r }) {
	let i = X.useContext(Ke), a = E(Y, {
		items: t,
		...r,
		menubar: i ? ce(i, () => i.api) : void 0
	});
	h(r.controller, a);
	let o = Te(e, $), [s, c] = Ce(!!t && !o), l = s || o;
	return /* @__PURE__ */ (0, Z.jsx)(A, {
		handle: a,
		children: /* @__PURE__ */ (0, Z.jsxs)(Je.Provider, {
			value: n,
			children: [/* @__PURE__ */ (0, Z.jsx)(Ke.Provider, {
				value: null,
				children: /* @__PURE__ */ (0, Z.jsx)(G, {
					value: c,
					children: e
				})
			}), /* @__PURE__ */ (0, Z.jsx)(G, {
				value: null,
				children: t && !l && /* @__PURE__ */ (0, Z.jsx)($, { children: /* @__PURE__ */ (0, Z.jsx)(dt, { items: t }) })
			})]
		})
	});
}
function $e({ controller: e, ...t }) {
	let { disabled: n, focusableWhenDisabled: r, payload: i, shortcut: a, render: o, ...s } = t;
	return /* @__PURE__ */ (0, Z.jsx)(v, {
		primitive: Y,
		controller: e,
		fallback: () => O("button", {
			type: "button",
			disabled: n && !r,
			"aria-disabled": n && r || void 0,
			...s
		}, o, {
			open: !1,
			disabled: !!n
		}),
		children: /* @__PURE__ */ (0, Z.jsx)(qe.Trigger, { ...t })
	});
}
function $({ side: e, align: t, sideOffset: n, alignOffset: r, collisionPadding: i, arrowPadding: a, anchor: o, finalFocus: s, keepMounted: l, container: u, render: f, ...ee }) {
	we();
	let p = Q(), h = c(d(u, Je)), g = {
		side: e,
		align: t,
		sideOffset: n,
		alignOffset: r,
		collisionPadding: i,
		arrowPadding: a,
		anchor: o,
		finalFocus: s,
		keepMounted: l
	}, te = p.api.root() !== p.api, v = {
		...ee,
		render: te ? f : _(p, f)
	}, y = T(p, "content", g, v);
	return y && (te ? y : m(y, h));
}
function et({ value: e, label: n, disabled: r, shortcut: i, closeOnSelect: a, destructive: o, onSelect: s, render: c, children: l, ...u }) {
	let d = Q(), f = {
		id: X.useId(),
		value: e,
		label: n,
		disabled: r,
		shortcut: i,
		closeOnSelect: a,
		destructive: o,
		onSelect: s
	}, ee = (e) => /* @__PURE__ */ (0, Z.jsxs)(Z.Fragment, { children: [typeof l == "function" ? l(e) : l, i && /* @__PURE__ */ (0, Z.jsx)(tt, { children: t(i, d.state.apple) })] });
	return T(d, "item", f, {
		...u,
		children: ee,
		render: c
	});
}
var tt = qe.Shortcut;
function nt({ value: e, label: t, disabled: n, checked: r, defaultChecked: i, onCheckedChange: a, closeOnSelect: o, render: s, ...c }) {
	let l = Q();
	l.instance.use(Re);
	let u = {
		value: e,
		label: t,
		disabled: n,
		checked: r,
		defaultChecked: i,
		onCheckedChange: a,
		closeOnSelect: o
	}, d = X.useMemo(() => ({
		item: "checkbox-item",
		itemKey: e
	}), [e]);
	return /* @__PURE__ */ (0, Z.jsx)(Xe.Provider, {
		value: d,
		children: T(l, "checkbox-item", u, {
			...c,
			render: s
		})
	});
}
function rt({ name: e, value: t, defaultValue: n, onValueChange: r, render: i, ...a }) {
	let o = Q();
	o.instance.use(Re);
	let s = X.useId(), c = e ?? s;
	return T(o, "radio-group", {
		id: c,
		name: c,
		value: t,
		defaultValue: n,
		onValueChange: r
	}, {
		...a,
		render: i
	});
}
function it({ value: e, label: t, disabled: n, closeOnSelect: r, render: i, ...a }) {
	let o = Q();
	o.instance.use(Re);
	let s = Ze(), c = {
		group: s ?? "",
		value: e,
		label: t,
		disabled: n,
		closeOnSelect: r
	}, l = X.useMemo(() => ({
		item: "radio-item",
		itemKey: e,
		group: s ?? ""
	}), [e, s]);
	if (!s) throw Error("<MenuRadioItem> must be used inside <MenuRadioGroup>.");
	return /* @__PURE__ */ (0, Z.jsx)(Xe.Provider, {
		value: l,
		children: T(o, "radio-item", c, {
			...a,
			render: i
		})
	});
}
function at(e) {
	let t = X.useId();
	return /* @__PURE__ */ (0, Z.jsx)(Ye.Provider, {
		value: t,
		children: T(Q(), "group", { id: t }, e)
	});
}
function ot({ render: e, ...t }) {
	let n = Q(), r = Ze(), i = X.useContext(Ye), a = r ?? i;
	if (!a) throw Error("<MenuGroupLabel> must be used inside <MenuGroup> or <MenuRadioGroup>.");
	return T(n, "group-label", {
		id: a,
		group: a
	}, {
		...t,
		render: e
	}, "div");
}
var st = qe.Separator;
function ct({ children: e, ...t }) {
	let n = Q(), r = E(Y, {
		...t,
		parent: n.api
	});
	return /* @__PURE__ */ (0, Z.jsx)(A, {
		handle: r,
		children: e
	});
}
function lt({ disabled: e, ...t }) {
	return T(Q(), "trigger", { disabled: e }, t);
}
var ut = $;
function dt({ items: e }) {
	return e.map((e, t) => {
		let n = typeof e == "string" ? {
			value: e,
			label: e
		} : e;
		switch (n.type) {
			case void 0:
			case "item": return /* @__PURE__ */ (0, Z.jsx)(et, {
				value: n.value,
				disabled: n.disabled,
				shortcut: n.shortcut,
				closeOnSelect: n.closeOnSelect,
				destructive: n.destructive,
				children: n.label
			}, n.value);
			case "separator": return /* @__PURE__ */ (0, Z.jsx)(st, {}, `separator-${t}`);
			case "group": return /* @__PURE__ */ (0, Z.jsxs)(at, { children: [n.label && /* @__PURE__ */ (0, Z.jsx)(ot, { children: n.label }), /* @__PURE__ */ (0, Z.jsx)(dt, { items: n.items })] }, `group-${t}`);
			case "checkbox": return /* @__PURE__ */ (0, Z.jsx)(nt, {
				value: n.value,
				disabled: n.disabled,
				checked: n.checked,
				defaultChecked: n.defaultChecked,
				closeOnSelect: n.closeOnSelect,
				children: n.label
			}, n.value);
			case "radio-group": return /* @__PURE__ */ (0, Z.jsxs)(rt, {
				name: n.name,
				value: n.value,
				defaultValue: n.defaultValue,
				children: [n.label && /* @__PURE__ */ (0, Z.jsx)(ot, { children: n.label }), n.items.map((e) => /* @__PURE__ */ (0, Z.jsx)(it, {
					value: e.value,
					disabled: e.disabled,
					children: e.label
				}, e.value))]
			}, n.name);
			case "submenu": return /* @__PURE__ */ (0, Z.jsxs)(ct, { children: [/* @__PURE__ */ (0, Z.jsx)(lt, {
				disabled: n.disabled,
				children: n.label
			}), /* @__PURE__ */ (0, Z.jsx)(ut, { children: /* @__PURE__ */ (0, Z.jsx)(dt, { items: n.items }) })] }, `submenu-${t}`);
		}
	});
}
// src/components/liquid-glass/glass-dropdown-menu.tsx
var ft = (0, X.createContext)(void 0);
function pt({ children: e, over: t, from: n = "top", tempo: r, ...i }) {
	let a = ve({
		opening: t ? "morph" : "stretch",
		from: n,
		tempo: r
	});
	return /* @__PURE__ */ (0, Z.jsx)(Qe, {
		...i,
		children: /* @__PURE__ */ (0, Z.jsx)(ft.Provider, {
			value: t,
			children: /* @__PURE__ */ (0, Z.jsx)(z.Provider, {
				value: a,
				children: e
			})
		})
	});
}
function mt({ children: e, asChild: t = !1, className: n = "", ...r }) {
	let i = (0, X.useContext)(z), a = (0, X.useContext)(ft);
	return t || !i ? /* @__PURE__ */ (0, Z.jsx)($e, {
		render: X.Children.only(e),
		...r
	}) : /* @__PURE__ */ (0, Z.jsxs)($e, {
		"data-glass-host": "",
		className: `inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/10 bg-white/60 px-5 text-sm font-semibold whitespace-nowrap text-neutral-900 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 [&_svg]:size-4 [&_svg]:shrink-0 ${n}`,
		...r,
		children: [/* @__PURE__ */ (0, Z.jsx)(ye, { popup: i }), /* @__PURE__ */ (0, Z.jsx)("span", {
			className: "inline-flex items-center gap-[inherit]",
			children: a ? B(e) : e
		})]
	});
}
function ht({ children: e, className: t = "", sideOffset: n, align: r = "center", ...i }) {
	let a = (0, X.useContext)(z), o = (0, X.useContext)(ft), s = o === "center";
	return /* @__PURE__ */ (0, Z.jsxs)($, {
		"data-glass-popup": "",
		"data-glass-skip": "",
		sideOffset: n ?? (o ? 0 : 12),
		align: r,
		className: `group/glass min-w-44 rounded-3xl p-1.5 text-[15px] text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 ${o && n === void 0 ? s ? ge : L : ""} ${t}`,
		...i,
		...s ? { side: "bottom" } : null,
		children: [a && /* @__PURE__ */ (0, Z.jsx)(_e, { popup: a }), /* @__PURE__ */ (0, Z.jsx)("div", {
			"data-glass-list": "",
			className: "flex flex-col",
			children: X.Children.toArray(e).map((e, t) => (0, X.isValidElement)(e) ? (0, X.cloneElement)(e, { style: {
				"--glass-i": t,
				...e.props.style
			} }) : e)
		})]
	});
}
function gt({ className: e = "", ...t }) {
	return /* @__PURE__ */ (0, Z.jsx)(et, {
		className: `relative flex h-10 cursor-pointer items-center gap-2.5 rounded-2xl px-3.5 font-medium whitespace-nowrap outline-none select-none data-[disabled]:cursor-not-allowed data-[highlighted]:bg-current/10 data-[destructive]:text-red-600 group-data-[glass-tone=dark]/glass:data-[destructive]:text-red-400 [&_svg]:size-4 [&_svg]:shrink-0 ${e}`,
		...t
	});
}
export { pt as GlassDropdownMenu, pt as default, ht as GlassDropdownMenuContent, gt as GlassDropdownMenuItem, mt as GlassDropdownMenuTrigger };
