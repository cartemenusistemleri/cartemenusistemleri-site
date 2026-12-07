import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { A as t, D as n, E as r, I as i, L as a, M as o, O as s, a as c, d as l, f as u, i as d, k as f, l as ee, m as p, n as m, o as h, p as g, r as _, s as te, t as v, x as y } from "./popup-mHmygy36.js";
import { c as b, n as x, o as ne, r as re, s as ie, u as ae } from "./modal-attribute-sNpmugpF.js";
import { C as S, L as oe, P as C, U as se, a as ce, c as w, d as T, f as E, g as le, l as ue, m as D, n as de, o as O, t as k } from "./use-primitive-pI7agA-m.js";
import { r as fe } from "./env-DFdBg4kd.js";
import { a as A, i as j, p as pe, s as M, t as me } from "./presence-j-JhlKVp.js";
import { r as N, t as he } from "./typeahead-CeS_XskI.js";
import { n as ge, r as P } from "./events-BMltcvYJ.js";
import { n as F } from "./shortcuts-g1HcIiIy.js";
import { u as I } from "./glass-popup-_iZbIfPc.js";
import { n as _e, o as L, t as R } from "./button-C6MOcIJa.js";
import { t as ve } from "./shortcut-slot-BMnkkCbX.js";
import { n as z } from "./selects-CC7cn8qJ.js";
import { n as ye, t as be } from "./jsx-runtime-CeLZwjoV.js";
import { a as B, i as xe, n as V, t as H } from "./children-D-xVt2rq.js";
// node_modules/@ui-sdk/core/dist/foundation/popups/safe-area.js
function Se({ restTimeout: e = 300 } = {}) {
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
			let l = n.getBoundingClientRect(), u = r === "x" ? l.left >= t.x ? l.left : l.right : l.top >= t.y ? l.top : l.bottom, d = r === "x" ? U(s, t, {
				x: u,
				y: l.top - 8
			}, {
				x: u,
				y: l.bottom + 8
			}) : U(s, t, {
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
function U(e, t, n, r) {
	let i = (e, t, n) => (e.x - n.x) * (t.y - n.y) - (t.x - n.x) * (e.y - n.y), a = i(e, t, n), o = i(e, n, r), s = i(e, r, t);
	return !((a < 0 || o < 0 || s < 0) && (a > 0 || o > 0 || s > 0));
}
// node_modules/@ui-sdk/core/dist/components/menu/menu-api.js
var Ce = "[role=\"menuitem\"],[role=\"menuitemcheckbox\"],[role=\"menuitemradio\"]";
function we(e, t) {
	for (let n of e) typeof n != "string" && ((n.type ?? "item") === "item" && "shortcut" in n && n.shortcut && !n.disabled && t(n.value, n.shortcut), (n.type === "group" || n.type === "submenu" && !n.disabled) && we(n.items, t));
}
function Te(e, t, n, r) {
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
function Ee(e, t, n) {
	let r, i = [], o = (t) => {
		let r = `shortcut:${t}`;
		if (e.get().pending.includes(r)) return;
		e.get().error?.key === r && e.set({ error: null });
		let i = n(t);
		a(i) && Te(e, r, i, () => {});
	}, s = () => {
		let { shortcutItems: n } = e.get();
		n !== r && (r = n, i.forEach((e) => e()), i = [], n && we(n, (e, n) => i.push(F.register(n, () => o(e), { layer: t }))));
	};
	s();
	let c = e.subscribe(s);
	return () => {
		c(), i.forEach((e) => e());
	};
}
function De(e) {
	let { id: t, store: n, options: a, element: o, props: c } = e;
	ee(e, ["highlighted"], (e) => e ? void 0 : { highlighted: null });
	let d = a().parent, p = se(), m = /* @__PURE__ */ new WeakMap(), h = /* @__PURE__ */ new Set(), g = he(), _ = Se(), v = "none";
	i({
		...e,
		options: () => j().options()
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
	let E = () => T().el, le = (t) => te(e, "trigger").some(({ el: e, props: r }) => e.contains(t) && !W(n.get(), r)), ue = ae(e, {
		preset: re,
		behavior: { blur: d ? "never" : "always" },
		rules: () => ({
			trigger: E,
			dismiss(e, { event: t, focus: n, returnValue: r }) {
				if (e === "focus-out") return j().focusTrigger(), j().hide({
					reason: e,
					event: t,
					focus: !1
				});
				A({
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
				...l(j().modalSetting()),
				...d && { inertAndLock: !1 }
			}),
			persistent: () => {
				let e = w()?.internal.element();
				return e && j().modalSetting() === !0 ? [e] : [];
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
				A({
					reason: "escape-key",
					event: e,
					focus: !1
				}), R();
			} : void 0,
			open(e, n) {
				let { event: r } = e;
				(d ? [...d.internal.children] : []).every((e) => e === B || I(e, "submenu-switch")) && w()?.internal.opening(t, r) !== !1 && (v = e.focus ?? "first", H = e.reason === "trigger-hover", n(e.by ?? u(r)));
			},
			reopen(e) {
				v = e.focus ?? "first", Ae()?.focus({ preventScroll: !0 });
			},
			close({ reason: e, event: t }, n) {
				let i = F();
				if (i && !oe(M(e, t), () => I(i, "parent-close"))) return;
				let a = D.element(), o = a && r(a.ownerDocument), s = e === "parent-close" && !!o && f(a, o);
				n() && s && R();
			}
		})
	}), D = ue.internal.popup, de = ue.internal.presentation, O = ue.internal.control, { show: k, hide: A } = O;
	function j() {
		return d ? d.root() : B;
	}
	function me(e) {
		let t = e === null ? void 0 : p.get(e);
		return t?.el.isConnected ? t : void 0;
	}
	let N = (e) => m.get(e);
	function P(e, { focus: t = !0, scroll: r = !1 } = {}) {
		let i = me(e), a = F();
		(!a || i?.el === a.triggerElement() || e === null || I(a, "submenu-switch")) && (n.set({ highlighted: e }), t && (i ? (i.el.focus({ preventScroll: !0 }), r && i.el.scrollIntoView({ block: "nearest" })) : D.element()?.focus({ preventScroll: !0 })));
	}
	function F() {
		return [...h].find((e) => e.isOpen());
	}
	function I(e, t, n) {
		return !e.isOpen() || e.hide({
			reason: t,
			event: n,
			focus: !1
		});
	}
	function _e() {
		E()?.focus({ preventScroll: !0 });
	}
	let L;
	n.subscribe(() => {
		let e = me(n.get().highlighted)?.el;
		e !== L && (L?.removeAttribute("data-highlighted"), e?.setAttribute("data-highlighted", ""), L = e);
	});
	function R() {
		let e = o("trigger"), t = e && d?.internal.entryOf(e)?.key;
		t !== void 0 && d && d.internal.highlight(t);
	}
	function ve(e) {
		return e.checked ?? n.get().values[e.value] ?? e.defaultChecked ?? !1;
	}
	function z(e) {
		let t = c("radio-group", e);
		return t?.value === void 0 ? n.get().values[`radio:${e}`] ?? t?.defaultValue ?? null : t.value;
	}
	function ye(e, t, r = "item-press") {
		let i = !ve(e), a = C({
			reason: r,
			event: t
		}, M(r, t));
		if (e.onCheckedChange?.(i, a), a.canceled) return !1;
		let o = C({
			reason: r,
			event: t,
			value: e.value
		}, M(r, t));
		return j().options().onCheckedChange?.(i, o), !o.canceled && (e.checked === void 0 && n.set({ values: {
			...n.get().values,
			[e.value]: i
		} }), !0);
	}
	function be(e, t, r, i = "item-press") {
		let a = c("radio-group", e);
		if (z(e) === t) return !1;
		let o = C({
			reason: i,
			event: r
		}, M(i, r));
		if (a?.onValueChange?.(t, o), o.canceled) return !1;
		let s = C({
			reason: i,
			event: r,
			group: e
		}, M(i, r));
		return j().options().onValueChange?.(t, s), !s.canceled && (a?.value === void 0 && n.set({ values: {
			...n.get().values,
			[`radio:${e}`]: t
		} }), !0);
	}
	let B = {
		...O.api,
		id: t,
		options: a,
		getPayload: () => n.get().payload,
		focus: () => _e(),
		show: k,
		hide: A,
		parentMenu: () => d,
		popupElement: () => D.element(),
		itemProps: (e, t) => c(e, t),
		triggerElement: E,
		focusTriggerItem: R,
		checkboxValue: ve,
		radioValue: z,
		setCheckbox: ye,
		setRadio: be,
		root: j,
		treeContains: ke,
		isMounted: () => n.get().mounted,
		modalSetting: () => ne(n.get().presentation, a().modal ?? w()?.internal.modal(), "pointer"),
		menubar: w,
		presentation: () => n.get().presentation,
		anchor: (e, t) => O.anchor() ?? (e ? ie(e, t, E) : E()),
		action(e, t) {
			let n = j();
			e !== void 0 && n.runAction(e, t), n.hide({
				reason: "item-press",
				event: t,
				focus: "unless-moved"
			});
		},
		runAction: (e, t) => a().onAction?.(e, { event: t }),
		wait(e, t, r) {
			let i = b;
			Te(n, e, t, () => i === b && r());
		},
		isPending: (e) => n.get().pending.includes(e),
		clearError(e) {
			n.get().error?.key === e && n.set({ error: null });
		},
		focusTrigger: _e,
		internal: {
			findEntry: Oe,
			entryOf: N,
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
			highlight: P,
			childOpenChanged(e, t) {
				t ? n.set({ openChild: e }) : n.get().openChild === e && n.set({ openChild: null });
			},
			hoverItem(e, t) {
				if (t.pointerType === "touch") return;
				let r = x !== t.clientX || S !== t.clientY;
				x = t.clientX, S = t.clientY, (r || n.get().highlighted === null) && xe(e, t);
			},
			cancelHoverOpen: () => clearTimeout(y),
			trackPointer(e) {
				e.pointerType !== "touch" && (x = e.clientX, S = e.clientY);
			},
			popup: D,
			presentation: de,
			layer: () => D.layer(),
			barArrow: U,
			barKeydown: we,
			runPendingFocus: Ae,
			onKeyDown: G,
			pointerPress: Ee,
			takeOver: O.takeOver,
			contextOpen: De,
			consumePressClick() {
				let e = V;
				return V = !1, e;
			}
		}
	};
	function xe(e, t) {
		let r = N(e);
		if (!r) return;
		let i = F();
		i && i.triggerElement() !== e && (_.contains({
			x: t.clientX,
			y: t.clientY
		}, () => xe(e, t)) || (_.stop(), !I(i, "submenu-switch", t))) || ((n.get().highlighted !== r.key || document.activeElement !== e) && P(r.key), clearTimeout(y), r.openSubmenu && !r.disabled() && n.get().presentation !== "sheet" && (y = setTimeout(() => !r.disabled() && r.openSubmenu("none", "trigger-hover", t), a().delay ?? 100)));
	}
	let V = !1, H = !1;
	function U(e, n) {
		let r = w()?.internal.menuArrow(t, e, n);
		return r === "close" && A({
			reason: "escape-key",
			event: n
		}), !!r;
	}
	function we(e, r, i, a) {
		let o = w().internal.triggerKeydown(e, t, r, W(n.get(), a));
		o && k({
			focus: o,
			event: e,
			trigger: i,
			payload: a.payload
		});
	}
	function Ee(e, t, r, i) {
		V = !0;
		let { open: a, trigger: o } = n.get(), c = !a || o !== null && o !== r;
		a ? c ? O.takeOver({
			trigger: r,
			payload: i,
			reason: "trigger-press",
			event: t
		}) : H || A({
			reason: "trigger-press",
			event: t
		}) : k({
			focus: "popup",
			event: t,
			trigger: r,
			payload: i
		}), H = !1;
		let l = {
			x: t.clientX,
			y: t.clientY,
			time: performance.now()
		}, u = ge(window, "pointerup", (t) => {
			u();
			let n = t.composedPath()[0];
			if (f(e, n) || (V = !1), !c) return;
			let r = performance.now() - l.time >= 200, i = Math.hypot(t.clientX - l.x, t.clientY - l.y) > 4;
			if (!r || !i && f(e, n)) return;
			let a = s(n, Ce), o = a && Oe(a);
			o && !o.entry.disabled() && !o.entry.openSubmenu ? o.entry.activate(t) : a || f(e, n) || j().treeContains(n) || A({
				reason: "trigger-release",
				event: t,
				focus: !1
			});
		});
	}
	function De(e, { event: t, by: r, key: i, payload: a }) {
		n.get().open ? (O.takeOver({
			trigger: i,
			payload: a,
			anchor: e,
			reason: "trigger-press",
			event: t
		}), r === "keyboard" && k({
			focus: "first",
			event: t
		})) : k({
			focus: r === "keyboard" ? "first" : "popup",
			event: t,
			by: r,
			anchor: e,
			trigger: i,
			payload: a
		});
	}
	function Oe(e) {
		let t = N(e);
		if (t) return { entry: t };
		for (let t of h) {
			let n = t.internal.findEntry(e);
			if (n) return n;
		}
	}
	function ke(e) {
		let t = D.element() ?? o("content");
		return t && f(t, e) ? !0 : [...h].some((t) => t.treeContains(e));
	}
	function Ae() {
		let e = v;
		v = "none";
		let t = p.list();
		if (e === "first" && t.length) P(t[0].key, { scroll: !0 });
		else if (e === "last" && t.length) P(t.at(-1).key, { scroll: !0 });
		else if (e === "popup") return D.element();
	}
	function G(e) {
		if (e.target.closest("[role=\"menu\"]") !== D.element()) return;
		let t = p.list(), r = N(document.activeElement)?.key ?? n.get().highlighted, i = t.findIndex((e) => e.key === r), o = t[i], s = a().loop ?? !0, c = (n) => {
			if (e.preventDefault(), !t.length) return;
			let r = s ? (n + t.length) % t.length : Math.max(0, Math.min(t.length - 1, n));
			P(t[r].key, { scroll: !0 });
		}, l = fe(D.element());
		switch (l && e.key === "ArrowRight" ? "ArrowLeft" : l && e.key === "ArrowLeft" ? "ArrowRight" : e.key) {
			case "ArrowDown": return c(i === -1 ? 0 : i + 1);
			case "ArrowUp": return c(i === -1 ? t.length - 1 : i - 1);
			case "Home":
			case "PageUp": return c(0);
			case "End":
			case "PageDown": return c(t.length - 1);
			case "ArrowRight":
				o?.openSubmenu && !o.disabled() ? (e.preventDefault(), o.openSubmenu("first", "trigger-press", e)) : j().internal.barArrow(1, e) && e.preventDefault();
				return;
			case "ArrowLeft":
				d ? (e.preventDefault(), A({
					reason: "escape-key",
					event: e,
					focus: !1
				}), R()) : U(-1, e) && e.preventDefault();
				return;
			case "Escape":
				e.preventDefault(), d ? (A({
					reason: "escape-key",
					event: e,
					focus: !1
				}), R()) : A({
					reason: "escape-key",
					event: e
				});
				return;
			case "Tab": return D.keydown(e);
			case "Enter":
			case " ":
				if (e.key === " " && g.active()) {
					let n = g(" ", t.map((e) => e.label()), i);
					if (n !== -1) {
						e.preventDefault(), P(t[n].key, { scroll: !0 });
						return;
					}
					g.reset();
				}
				if (!o || o.disabled() || o.openSubmenu || o.el.matches("a[href]")) {
					if (e.preventDefault(), !o || o.disabled()) return;
					let t = o.el;
					o.openSubmenu ? o.openSubmenu("first", "trigger-press", e) : oe(pe(e), () => t.click());
					return;
				}
				o.activate(e), e.preventDefault();
				return;
		}
		if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
			let n = g(e.key, t.map((e) => e.label()), i);
			n !== -1 && (e.preventDefault(), P(t[n].key, { scroll: !0 }));
		}
	}
	return B;
}
var Oe = De, W = (e, t) => !!t.disabled || e.barDisabled, ke = (e, t, n) => e.groupLabels.includes(n) ? `${t}-label-${A(n)}` : void 0, Ae = (e, t) => t || (e.trigger === null ? e.triggers.length > 0 : e.triggers.includes(e.trigger)), G = (e, t) => e.triggerElements[t] ?? "button", je = (e) => ({
	trigger: e({
		props: {
			id: "id",
			disabled: "boolean",
			focusableWhenDisabled: "boolean",
			payload: "value",
			shortcut: "string"
		},
		selects: z({
			values: [],
			triggerElements: ({ key: e }) => [e]
		}),
		role: (e, { api: t, key: n }) => t.root() !== t || t.menubar() ? "menuitem" : G(e, n) === "other" ? "button" : void 0,
		roles: ["menuitem", "button"],
		focus: "roving",
		state: (e, { api: t, key: n, props: r }) => ({
			open: e.open && (t.root() !== t || e.trigger === null || e.trigger === n),
			disabled: W(e, r)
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
				let o = W(e, a), s = e.barStop ?? i.menubar().internal.isStop(t, !o);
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
				..._e(G(e, r), {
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
				t.root() === t && e.button === 0 && e.pointerType !== "touch" && (W(a.get(), i) || t.internal.pointerPress(n, e, r, i.payload));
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
			if (W(i.get(), n) || e.internal.consumePressClick()) return;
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
			ve(n);
			let a = t.parentMenu(), o = [];
			a && o.push(a.internal.register(e, {
				key: e.id,
				kind: "submenu",
				label: () => N(e),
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
			})), !a && n.get().trigger === null && n.set({ trigger: r }), a || o.push(I(n, "triggers", r));
			let s = t.menubar(), c = R(e);
			if (!a && !s && G(n.get(), r) !== c && n.set({ triggerElements: {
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
					disabled: () => W(n.get(), a()),
					open: (e) => t.show({
						...e,
						trigger: r,
						payload: a().payload
					}),
					close: (e) => t.hide(e)
				}), s.internal.subscribe(c)), c();
			}
			return a || o.push(F.register(() => t.itemProps("trigger", r)?.shortcut, (e) => {
				let i = t.itemProps("trigger", r) ?? {};
				W(n.get(), i) || (t.isOpen() ? t.hide({
					reason: "shortcut",
					event: e
				}) : t.show({
					focus: "first",
					event: e,
					trigger: r,
					payload: i.payload,
					reason: "shortcut"
				}));
			}, { layer: e })), a || o.push(Ee(n, e, t.runAction), () => {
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
		selects: z({ values: [] }),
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
			"aria-labelledby": Ae(e, n.root() !== n) ? `${t}-trigger` : void 0,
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
					s ??= a ? Ne(e) : 0;
					let r = o();
					return b(r, {
						side: r.side ?? (a || n.menubar()?.internal.orientation() === "vertical" ? fe(t) ? "left" : "right" : "bottom"),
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
		selects: z({ values: [] }),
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
		selects: z({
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
			id: `${t}-item-${A(r)}`,
			tabindex: "-1",
			"aria-disabled": i.disabled || e.pending.includes(r) ? "true" : void 0,
			"aria-busy": e.pending.includes(r) ? "true" : void 0,
			"data-disabled": i.disabled ? "" : void 0,
			"data-pending": e.pending.includes(r) ? "" : void 0,
			"data-destructive": i.destructive ? "" : void 0,
			"aria-keyshortcuts": i.shortcut ? n(i.shortcut, e.apple) : void 0
		}),
		on: { pointermove: (e, { api: t, el: n }) => t.internal.hoverItem(n, e) },
		press: ({ api: e, key: t, props: n }, r) => Fe(e, t, n, r),
		bind(e, { api: t, key: n, props: r, id: i }) {
			let a = () => t.itemProps("item", n) ?? r, o = [ge(e, "click", (r) => Ie(t, n, a, e, r)), t.internal.register(e, {
				key: n,
				kind: "item",
				label: () => a().label ?? N(e),
				disabled: () => e.getAttribute("aria-disabled") === "true",
				activate: (e) => Fe(t, n, a(), e)
			})];
			return () => o.forEach((e) => e());
		}
	}),
	group: e({
		props: { id: "id" },
		selects: z({ values: [] }),
		role: "group",
		attrs: (e, { id: t, key: n }) => ({ "aria-labelledby": ke(e, t, n) })
	}),
	"group-label": e({
		props: { group: "string" },
		selects: z({ values: [] }),
		attrs: (e, { id: t, props: n }) => ({ id: `${t}-label-${A(n.group ?? "")}` }),
		bind: (e, { store: t, props: n }) => I(t, "groupLabels", n.group)
	}),
	separator: e({
		selects: z({ values: [] }),
		role: "separator",
		attrs: () => ({ "aria-orientation": "horizontal" })
	}),
	shortcut: e({
		selects: z({ values: [] }),
		attrs: () => ({
			"aria-hidden": "true",
			translate: "no"
		})
	})
}), K = (e) => e, q = { slots: {
	"checkbox-item": K({
		props: {
			value: "string",
			label: "string",
			disabled: "boolean",
			checked: "boolean",
			defaultChecked: "boolean",
			onCheckedChange: "callback",
			closeOnSelect: "boolean"
		},
		selects: z({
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
				id: `${t}-item-${A(n)}`,
				tabindex: "-1",
				"aria-checked": String(a),
				"aria-disabled": r.disabled ? "true" : void 0,
				"data-disabled": r.disabled ? "" : void 0,
				...j(a)
			};
		},
		on: { pointermove: (e, { api: t, el: n }) => t.internal.hoverItem(n, e) },
		press: ({ api: e, props: t }, n) => Le(e, t, n),
		bind(e, { api: t, key: n, props: r }) {
			return t.internal.register(e, {
				key: n,
				kind: "checkbox",
				label: () => (t.itemProps("checkbox-item", n) ?? r).label ?? N(e),
				disabled: () => e.getAttribute("aria-disabled") === "true",
				activate: (e) => Le(t, t.itemProps("checkbox-item", n) ?? r, e)
			});
		}
	}),
	"radio-group": K({
		props: {
			name: "id",
			value: "string",
			defaultValue: "string",
			onValueChange: "callback"
		},
		selects: z({ values: ({ props: e }) => [`radio:${e.name}`] }),
		role: "group",
		state: (e, { props: t, api: n }) => ({ value: n.radioValue(t.name) }),
		attrs: (e, { id: t, props: n }) => ({ "aria-labelledby": ke(e, t, n.name) })
	}),
	"radio-item": K({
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
		selects: z({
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
				id: `${t}-item-${A(r.group ?? "")}-${A(n)}`,
				tabindex: "-1",
				"aria-checked": String(a),
				"aria-disabled": r.disabled ? "true" : void 0,
				"data-disabled": r.disabled ? "" : void 0,
				...j(a)
			};
		},
		on: { pointermove: (e, { api: t, el: n }) => t.internal.hoverItem(n, e) },
		press: ({ api: e, props: t }, n) => Re(e, t, n),
		bind(e, { api: t, key: n, props: r }) {
			return t.internal.register(e, {
				key: `${r.group}:${n}`,
				kind: "radio",
				label: () => (t.itemProps("radio-item", n) ?? r).label ?? N(e),
				disabled: () => e.getAttribute("aria-disabled") === "true",
				activate: (e) => Re(t, t.itemProps("radio-item", n) ?? r, e)
			});
		}
	}),
	"item-indicator": K({
		props: {
			id: "id",
			item: "string",
			itemKey: "string",
			group: "string",
			keepMounted: "boolean"
		},
		selects: z({ values: ({ props: e, api: t }) => [Me(t, e)] }),
		present: (e, { props: t, api: n }) => !!t.keepMounted || J(n, t).checked,
		state: (e, { props: t, api: n }) => J(n, t),
		attrs: (e, { props: t, api: n }) => {
			let { checked: r, disabled: i } = J(n, t);
			return {
				"aria-hidden": "true",
				...j(r),
				"data-disabled": i ? "" : void 0
			};
		},
		bind: (e, { api: t, props: n }) => J(t, n).checked ? me(e) : void 0
	})
} };
function Me(e, t) {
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
function Ne(e) {
	let t = getComputedStyle(e);
	return (parseFloat(t.paddingTop) || 0) + (parseFloat(t.borderTopWidth) || 0);
}
var Pe = /* @__PURE__ */ new WeakSet();
function Fe(e, t, n, r, i = r ?? P()) {
	if (n.disabled || e.isPending(t)) return;
	r && Pe.add(r), e.clearError(t);
	let o = [n.onSelect?.(i)], s = i.defaultPrevented;
	!s && n.value !== void 0 && o.push(e.root().runAction(n.value, r));
	let c = !s && n.closeOnSelect !== !1, l = o.filter(a);
	l.length ? e.wait(t, Promise.all(l), () => c && e.action(void 0, r)) : c && e.action(void 0, r);
}
function Ie(e, t, n, r, i) {
	r.matches("a[href]") && !L(i, r) && r.ownerDocument.defaultView?.addEventListener("click", (r) => {
		r === i && i.defaultPrevented && !Pe.has(i) && Fe(e, t, n(), i, P());
	}, { once: !0 });
}
function Le(e, t, n) {
	t.disabled || e.setCheckbox(t, n) && t.closeOnSelect && e.action(void 0, n);
}
function Re(e, t, n) {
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
		let t = Oe(e);
		return e.options().parent?.internal.children.add(t), t;
	},
	slots: je,
	agent: { actions: ["setOpen"] }
}), X = /* @__PURE__ */ e(ye(), 1), ze = X.createContext(null), Z = be(), Be = de(Y, {
	trigger: "button",
	shortcut: "span",
	separator: "div"
});
O(Y, "radio-group");
var Ve = X.createContext(void 0), He = X.createContext(null), Ue = X.createContext(null);
function Q() {
	return ue(Y);
}
function We() {
	return w(Y, "radio-group")?.name;
}
function Ge({ children: e, items: t, container: n, ...r }) {
	let i = X.useContext(ze), a = E(Y, {
		items: t,
		...r,
		menubar: i ? ce(i, () => i.api) : void 0
	});
	h(r.controller, a);
	let o = V(e, $), [s, c] = B(!!t && !o), l = s || o;
	return /* @__PURE__ */ (0, Z.jsx)(k, {
		handle: a,
		children: /* @__PURE__ */ (0, Z.jsxs)(Ve.Provider, {
			value: n,
			children: [/* @__PURE__ */ (0, Z.jsx)(ze.Provider, {
				value: null,
				children: /* @__PURE__ */ (0, Z.jsx)(H, {
					value: c,
					children: e
				})
			}), /* @__PURE__ */ (0, Z.jsx)(H, {
				value: null,
				children: t && !l && /* @__PURE__ */ (0, Z.jsx)($, { children: /* @__PURE__ */ (0, Z.jsx)(at, { items: t }) })
			})]
		})
	});
}
function Ke({ controller: e, ...t }) {
	let { disabled: n, focusableWhenDisabled: r, payload: i, shortcut: a, render: o, ...s } = t;
	return /* @__PURE__ */ (0, Z.jsx)(v, {
		primitive: Y,
		controller: e,
		fallback: () => D("button", {
			type: "button",
			disabled: n && !r,
			"aria-disabled": n && r || void 0,
			...s
		}, o, {
			open: !1,
			disabled: !!n
		}),
		children: /* @__PURE__ */ (0, Z.jsx)(Be.Trigger, { ...t })
	});
}
function $({ side: e, align: t, sideOffset: n, alignOffset: r, collisionPadding: i, arrowPadding: a, anchor: o, finalFocus: s, keepMounted: l, container: u, render: f, ...ee }) {
	xe();
	let p = Q(), h = c(d(u, Ve)), g = {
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
function qe({ value: e, label: n, disabled: r, shortcut: i, closeOnSelect: a, destructive: o, onSelect: s, render: c, children: l, ...u }) {
	let d = Q(), f = {
		id: X.useId(),
		value: e,
		label: n,
		disabled: r,
		shortcut: i,
		closeOnSelect: a,
		destructive: o,
		onSelect: s
	}, ee = (e) => /* @__PURE__ */ (0, Z.jsxs)(Z.Fragment, { children: [typeof l == "function" ? l(e) : l, i && /* @__PURE__ */ (0, Z.jsx)(Je, { children: t(i, d.state.apple) })] });
	return T(d, "item", f, {
		...u,
		children: ee,
		render: c
	});
}
var Je = Be.Shortcut;
function Ye({ value: e, label: t, disabled: n, checked: r, defaultChecked: i, onCheckedChange: a, closeOnSelect: o, render: s, ...c }) {
	let l = Q();
	l.instance.use(q);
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
	return /* @__PURE__ */ (0, Z.jsx)(Ue.Provider, {
		value: d,
		children: T(l, "checkbox-item", u, {
			...c,
			render: s
		})
	});
}
function Xe({ name: e, value: t, defaultValue: n, onValueChange: r, render: i, ...a }) {
	let o = Q();
	o.instance.use(q);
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
function Ze({ value: e, label: t, disabled: n, closeOnSelect: r, render: i, ...a }) {
	let o = Q();
	o.instance.use(q);
	let s = We(), c = {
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
	return /* @__PURE__ */ (0, Z.jsx)(Ue.Provider, {
		value: l,
		children: T(o, "radio-item", c, {
			...a,
			render: i
		})
	});
}
function Qe({ keepMounted: e, render: t, ...n }) {
	let r = Q();
	r.instance.use(q);
	let i = X.useId(), a = X.useContext(Ue);
	if (!a) throw Error("<MenuItemIndicator> must be used inside a checkbox or radio item.");
	let o = {
		id: i,
		...a,
		keepMounted: e
	};
	return T(r, "item-indicator", o, {
		...n,
		render: t
	}, "span");
}
function $e(e) {
	let t = X.useId();
	return /* @__PURE__ */ (0, Z.jsx)(He.Provider, {
		value: t,
		children: T(Q(), "group", { id: t }, e)
	});
}
function et({ render: e, ...t }) {
	let n = Q(), r = We(), i = X.useContext(He), a = r ?? i;
	if (!a) throw Error("<MenuGroupLabel> must be used inside <MenuGroup> or <MenuRadioGroup>.");
	return T(n, "group-label", {
		id: a,
		group: a
	}, {
		...t,
		render: e
	}, "div");
}
var tt = Be.Separator;
function nt({ children: e, ...t }) {
	let n = Q(), r = E(Y, {
		...t,
		parent: n.api
	});
	return /* @__PURE__ */ (0, Z.jsx)(k, {
		handle: r,
		children: e
	});
}
function rt({ disabled: e, ...t }) {
	return T(Q(), "trigger", { disabled: e }, t);
}
var it = $;
function at({ items: e }) {
	return e.map((e, t) => {
		let n = typeof e == "string" ? {
			value: e,
			label: e
		} : e;
		switch (n.type) {
			case void 0:
			case "item": return /* @__PURE__ */ (0, Z.jsx)(qe, {
				value: n.value,
				disabled: n.disabled,
				shortcut: n.shortcut,
				closeOnSelect: n.closeOnSelect,
				destructive: n.destructive,
				children: n.label
			}, n.value);
			case "separator": return /* @__PURE__ */ (0, Z.jsx)(tt, {}, `separator-${t}`);
			case "group": return /* @__PURE__ */ (0, Z.jsxs)($e, { children: [n.label && /* @__PURE__ */ (0, Z.jsx)(et, { children: n.label }), /* @__PURE__ */ (0, Z.jsx)(at, { items: n.items })] }, `group-${t}`);
			case "checkbox": return /* @__PURE__ */ (0, Z.jsx)(Ye, {
				value: n.value,
				disabled: n.disabled,
				checked: n.checked,
				defaultChecked: n.defaultChecked,
				closeOnSelect: n.closeOnSelect,
				children: n.label
			}, n.value);
			case "radio-group": return /* @__PURE__ */ (0, Z.jsxs)(Xe, {
				name: n.name,
				value: n.value,
				defaultValue: n.defaultValue,
				children: [n.label && /* @__PURE__ */ (0, Z.jsx)(et, { children: n.label }), n.items.map((e) => /* @__PURE__ */ (0, Z.jsx)(Ze, {
					value: e.value,
					disabled: e.disabled,
					children: e.label
				}, e.value))]
			}, n.name);
			case "submenu": return /* @__PURE__ */ (0, Z.jsxs)(nt, { children: [/* @__PURE__ */ (0, Z.jsx)(rt, {
				disabled: n.disabled,
				children: n.label
			}), /* @__PURE__ */ (0, Z.jsx)(it, { children: /* @__PURE__ */ (0, Z.jsx)(at, { items: n.items }) })] }, `submenu-${t}`);
		}
	});
}
export { et as a, Xe as c, Je as d, nt as f, Ke as h, $e as i, Ze as l, rt as m, Ye as n, qe as o, it as p, $ as r, Qe as s, Ge as t, tt as u };
