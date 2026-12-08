import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { D as t, E as n, F as r, I as i, O as a, T as o, a as s, b as c, c as l, d as u, f as d, i as f, j as p, k as m, n as h, o as g, p as _, r as v, t as y, u as ee } from "./popup-C55VfJ0F.js";
import { c as b, n as x, o as te, r as ne, s as re, u as ie } from "./modal-attribute-CiXGDqk0.js";
import { C as S, F as C, R as ae, W as oe, a as se, c as w, d as T, f as E, g as ce, l as le, m as D, n as ue, o as O, t as k } from "./use-primitive-DBU3jVmm.js";
import { r as de } from "./env-DFdBg4kd.js";
import { s as fe, t as A } from "./input-source-pET3ECMr.js";
import { r as j, t as pe } from "./typeahead-DcF_X0nP.js";
import { n as me, r as M } from "./events-BMltcvYJ.js";
import { n as N } from "./shortcuts-CcGnSzph.js";
import { t as he } from "./elements-Zv1pfuf1.js";
import { u as P } from "./glass-popup-CDHp2GML.js";
import { n as F, o as I, t as L } from "./button-DVySKBkN.js";
import { a as R, i as z, t as B } from "./presence-C8Ujmvqy.js";
import { t as ge } from "./shortcut-slot-B6XhLgMF.js";
import { n as V } from "./selects-MKo4R9c4.js";
import { n as _e, t as ve } from "./jsx-runtime-CeLZwjoV.js";
import { a as H, i as ye, n as U, t as W } from "./children-D-xVt2rq.js";
// node_modules/@ui-sdk/core/dist/foundation/popups/safe-area.js
function be({ restTimeout: e = 300 } = {}) {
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
			let l = n.getBoundingClientRect(), u = r === "x" ? l.left >= t.x ? l.left : l.right : l.top >= t.y ? l.top : l.bottom, d = r === "x" ? G(s, t, {
				x: u,
				y: l.top - 8
			}, {
				x: u,
				y: l.bottom + 8
			}) : G(s, t, {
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
function G(e, t, n, r) {
	let i = (e, t, n) => (e.x - n.x) * (t.y - n.y) - (t.x - n.x) * (e.y - n.y), a = i(e, t, n), o = i(e, n, r), s = i(e, r, t);
	return !((a < 0 || o < 0 || s < 0) && (a > 0 || o > 0 || s > 0));
}
// node_modules/@ui-sdk/core/dist/components/menu/menu-api.js
var xe = "[role=\"menuitem\"],[role=\"menuitemcheckbox\"],[role=\"menuitemradio\"]";
function Se(e, t) {
	for (let n of e) typeof n != "string" && ((n.type ?? "item") === "item" && "shortcut" in n && n.shortcut && !n.disabled && t(n.value, n.shortcut), (n.type === "group" || n.type === "submenu" && !n.disabled) && Se(n.items, t));
}
function Ce(e, t, n, r) {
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
function we(e, t, n) {
	let r, a = [], o = (t) => {
		let r = `shortcut:${t}`;
		if (e.get().pending.includes(r)) return;
		e.get().error?.key === r && e.set({ error: null });
		let a = n(t);
		i(a) && Ce(e, r, a, () => {});
	}, s = () => {
		let { shortcutItems: n } = e.get();
		n !== r && (r = n, a.forEach((e) => e()), a = [], n && Se(n, (e, n) => a.push(N.register(n, () => o(e), { layer: t }))));
	};
	s();
	let c = e.subscribe(s);
	return () => {
		c(), a.forEach((e) => e());
	};
}
function Te(e) {
	let { id: n, store: i, options: s, element: c, props: d } = e;
	l(e, ["highlighted"], (e) => e ? void 0 : { highlighted: null });
	let f = s().parent, p = oe(), m = /* @__PURE__ */ new WeakMap(), h = /* @__PURE__ */ new Set(), g = pe(), _ = be(), v = "none";
	r({
		...e,
		options: () => M().options()
	}, () => i.get().pending.length > 0);
	let y, b = 0, x = NaN, S = NaN, se = f ? void 0 : s().menubar, w = () => se?.();
	function T() {
		let e = i.get().trigger;
		if (e === null) return {
			el: c("trigger") ?? c("context-trigger"),
			context: !1
		};
		let t = c("trigger", e);
		return t ? {
			el: t,
			context: !1
		} : {
			el: c("context-trigger", e),
			context: !0
		};
	}
	let E = () => T().el, ce = (t) => he(e, "trigger").some(({ el: e, props: n }) => e.contains(t) && !K(i.get(), n)), le = ie(e, {
		preset: ne,
		behavior: { blur: f ? "never" : "always" },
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
				if ([...h].some((t) => t.treeContains(e)) || w()?.internal.onTrigger(e) || t && ce(e)) return !0;
				let { el: n, context: r } = T();
				return n?.contains(e) ? !r || t?.button === 2 : !1;
			},
			modal: () => ({
				...ee(M().modalSetting()),
				...f && { inertAndLock: !1 }
			}),
			persistent: () => {
				let e = w()?.internal.element();
				return e && M().modalSetting() === !0 ? [e] : [];
			},
			parent: f && (() => f.internal.layer()),
			presentation: () => f ? f.presentation() : w() || T().context ? "popover" : s().presentation,
			onOpenChange(e) {
				f?.internal.childOpenChanged(n, e), w()?.internal.openChanged(n, e), e || (b++, clearTimeout(y), _.stop(), h.forEach((e) => e.hide({
					reason: "parent-close",
					focus: !1
				})), i.set({ highlighted: null }));
			},
			onEscape: f ? (e) => {
				j({
					reason: "escape-key",
					event: e,
					focus: !1
				}), B();
			} : void 0,
			open(e, t) {
				let { event: r } = e;
				(f ? [...f.internal.children] : []).every((e) => e === H || L(e, "submenu-switch")) && w()?.internal.opening(n, r) !== !1 && (v = e.focus ?? "first", W = e.reason === "trigger-hover", t(e.by ?? u(r)));
			},
			reopen(e) {
				v = e.focus ?? "first", Oe()?.focus({ preventScroll: !0 });
			},
			close({ reason: e, event: t }, n) {
				let r = I();
				if (r && !ae(A(e, t), () => L(r, "parent-close"))) return;
				let i = D.element(), s = i && o(i.ownerDocument), c = e === "parent-close" && !!s && a(i, s);
				n() && c && B();
			}
		})
	}), D = le.internal.popup, ue = le.internal.presentation, O = le.internal.control, { show: k, hide: j } = O;
	function M() {
		return f ? f.root() : H;
	}
	function N(e) {
		let t = e === null ? void 0 : p.get(e);
		return t?.el.isConnected ? t : void 0;
	}
	let P = (e) => m.get(e);
	function F(e, { focus: t = !0, scroll: n = !1 } = {}) {
		let r = N(e), a = I();
		(!a || r?.el === a.triggerElement() || e === null || L(a, "submenu-switch")) && (i.set({ highlighted: e }), t && (r ? (r.el.focus({ preventScroll: !0 }), n && r.el.scrollIntoView({ block: "nearest" })) : D.element()?.focus({ preventScroll: !0 })));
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
	function R() {
		E()?.focus({ preventScroll: !0 });
	}
	let z;
	i.subscribe(() => {
		let e = N(i.get().highlighted)?.el;
		e !== z && (z?.removeAttribute("data-highlighted"), e?.setAttribute("data-highlighted", ""), z = e);
	});
	function B() {
		let e = c("trigger"), t = e && f?.internal.entryOf(e)?.key;
		t !== void 0 && f && f.internal.highlight(t);
	}
	function ge(e) {
		return e.checked ?? i.get().values[e.value] ?? e.defaultChecked ?? !1;
	}
	function V(e) {
		let t = d("radio-group", e);
		return t?.value === void 0 ? i.get().values[`radio:${e}`] ?? t?.defaultValue ?? null : t.value;
	}
	function _e(e, t, n = "item-press") {
		let r = !ge(e), a = C({
			reason: n,
			event: t
		}, A(n, t));
		if (e.onCheckedChange?.(r, a), a.canceled) return !1;
		let o = C({
			reason: n,
			event: t,
			value: e.value
		}, A(n, t));
		return M().options().onCheckedChange?.(r, o), !o.canceled && (e.checked === void 0 && i.set({ values: {
			...i.get().values,
			[e.value]: r
		} }), !0);
	}
	function ve(e, t, n, r = "item-press") {
		let a = d("radio-group", e);
		if (V(e) === t) return !1;
		let o = C({
			reason: r,
			event: n
		}, A(r, n));
		if (a?.onValueChange?.(t, o), o.canceled) return !1;
		let s = C({
			reason: r,
			event: n,
			group: e
		}, A(r, n));
		return M().options().onValueChange?.(t, s), !s.canceled && (a?.value === void 0 && i.set({ values: {
			...i.get().values,
			[`radio:${e}`]: t
		} }), !0);
	}
	let H = {
		...O.api,
		id: n,
		options: s,
		getPayload: () => i.get().payload,
		focus: () => R(),
		show: k,
		hide: j,
		parentMenu: () => f,
		popupElement: () => D.element(),
		itemProps: (e, t) => d(e, t),
		triggerElement: E,
		focusTriggerItem: B,
		checkboxValue: ge,
		radioValue: V,
		setCheckbox: _e,
		setRadio: ve,
		root: M,
		treeContains: De,
		isMounted: () => i.get().mounted,
		modalSetting: () => te(i.get().presentation, s().modal ?? w()?.internal.modal(), "pointer"),
		menubar: w,
		presentation: () => i.get().presentation,
		anchor: (e, t) => O.anchor() ?? (e ? re(e, t, E) : E()),
		action(e, t) {
			let n = M();
			e !== void 0 && n.runAction(e, t), n.hide({
				reason: "item-press",
				event: t,
				focus: "unless-moved"
			});
		},
		runAction: (e, t) => s().onAction?.(e, { event: t }),
		wait(e, t, n) {
			let r = b;
			Ce(i, e, t, () => r === b && n());
		},
		isPending: (e) => i.get().pending.includes(e),
		clearError(e) {
			i.get().error?.key === e && i.set({ error: null });
		},
		focusTrigger: R,
		internal: {
			findEntry: Ee,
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
				t ? i.set({ openChild: e }) : i.get().openChild === e && i.set({ openChild: null });
			},
			hoverItem(e, t) {
				if (t.pointerType === "touch") return;
				let n = x !== t.clientX || S !== t.clientY;
				x = t.clientX, S = t.clientY, (n || i.get().highlighted === null) && ye(e, t);
			},
			cancelHoverOpen: () => clearTimeout(y),
			trackPointer(e) {
				e.pointerType !== "touch" && (x = e.clientX, S = e.clientY);
			},
			popup: D,
			presentation: ue,
			layer: () => D.layer(),
			barArrow: G,
			barKeydown: Se,
			runPendingFocus: Oe,
			onKeyDown: q,
			pointerPress: we,
			takeOver: O.takeOver,
			contextOpen: Te,
			consumePressClick() {
				let e = U;
				return U = !1, e;
			}
		}
	};
	function ye(e, t) {
		let n = P(e);
		if (!n) return;
		let r = I();
		r && r.triggerElement() !== e && (_.contains({
			x: t.clientX,
			y: t.clientY
		}, () => ye(e, t)) || (_.stop(), !L(r, "submenu-switch", t))) || ((i.get().highlighted !== n.key || document.activeElement !== e) && F(n.key), clearTimeout(y), n.openSubmenu && !n.disabled() && i.get().presentation !== "sheet" && (y = setTimeout(() => !n.disabled() && n.openSubmenu("none", "trigger-hover", t), s().delay ?? 100)));
	}
	let U = !1, W = !1;
	function G(e, t) {
		let r = w()?.internal.menuArrow(n, e, t);
		return r === "close" && j({
			reason: "escape-key",
			event: t
		}), !!r;
	}
	function Se(e, t, r, a) {
		let o = w().internal.triggerKeydown(e, n, t, K(i.get(), a));
		o && k({
			focus: o,
			event: e,
			trigger: r,
			payload: a.payload
		});
	}
	function we(e, n, r, o) {
		U = !0;
		let { open: s, trigger: c } = i.get(), l = !s || c !== null && c !== r;
		s ? l ? O.takeOver({
			trigger: r,
			payload: o,
			reason: "trigger-press",
			event: n
		}) : W || j({
			reason: "trigger-press",
			event: n
		}) : k({
			focus: "popup",
			event: n,
			trigger: r,
			payload: o
		}), W = !1;
		let u = {
			x: n.clientX,
			y: n.clientY,
			time: performance.now()
		}, d = me(window, "pointerup", (n) => {
			d();
			let r = n.composedPath()[0];
			if (a(e, r) || (U = !1), !l) return;
			let i = performance.now() - u.time >= 200, o = Math.hypot(n.clientX - u.x, n.clientY - u.y) > 4;
			if (!i || !o && a(e, r)) return;
			let s = t(r, xe), c = s && Ee(s);
			c && !c.entry.disabled() && !c.entry.openSubmenu ? c.entry.activate(n) : s || a(e, r) || M().treeContains(r) || j({
				reason: "trigger-release",
				event: n,
				focus: !1
			});
		});
	}
	function Te(e, { event: t, by: n, key: r, payload: a }) {
		i.get().open ? (O.takeOver({
			trigger: r,
			payload: a,
			anchor: e,
			reason: "trigger-press",
			event: t
		}), n === "keyboard" && k({
			focus: "first",
			event: t
		})) : k({
			focus: n === "keyboard" ? "first" : "popup",
			event: t,
			by: n,
			anchor: e,
			trigger: r,
			payload: a
		});
	}
	function Ee(e) {
		let t = P(e);
		if (t) return { entry: t };
		for (let t of h) {
			let n = t.internal.findEntry(e);
			if (n) return n;
		}
	}
	function De(e) {
		let t = D.element() ?? c("content");
		return t && a(t, e) ? !0 : [...h].some((t) => t.treeContains(e));
	}
	function Oe() {
		let e = v;
		v = "none";
		let t = p.list();
		if (e === "first" && t.length) F(t[0].key, { scroll: !0 });
		else if (e === "last" && t.length) F(t.at(-1).key, { scroll: !0 });
		else if (e === "popup") return D.element();
	}
	function q(e) {
		if (e.target.closest("[role=\"menu\"]") !== D.element()) return;
		let t = p.list(), n = P(document.activeElement)?.key ?? i.get().highlighted, r = t.findIndex((e) => e.key === n), a = t[r], o = s().loop ?? !0, c = (n) => {
			if (e.preventDefault(), !t.length) return;
			let r = o ? (n + t.length) % t.length : Math.max(0, Math.min(t.length - 1, n));
			F(t[r].key, { scroll: !0 });
		}, l = de(D.element());
		switch (l && e.key === "ArrowRight" ? "ArrowLeft" : l && e.key === "ArrowLeft" ? "ArrowRight" : e.key) {
			case "ArrowDown": return c(r === -1 ? 0 : r + 1);
			case "ArrowUp": return c(r === -1 ? t.length - 1 : r - 1);
			case "Home":
			case "PageUp": return c(0);
			case "End":
			case "PageDown": return c(t.length - 1);
			case "ArrowRight":
				a?.openSubmenu && !a.disabled() ? (e.preventDefault(), a.openSubmenu("first", "trigger-press", e)) : M().internal.barArrow(1, e) && e.preventDefault();
				return;
			case "ArrowLeft":
				f ? (e.preventDefault(), j({
					reason: "escape-key",
					event: e,
					focus: !1
				}), B()) : G(-1, e) && e.preventDefault();
				return;
			case "Escape":
				e.preventDefault(), f ? (j({
					reason: "escape-key",
					event: e,
					focus: !1
				}), B()) : j({
					reason: "escape-key",
					event: e
				});
				return;
			case "Tab": return D.keydown(e);
			case "Enter":
			case " ":
				if (e.key === " " && g.active()) {
					let n = g(" ", t.map((e) => e.label()), r);
					if (n !== -1) {
						e.preventDefault(), F(t[n].key, { scroll: !0 });
						return;
					}
					g.reset();
				}
				if (!a || a.disabled() || a.openSubmenu || a.el.matches("a[href]")) {
					if (e.preventDefault(), !a || a.disabled()) return;
					let t = a.el;
					a.openSubmenu ? a.openSubmenu("first", "trigger-press", e) : ae(fe(e), () => t.click());
					return;
				}
				a.activate(e), e.preventDefault();
				return;
		}
		if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
			let n = g(e.key, t.map((e) => e.label()), r);
			n !== -1 && (e.preventDefault(), F(t[n].key, { scroll: !0 }));
		}
	}
	return H;
}
var Ee = Te, K = (e, t) => !!t.disabled || e.barDisabled, De = (e, t, n) => e.groupLabels.includes(n) ? `${t}-label-${R(n)}` : void 0, Oe = (e, t) => t || (e.trigger === null ? e.triggers.length > 0 : e.triggers.includes(e.trigger)), q = (e, t) => e.triggerElements[t] ?? "button", ke = (e) => ({
	trigger: e({
		props: {
			id: "id",
			disabled: "boolean",
			focusableWhenDisabled: "boolean",
			payload: "value",
			shortcut: "string"
		},
		selects: V({
			values: [],
			triggerElements: ({ key: e }) => [e]
		}),
		role: (e, { api: t, key: n }) => t.root() !== t || t.menubar() ? "menuitem" : q(e, n) === "other" ? "button" : void 0,
		roles: ["menuitem", "button"],
		focus: "roving",
		state: (e, { api: t, key: n, props: r }) => ({
			open: e.open && (t.root() !== t || e.trigger === null || e.trigger === n),
			disabled: K(e, r)
		}),
		attrs: (e, { id: t, key: r, api: i, props: a }) => {
			if (i.root() !== i) return {
				..._({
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
					..._(e, t, "menu", r),
					type: "button",
					tabindex: s ? "0" : "-1",
					"aria-disabled": o ? "true" : void 0,
					"data-disabled": o ? "" : void 0,
					"aria-keyshortcuts": a.shortcut ? n(a.shortcut, e.apple) : void 0
				};
			}
			return {
				..._(e, t, "menu", r),
				...F(q(e, r), {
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
			ge(n);
			let a = t.parentMenu(), o = [];
			a && o.push(a.internal.register(e, {
				key: e.id,
				kind: "submenu",
				label: () => j(e),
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
			})), !a && n.get().trigger === null && n.set({ trigger: r }), a || o.push(P(n, "triggers", r));
			let s = t.menubar(), c = L(e);
			if (!a && !s && q(n.get(), r) !== c && n.set({ triggerElements: {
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
			return a || o.push(N.register(() => t.itemProps("trigger", r)?.shortcut, (e) => {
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
			}, { layer: e })), a || o.push(we(n, e, t.runAction), () => {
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
		selects: V({ values: [] }),
		connect: c,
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
			...d(e, t),
			"aria-labelledby": Oe(e, n.root() !== n) ? `${t}-trigger` : void 0,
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
					s ??= a ? Me(e) : 0;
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
		selects: V({ values: [] }),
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
		selects: V({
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
			id: `${t}-item-${R(r)}`,
			tabindex: "-1",
			"aria-disabled": i.disabled || e.pending.includes(r) ? "true" : void 0,
			"aria-busy": e.pending.includes(r) ? "true" : void 0,
			"data-disabled": i.disabled ? "" : void 0,
			"data-pending": e.pending.includes(r) ? "" : void 0,
			"data-destructive": i.destructive ? "" : void 0,
			"aria-keyshortcuts": i.shortcut ? n(i.shortcut, e.apple) : void 0
		}),
		on: { pointermove: (e, { api: t, el: n }) => t.internal.hoverItem(n, e) },
		press: ({ api: e, key: t, props: n }, r) => Pe(e, t, n, r),
		bind(e, { api: t, key: n, props: r, id: i }) {
			let a = () => t.itemProps("item", n) ?? r, o = [me(e, "click", (r) => Fe(t, n, a, e, r)), t.internal.register(e, {
				key: n,
				kind: "item",
				label: () => a().label ?? j(e),
				disabled: () => e.getAttribute("aria-disabled") === "true",
				activate: (e) => Pe(t, n, a(), e)
			})];
			return () => o.forEach((e) => e());
		}
	}),
	group: e({
		props: { id: "id" },
		selects: V({ values: [] }),
		role: "group",
		attrs: (e, { id: t, key: n }) => ({ "aria-labelledby": De(e, t, n) })
	}),
	"group-label": e({
		props: { group: "string" },
		selects: V({ values: [] }),
		attrs: (e, { id: t, props: n }) => ({ id: `${t}-label-${R(n.group ?? "")}` }),
		bind: (e, { store: t, props: n }) => P(t, "groupLabels", n.group)
	}),
	separator: e({
		selects: V({ values: [] }),
		role: "separator",
		attrs: () => ({ "aria-orientation": "horizontal" })
	}),
	shortcut: e({
		selects: V({ values: [] }),
		attrs: () => ({
			"aria-hidden": "true",
			translate: "no"
		})
	})
}), J = (e) => e, Y = { slots: {
	"checkbox-item": J({
		props: {
			value: "string",
			label: "string",
			disabled: "boolean",
			checked: "boolean",
			defaultChecked: "boolean",
			onCheckedChange: "callback",
			closeOnSelect: "boolean"
		},
		selects: V({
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
				id: `${t}-item-${R(n)}`,
				tabindex: "-1",
				"aria-checked": String(a),
				"aria-disabled": r.disabled ? "true" : void 0,
				"data-disabled": r.disabled ? "" : void 0,
				...z(a)
			};
		},
		on: { pointermove: (e, { api: t, el: n }) => t.internal.hoverItem(n, e) },
		press: ({ api: e, props: t }, n) => Ie(e, t, n),
		bind(e, { api: t, key: n, props: r }) {
			return t.internal.register(e, {
				key: n,
				kind: "checkbox",
				label: () => (t.itemProps("checkbox-item", n) ?? r).label ?? j(e),
				disabled: () => e.getAttribute("aria-disabled") === "true",
				activate: (e) => Ie(t, t.itemProps("checkbox-item", n) ?? r, e)
			});
		}
	}),
	"radio-group": J({
		props: {
			name: "id",
			value: "string",
			defaultValue: "string",
			onValueChange: "callback"
		},
		selects: V({ values: ({ props: e }) => [`radio:${e.name}`] }),
		role: "group",
		state: (e, { props: t, api: n }) => ({ value: n.radioValue(t.name) }),
		attrs: (e, { id: t, props: n }) => ({ "aria-labelledby": De(e, t, n.name) })
	}),
	"radio-item": J({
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
		selects: V({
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
				id: `${t}-item-${R(r.group ?? "")}-${R(n)}`,
				tabindex: "-1",
				"aria-checked": String(a),
				"aria-disabled": r.disabled ? "true" : void 0,
				"data-disabled": r.disabled ? "" : void 0,
				...z(a)
			};
		},
		on: { pointermove: (e, { api: t, el: n }) => t.internal.hoverItem(n, e) },
		press: ({ api: e, props: t }, n) => Le(e, t, n),
		bind(e, { api: t, key: n, props: r }) {
			return t.internal.register(e, {
				key: `${r.group}:${n}`,
				kind: "radio",
				label: () => (t.itemProps("radio-item", n) ?? r).label ?? j(e),
				disabled: () => e.getAttribute("aria-disabled") === "true",
				activate: (e) => Le(t, t.itemProps("radio-item", n) ?? r, e)
			});
		}
	}),
	"item-indicator": J({
		props: {
			id: "id",
			item: "string",
			itemKey: "string",
			group: "string",
			keepMounted: "boolean"
		},
		selects: V({ values: ({ props: e, api: t }) => [Ae(t, e)] }),
		present: (e, { props: t, api: n }) => !!t.keepMounted || je(n, t).checked,
		state: (e, { props: t, api: n }) => je(n, t),
		attrs: (e, { props: t, api: n }) => {
			let { checked: r, disabled: i } = je(n, t);
			return {
				"aria-hidden": "true",
				...z(r),
				"data-disabled": i ? "" : void 0
			};
		},
		bind: (e, { api: t, props: n }) => je(t, n).checked ? B(e) : void 0
	})
} };
function Ae(e, t) {
	if (t.item === "checkbox-item") return t.itemKey;
	let n = e.itemProps(t.item, t.itemKey);
	return `radio:${t.group ?? n?.group}`;
}
function je(e, t) {
	let n = e.itemProps(t.item, t.itemKey);
	return n ? {
		checked: t.item === "checkbox-item" ? e.checkboxValue(n) : e.radioValue(t.group ?? n.group) === n.value,
		disabled: !!n.disabled
	} : {
		checked: !1,
		disabled: !1
	};
}
function Me(e) {
	let t = getComputedStyle(e);
	return (parseFloat(t.paddingTop) || 0) + (parseFloat(t.borderTopWidth) || 0);
}
var Ne = /* @__PURE__ */ new WeakSet();
function Pe(e, t, n, r, a = r ?? M()) {
	if (n.disabled || e.isPending(t)) return;
	r && Ne.add(r), e.clearError(t);
	let o = [n.onSelect?.(a)], s = a.defaultPrevented;
	!s && n.value !== void 0 && o.push(e.root().runAction(n.value, r));
	let c = !s && n.closeOnSelect !== !1, l = o.filter(i);
	l.length ? e.wait(t, Promise.all(l), () => c && e.action(void 0, r)) : c && e.action(void 0, r);
}
function Fe(e, t, n, r, i) {
	r.matches("a[href]") && !I(i, r) && r.ownerDocument.defaultView?.addEventListener("click", (r) => {
		r === i && i.defaultPrevented && !Ne.has(i) && Pe(e, t, n(), i, M());
	}, { once: !0 });
}
function Ie(e, t, n) {
	t.disabled || e.setCheckbox(t, n) && t.closeOnSelect && e.action(void 0, n);
}
function Le(e, t, n) {
	if (t.disabled) return;
	let r = t.group;
	(e.radioValue(r) === t.value || e.setRadio(r, t.value, n)) && t.closeOnSelect && e.action(void 0, n);
}
// node_modules/@ui-sdk/core/dist/components/menu/menu.js
var X = /* @__PURE__ */ ce({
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
		apple: p(),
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
		let t = Ee(e);
		return e.options().parent?.internal.children.add(t), t;
	},
	slots: ke,
	agent: { actions: ["setOpen"] }
}), Z = /* @__PURE__ */ e(_e(), 1), Re = Z.createContext(null), Q = ve(), ze = ue(X, {
	trigger: "button",
	shortcut: "span",
	separator: "div"
});
O(X, "radio-group");
var Be = Z.createContext(void 0), Ve = Z.createContext(null), He = Z.createContext(null);
function $() {
	return le(X);
}
function Ue() {
	return w(X, "radio-group")?.name;
}
function We({ children: e, items: t, container: n, ...r }) {
	let i = Z.useContext(Re), a = E(X, {
		items: t,
		...r,
		menubar: i ? se(i, () => i.api) : void 0
	});
	g(r.controller, a);
	let o = U(e, Ke), [s, c] = H(!!t && !o), l = s || o;
	return /* @__PURE__ */ (0, Q.jsx)(k, {
		handle: a,
		children: /* @__PURE__ */ (0, Q.jsxs)(Be.Provider, {
			value: n,
			children: [/* @__PURE__ */ (0, Q.jsx)(Re.Provider, {
				value: null,
				children: /* @__PURE__ */ (0, Q.jsx)(W, {
					value: c,
					children: e
				})
			}), /* @__PURE__ */ (0, Q.jsx)(W, {
				value: null,
				children: t && !l && /* @__PURE__ */ (0, Q.jsx)(Ke, { children: /* @__PURE__ */ (0, Q.jsx)(at, { items: t }) })
			})]
		})
	});
}
function Ge({ controller: e, ...t }) {
	let { disabled: n, focusableWhenDisabled: r, payload: i, shortcut: a, render: o, ...s } = t;
	return /* @__PURE__ */ (0, Q.jsx)(y, {
		primitive: X,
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
		children: /* @__PURE__ */ (0, Q.jsx)(ze.Trigger, { ...t })
	});
}
function Ke({ side: e, align: t, sideOffset: n, alignOffset: r, collisionPadding: i, arrowPadding: a, anchor: o, finalFocus: c, keepMounted: l, container: u, render: d, ...p }) {
	ye();
	let m = $(), g = s(f(u, Be)), _ = {
		side: e,
		align: t,
		sideOffset: n,
		alignOffset: r,
		collisionPadding: i,
		arrowPadding: a,
		anchor: o,
		finalFocus: c,
		keepMounted: l
	}, y = m.api.root() !== m.api, ee = {
		...p,
		render: y ? d : v(m, d)
	}, b = T(m, "content", _, ee);
	return b && (y ? b : h(b, g));
}
function qe({ value: e, label: t, disabled: n, shortcut: r, closeOnSelect: i, destructive: a, onSelect: o, render: s, children: c, ...l }) {
	let u = $(), d = {
		id: Z.useId(),
		value: e,
		label: t,
		disabled: n,
		shortcut: r,
		closeOnSelect: i,
		destructive: a,
		onSelect: o
	}, f = (e) => /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [typeof c == "function" ? c(e) : c, r && /* @__PURE__ */ (0, Q.jsx)(Je, { children: m(r, u.state.apple) })] });
	return T(u, "item", d, {
		...l,
		children: f,
		render: s
	});
}
var Je = ze.Shortcut;
function Ye({ value: e, label: t, disabled: n, checked: r, defaultChecked: i, onCheckedChange: a, closeOnSelect: o, render: s, ...c }) {
	let l = $();
	l.instance.use(Y);
	let u = {
		value: e,
		label: t,
		disabled: n,
		checked: r,
		defaultChecked: i,
		onCheckedChange: a,
		closeOnSelect: o
	}, d = Z.useMemo(() => ({
		item: "checkbox-item",
		itemKey: e
	}), [e]);
	return /* @__PURE__ */ (0, Q.jsx)(He.Provider, {
		value: d,
		children: T(l, "checkbox-item", u, {
			...c,
			render: s
		})
	});
}
function Xe({ name: e, value: t, defaultValue: n, onValueChange: r, render: i, ...a }) {
	let o = $();
	o.instance.use(Y);
	let s = Z.useId(), c = e ?? s;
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
	let o = $();
	o.instance.use(Y);
	let s = Ue(), c = {
		group: s ?? "",
		value: e,
		label: t,
		disabled: n,
		closeOnSelect: r
	}, l = Z.useMemo(() => ({
		item: "radio-item",
		itemKey: e,
		group: s ?? ""
	}), [e, s]);
	if (!s) throw Error("<MenuRadioItem> must be used inside <MenuRadioGroup>.");
	return /* @__PURE__ */ (0, Q.jsx)(He.Provider, {
		value: l,
		children: T(o, "radio-item", c, {
			...a,
			render: i
		})
	});
}
function Qe({ keepMounted: e, render: t, ...n }) {
	let r = $();
	r.instance.use(Y);
	let i = Z.useId(), a = Z.useContext(He);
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
	let t = Z.useId();
	return /* @__PURE__ */ (0, Q.jsx)(Ve.Provider, {
		value: t,
		children: T($(), "group", { id: t }, e)
	});
}
function et({ render: e, ...t }) {
	let n = $(), r = Ue(), i = Z.useContext(Ve), a = r ?? i;
	if (!a) throw Error("<MenuGroupLabel> must be used inside <MenuGroup> or <MenuRadioGroup>.");
	return T(n, "group-label", {
		id: a,
		group: a
	}, {
		...t,
		render: e
	}, "div");
}
var tt = ze.Separator;
function nt({ children: e, ...t }) {
	let n = $(), r = E(X, {
		...t,
		parent: n.api
	});
	return /* @__PURE__ */ (0, Q.jsx)(k, {
		handle: r,
		children: e
	});
}
function rt({ disabled: e, ...t }) {
	return T($(), "trigger", { disabled: e }, t);
}
var it = Ke;
function at({ items: e }) {
	return e.map((e, t) => {
		let n = typeof e == "string" ? {
			value: e,
			label: e
		} : e;
		switch (n.type) {
			case void 0:
			case "item": return /* @__PURE__ */ (0, Q.jsx)(qe, {
				value: n.value,
				disabled: n.disabled,
				shortcut: n.shortcut,
				closeOnSelect: n.closeOnSelect,
				destructive: n.destructive,
				children: n.label
			}, n.value);
			case "separator": return /* @__PURE__ */ (0, Q.jsx)(tt, {}, `separator-${t}`);
			case "group": return /* @__PURE__ */ (0, Q.jsxs)($e, { children: [n.label && /* @__PURE__ */ (0, Q.jsx)(et, { children: n.label }), /* @__PURE__ */ (0, Q.jsx)(at, { items: n.items })] }, `group-${t}`);
			case "checkbox": return /* @__PURE__ */ (0, Q.jsx)(Ye, {
				value: n.value,
				disabled: n.disabled,
				checked: n.checked,
				defaultChecked: n.defaultChecked,
				closeOnSelect: n.closeOnSelect,
				children: n.label
			}, n.value);
			case "radio-group": return /* @__PURE__ */ (0, Q.jsxs)(Xe, {
				name: n.name,
				value: n.value,
				defaultValue: n.defaultValue,
				children: [n.label && /* @__PURE__ */ (0, Q.jsx)(et, { children: n.label }), n.items.map((e) => /* @__PURE__ */ (0, Q.jsx)(Ze, {
					value: e.value,
					disabled: e.disabled,
					children: e.label
				}, e.value))]
			}, n.name);
			case "submenu": return /* @__PURE__ */ (0, Q.jsxs)(nt, { children: [/* @__PURE__ */ (0, Q.jsx)(rt, {
				disabled: n.disabled,
				children: n.label
			}), /* @__PURE__ */ (0, Q.jsx)(it, { children: /* @__PURE__ */ (0, Q.jsx)(at, { items: n.items }) })] }, `submenu-${t}`);
		}
	});
}
export { et as a, Xe as c, Je as d, nt as f, Ge as h, $e as i, Ze as l, rt as m, Ye as n, qe as o, it as p, Ke as r, Qe as s, We as t, tt as u };
