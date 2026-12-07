import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { B as t, C as n, F as r, I as i, L as a, N as o, P as s, T as c, U as l, W as u, a as d, d as f, f as p, i as m, l as ee, n as h, o as g, p as _, r as v, s as te, t as y, u as ne, v as b, z as x } from "./popup-RwDytneV.js";
import { S, _ as re, a as ie, b as ae, c as C, d as w, f as T, g as oe, i as se, l as E, m as ce, n as D, o as le, p as O, r as k, s as A, t as j, v as ue, w as M } from "./glass-popup-Dlw9blEe.js";
import { M as N, O as de, R as P, S as F, Y as I, Z as fe, a as L, b as R, c as z, d as B, f as V, g as pe, l as me, m as he, n as H, nt as ge, o as _e, t as U, y as W } from "./use-primitive-BNPjnd12.js";
import { r as ve } from "./env-DFdBg4kd.js";
import { n as ye, r as G } from "./events-BMltcvYJ.js";
import { c as be, i as xe, n as Se, r as Ce } from "./shortcuts-Dg1L4oej.js";
import { n as we, t as Te } from "./jsx-runtime-CeLZwjoV.js";
// node_modules/@ui-sdk/core/dist/foundation/shortcuts/shortcut-slot.js
function Ee(e) {
	queueMicrotask(() => e.get().apple !== t() && e.set({ apple: t() }));
}
// node_modules/@ui-sdk/core/dist/foundation/popups/safe-area.js
function De({ restTimeout: e = 300 } = {}) {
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
			let l = n.getBoundingClientRect(), u = r === "x" ? l.left >= t.x ? l.left : l.right : l.top >= t.y ? l.top : l.bottom, d = r === "x" ? Oe(s, t, {
				x: u,
				y: l.top - 8
			}, {
				x: u,
				y: l.bottom + 8
			}) : Oe(s, t, {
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
function Oe(e, t, n, r) {
	let i = (e, t, n) => (e.x - n.x) * (t.y - n.y) - (t.x - n.x) * (e.y - n.y), a = i(e, t, n), o = i(e, n, r), s = i(e, r, t);
	return !((a < 0 || o < 0 || s < 0) && (a > 0 || o > 0 || s > 0));
}
// node_modules/@ui-sdk/core/dist/components/menu/menu-api.js
var ke = "[role=\"menuitem\"],[role=\"menuitemcheckbox\"],[role=\"menuitemradio\"]";
function Ae(e, t) {
	for (let n of e) typeof n != "string" && ((n.type ?? "item") === "item" && "shortcut" in n && n.shortcut && !n.disabled && t(n.value, n.shortcut), (n.type === "group" || n.type === "submenu" && !n.disabled) && Ae(n.items, t));
}
function je(e, t, n, r) {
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
function Me(e, t, n) {
	let r, i = [], a = (t) => {
		let r = `shortcut:${t}`;
		if (e.get().pending.includes(r)) return;
		e.get().error?.key === r && e.set({ error: null });
		let i = n(t);
		u(i) && je(e, r, i, () => {});
	}, o = () => {
		let { shortcutItems: n } = e.get();
		n !== r && (r = n, i.forEach((e) => e()), i = [], n && Ae(n, (e, n) => i.push(Se.register(n, () => a(e), { layer: t }))));
	};
	o();
	let s = e.subscribe(o);
	return () => {
		s(), i.forEach((e) => e());
	};
}
function Ne(e) {
	let { id: t, store: a, options: s, element: c, props: u } = e;
	ee(e, ["highlighted"], (e) => e ? void 0 : { highlighted: null });
	let d = s().parent, p = ge(), m = /* @__PURE__ */ new WeakMap(), h = /* @__PURE__ */ new Set(), g = n(), _ = De(), v = "none";
	l({
		...e,
		options: () => j().options()
	}, () => a.get().pending.length > 0);
	let y, b = 0, x = NaN, S = NaN, ie = d ? void 0 : s().menubar, C = () => ie?.();
	function w() {
		let e = a.get().trigger;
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
	let T = () => w().el, se = (t) => te(e, "trigger").some(({ el: e, props: n }) => e.contains(t) && !K(a.get(), n)), E = ae(e, {
		preset: ce,
		behavior: { blur: d ? "never" : "always" },
		rules: () => ({
			trigger: T,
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
				if ([...h].some((t) => t.treeContains(e)) || C()?.internal.onTrigger(e) || t && se(e)) return !0;
				let { el: n, context: r } = w();
				return n?.contains(e) ? !r || t?.button === 2 : !1;
			},
			modal: () => ({
				...ne(j().modalSetting()),
				...d && { inertAndLock: !1 }
			}),
			persistent: () => {
				let e = C()?.internal.element();
				return e && j().modalSetting() === !0 ? [e] : [];
			},
			parent: d && (() => d.internal.layer()),
			presentation: () => d ? d.presentation() : C() || w().context ? "popover" : s().presentation,
			onOpenChange(e) {
				d?.internal.childOpenChanged(t, e), C()?.internal.openChanged(t, e), e || (b++, clearTimeout(y), _.stop(), h.forEach((e) => e.hide({
					reason: "parent-close",
					focus: !1
				})), a.set({ highlighted: null }));
			},
			onEscape: d ? (e) => {
				A({
					reason: "escape-key",
					event: e,
					focus: !1
				}), B();
			} : void 0,
			open(e, n) {
				let { event: r } = e;
				(d ? [...d.internal.children] : []).every((e) => e === H || L(e, "submenu-switch")) && C()?.internal.opening(t, r) !== !1 && (v = e.focus ?? "first", W = e.reason === "trigger-hover", n(e.by ?? f(r)));
			},
			reopen(e) {
				v = e.focus ?? "first", Te()?.focus({ preventScroll: !0 });
			},
			close({ reason: e, event: t }, n) {
				let r = P();
				if (r && !fe(F(e, t), () => L(r, "parent-close"))) return;
				let a = D.element(), s = a && o(a.ownerDocument), c = e === "parent-close" && !!s && i(a, s);
				n() && c && B();
			}
		})
	}), D = E.internal.popup, le = E.internal.presentation, O = E.internal.control, { show: k, hide: A } = O;
	function j() {
		return d ? d.root() : H;
	}
	function ue(e) {
		let t = e === null ? void 0 : p.get(e);
		return t?.el.isConnected ? t : void 0;
	}
	let M = (e) => m.get(e);
	function N(e, { focus: t = !0, scroll: n = !1 } = {}) {
		let r = ue(e), i = P();
		(!i || r?.el === i.triggerElement() || e === null || L(i, "submenu-switch")) && (a.set({ highlighted: e }), t && (r ? (r.el.focus({ preventScroll: !0 }), n && r.el.scrollIntoView({ block: "nearest" })) : D.element()?.focus({ preventScroll: !0 })));
	}
	function P() {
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
		T()?.focus({ preventScroll: !0 });
	}
	let z;
	a.subscribe(() => {
		let e = ue(a.get().highlighted)?.el;
		e !== z && (z?.removeAttribute("data-highlighted"), e?.setAttribute("data-highlighted", ""), z = e);
	});
	function B() {
		let e = c("trigger"), t = e && d?.internal.entryOf(e)?.key;
		t !== void 0 && d && d.internal.highlight(t);
	}
	function V(e) {
		return e.checked ?? a.get().values[e.value] ?? e.defaultChecked ?? !1;
	}
	function pe(e) {
		let t = u("radio-group", e);
		return t?.value === void 0 ? a.get().values[`radio:${e}`] ?? t?.defaultValue ?? null : t.value;
	}
	function me(e, t, n = "item-press") {
		let r = !V(e), i = I({
			reason: n,
			event: t
		}, F(n, t));
		if (e.onCheckedChange?.(r, i), i.canceled) return !1;
		let o = I({
			reason: n,
			event: t,
			value: e.value
		}, F(n, t));
		return j().options().onCheckedChange?.(r, o), !o.canceled && (e.checked === void 0 && a.set({ values: {
			...a.get().values,
			[e.value]: r
		} }), !0);
	}
	function he(e, t, n, r = "item-press") {
		let i = u("radio-group", e);
		if (pe(e) === t) return !1;
		let o = I({
			reason: r,
			event: n
		}, F(r, n));
		if (i?.onValueChange?.(t, o), o.canceled) return !1;
		let s = I({
			reason: r,
			event: n,
			group: e
		}, F(r, n));
		return j().options().onValueChange?.(t, s), !s.canceled && (i?.value === void 0 && a.set({ values: {
			...a.get().values,
			[`radio:${e}`]: t
		} }), !0);
	}
	let H = {
		...O.api,
		id: t,
		options: s,
		getPayload: () => a.get().payload,
		focus: () => R(),
		show: k,
		hide: A,
		parentMenu: () => d,
		popupElement: () => D.element(),
		itemProps: (e, t) => u(e, t),
		triggerElement: T,
		focusTriggerItem: B,
		checkboxValue: V,
		radioValue: pe,
		setCheckbox: me,
		setRadio: he,
		root: j,
		treeContains: we,
		isMounted: () => a.get().mounted,
		modalSetting: () => oe(a.get().presentation, s().modal ?? C()?.internal.modal(), "pointer"),
		menubar: C,
		presentation: () => a.get().presentation,
		anchor: (e, t) => O.anchor() ?? (e ? re(e, t, T) : T()),
		action(e, t) {
			let n = j();
			e !== void 0 && n.runAction(e, t), n.hide({
				reason: "item-press",
				event: t,
				focus: "unless-moved"
			});
		},
		runAction: (e, t) => s().onAction?.(e, { event: t }),
		wait(e, t, n) {
			let r = b;
			je(a, e, t, () => r === b && n());
		},
		isPending: (e) => a.get().pending.includes(e),
		clearError(e) {
			a.get().error?.key === e && a.set({ error: null });
		},
		focusTrigger: R,
		internal: {
			findEntry: Ce,
			entryOf: M,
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
			highlight: N,
			childOpenChanged(e, t) {
				t ? a.set({ openChild: e }) : a.get().openChild === e && a.set({ openChild: null });
			},
			hoverItem(e, t) {
				if (t.pointerType === "touch") return;
				let n = x !== t.clientX || S !== t.clientY;
				x = t.clientX, S = t.clientY, (n || a.get().highlighted === null) && _e(e, t);
			},
			cancelHoverOpen: () => clearTimeout(y),
			trackPointer(e) {
				e.pointerType !== "touch" && (x = e.clientX, S = e.clientY);
			},
			popup: D,
			presentation: le,
			layer: () => D.layer(),
			barArrow: G,
			barKeydown: be,
			runPendingFocus: Te,
			onKeyDown: Ee,
			pointerPress: xe,
			takeOver: O.takeOver,
			contextOpen: Se,
			consumePressClick() {
				let e = U;
				return U = !1, e;
			}
		}
	};
	function _e(e, t) {
		let n = M(e);
		if (!n) return;
		let r = P();
		r && r.triggerElement() !== e && (_.contains({
			x: t.clientX,
			y: t.clientY
		}, () => _e(e, t)) || (_.stop(), !L(r, "submenu-switch", t))) || ((a.get().highlighted !== n.key || document.activeElement !== e) && N(n.key), clearTimeout(y), n.openSubmenu && !n.disabled() && a.get().presentation !== "sheet" && (y = setTimeout(() => !n.disabled() && n.openSubmenu("none", "trigger-hover", t), s().delay ?? 100)));
	}
	let U = !1, W = !1;
	function G(e, n) {
		let r = C()?.internal.menuArrow(t, e, n);
		return r === "close" && A({
			reason: "escape-key",
			event: n
		}), !!r;
	}
	function be(e, n, r, i) {
		let o = C().internal.triggerKeydown(e, t, n, K(a.get(), i));
		o && k({
			focus: o,
			event: e,
			trigger: r,
			payload: i.payload
		});
	}
	function xe(e, t, n, o) {
		U = !0;
		let { open: s, trigger: c } = a.get(), l = !s || c !== null && c !== n;
		s ? l ? O.takeOver({
			trigger: n,
			payload: o,
			reason: "trigger-press",
			event: t
		}) : W || A({
			reason: "trigger-press",
			event: t
		}) : k({
			focus: "popup",
			event: t,
			trigger: n,
			payload: o
		}), W = !1;
		let u = {
			x: t.clientX,
			y: t.clientY,
			time: performance.now()
		}, d = ye(window, "pointerup", (t) => {
			d();
			let n = t.composedPath()[0];
			if (i(e, n) || (U = !1), !l) return;
			let a = performance.now() - u.time >= 200, o = Math.hypot(t.clientX - u.x, t.clientY - u.y) > 4;
			if (!a || !o && i(e, n)) return;
			let s = r(n, ke), c = s && Ce(s);
			c && !c.entry.disabled() && !c.entry.openSubmenu ? c.entry.activate(t) : s || i(e, n) || j().treeContains(n) || A({
				reason: "trigger-release",
				event: t,
				focus: !1
			});
		});
	}
	function Se(e, { event: t, by: n, key: r, payload: i }) {
		a.get().open ? (O.takeOver({
			trigger: r,
			payload: i,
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
			payload: i
		});
	}
	function Ce(e) {
		let t = M(e);
		if (t) return { entry: t };
		for (let t of h) {
			let n = t.internal.findEntry(e);
			if (n) return n;
		}
	}
	function we(e) {
		let t = D.element() ?? c("content");
		return t && i(t, e) ? !0 : [...h].some((t) => t.treeContains(e));
	}
	function Te() {
		let e = v;
		v = "none";
		let t = p.list();
		if (e === "first" && t.length) N(t[0].key, { scroll: !0 });
		else if (e === "last" && t.length) N(t.at(-1).key, { scroll: !0 });
		else if (e === "popup") return D.element();
	}
	function Ee(e) {
		if (e.target.closest("[role=\"menu\"]") !== D.element()) return;
		let t = p.list(), n = M(document.activeElement)?.key ?? a.get().highlighted, r = t.findIndex((e) => e.key === n), i = t[r], o = s().loop ?? !0, c = (n) => {
			if (e.preventDefault(), !t.length) return;
			let r = o ? (n + t.length) % t.length : Math.max(0, Math.min(t.length - 1, n));
			N(t[r].key, { scroll: !0 });
		}, l = ve(D.element());
		switch (l && e.key === "ArrowRight" ? "ArrowLeft" : l && e.key === "ArrowLeft" ? "ArrowRight" : e.key) {
			case "ArrowDown": return c(r === -1 ? 0 : r + 1);
			case "ArrowUp": return c(r === -1 ? t.length - 1 : r - 1);
			case "Home":
			case "PageUp": return c(0);
			case "End":
			case "PageDown": return c(t.length - 1);
			case "ArrowRight":
				i?.openSubmenu && !i.disabled() ? (e.preventDefault(), i.openSubmenu("first", "trigger-press", e)) : j().internal.barArrow(1, e) && e.preventDefault();
				return;
			case "ArrowLeft":
				d ? (e.preventDefault(), A({
					reason: "escape-key",
					event: e,
					focus: !1
				}), B()) : G(-1, e) && e.preventDefault();
				return;
			case "Escape":
				e.preventDefault(), d ? (A({
					reason: "escape-key",
					event: e,
					focus: !1
				}), B()) : A({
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
						e.preventDefault(), N(t[n].key, { scroll: !0 });
						return;
					}
					g.reset();
				}
				if (!i || i.disabled() || i.openSubmenu || i.el.matches("a[href]")) {
					if (e.preventDefault(), !i || i.disabled()) return;
					let t = i.el;
					i.openSubmenu ? i.openSubmenu("first", "trigger-press", e) : fe(de(e), () => t.click());
					return;
				}
				i.activate(e), e.preventDefault();
				return;
		}
		if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
			let n = g(e.key, t.map((e) => e.label()), r);
			n !== -1 && (e.preventDefault(), N(t[n].key, { scroll: !0 }));
		}
	}
	return H;
}
var Pe = Ne, K = (e, t) => !!t.disabled || e.barDisabled, Fe = (e, t, n) => e.groupLabels.includes(n) ? `${t}-label-${R(n)}` : void 0, Ie = (e, t) => t || (e.trigger === null ? e.triggers.length > 0 : e.triggers.includes(e.trigger)), Le = (e, t) => e.triggerElements[t] ?? "button", Re = (e) => ({
	trigger: e({
		props: {
			id: "id",
			disabled: "boolean",
			focusableWhenDisabled: "boolean",
			payload: "value",
			shortcut: "string"
		},
		selects: M({
			values: [],
			triggerElements: ({ key: e }) => [e]
		}),
		role: (e, { api: t, key: n }) => t.root() !== t || t.menubar() ? "menuitem" : Le(e, n) === "other" ? "button" : void 0,
		roles: ["menuitem", "button"],
		focus: "roving",
		state: (e, { api: t, key: n, props: r }) => ({
			open: e.open && (t.root() !== t || e.trigger === null || e.trigger === n),
			disabled: K(e, r)
		}),
		attrs: (e, { id: t, key: n, api: r, props: i }) => {
			if (r.root() !== r) return {
				..._({
					...e,
					trigger: null
				}, t, "menu"),
				tabindex: "-1",
				"aria-disabled": i.disabled ? "true" : void 0,
				"data-disabled": i.disabled ? "" : void 0
			};
			if (r.menubar()) {
				let a = K(e, i), o = e.barStop ?? r.menubar().internal.isStop(t, !a);
				return {
					..._(e, t, "menu", n),
					type: "button",
					tabindex: o ? "0" : "-1",
					"aria-disabled": a ? "true" : void 0,
					"data-disabled": a ? "" : void 0,
					"aria-keyshortcuts": i.shortcut ? s(i.shortcut, e.apple) : void 0
				};
			}
			return {
				..._(e, t, "menu", n),
				...xe(Le(e, n), {
					type: "button",
					disabled: !!i.disabled,
					focusable: !!i.focusableWhenDisabled
				}),
				"data-disabled": i.disabled ? "" : void 0,
				"aria-keyshortcuts": i.shortcut ? s(i.shortcut, e.apple) : void 0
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
			Ee(n);
			let a = t.parentMenu(), o = [];
			a && o.push(a.internal.register(e, {
				key: e.id,
				kind: "submenu",
				label: () => c(e),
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
			})), !a && n.get().trigger === null && n.set({ trigger: r }), a || o.push(S(n, "triggers", r));
			let s = t.menubar(), l = Ce(e);
			if (!a && !s && Le(n.get(), r) !== l && n.set({ triggerElements: {
				...n.get().triggerElements,
				[r]: l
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
			return a || o.push(Se.register(() => t.itemProps("trigger", r)?.shortcut, (e) => {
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
			}, { layer: e })), a || o.push(Me(n, e, t.runAction), () => {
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
		selects: M({ values: [] }),
		connect: b,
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
			...p(e, t),
			"aria-labelledby": Ie(e, n.root() !== n) ? `${t}-trigger` : void 0,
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
					s ??= a ? Ve(e) : 0;
					let r = o();
					return ue(r, {
						side: r.side ?? (a || n.menubar()?.internal.orientation() === "vertical" ? ve(t) ? "left" : "right" : "bottom"),
						align: "start",
						sideOffset: a ? 0 : 4,
						alignOffset: -s
					});
				},
				rendered: (e) => P(t, e),
				initialFocus: n.internal.runPendingFocus,
				drillIn: a && (() => [a.popupElement(), n.triggerElement()])
			});
		}
	}),
	viewport: e({
		selects: M({ values: [] }),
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
		selects: M({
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
		attrs: (e, { id: t, key: n, props: r }) => ({
			id: `${t}-item-${R(n)}`,
			tabindex: "-1",
			"aria-disabled": r.disabled || e.pending.includes(n) ? "true" : void 0,
			"aria-busy": e.pending.includes(n) ? "true" : void 0,
			"data-disabled": r.disabled ? "" : void 0,
			"data-pending": e.pending.includes(n) ? "" : void 0,
			"data-destructive": r.destructive ? "" : void 0,
			"aria-keyshortcuts": r.shortcut ? s(r.shortcut, e.apple) : void 0
		}),
		on: { pointermove: (e, { api: t, el: n }) => t.internal.hoverItem(n, e) },
		press: ({ api: e, key: t, props: n }, r) => Ue(e, t, n, r),
		bind(e, { api: t, key: n, props: r, id: i }) {
			let a = () => t.itemProps("item", n) ?? r, o = [ye(e, "click", (r) => We(t, n, a, e, r)), t.internal.register(e, {
				key: n,
				kind: "item",
				label: () => a().label ?? c(e),
				disabled: () => e.getAttribute("aria-disabled") === "true",
				activate: (e) => Ue(t, n, a(), e)
			})];
			return () => o.forEach((e) => e());
		}
	}),
	group: e({
		props: { id: "id" },
		selects: M({ values: [] }),
		role: "group",
		attrs: (e, { id: t, key: n }) => ({ "aria-labelledby": Fe(e, t, n) })
	}),
	"group-label": e({
		props: { group: "string" },
		selects: M({ values: [] }),
		attrs: (e, { id: t, props: n }) => ({ id: `${t}-label-${R(n.group ?? "")}` }),
		bind: (e, { store: t, props: n }) => S(t, "groupLabels", n.group)
	}),
	separator: e({
		selects: M({ values: [] }),
		role: "separator",
		attrs: () => ({ "aria-orientation": "horizontal" })
	}),
	shortcut: e({
		selects: M({ values: [] }),
		attrs: () => ({
			"aria-hidden": "true",
			translate: "no"
		})
	})
}), q = (e) => e, ze = { slots: {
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
		selects: M({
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
				...W(a)
			};
		},
		on: { pointermove: (e, { api: t, el: n }) => t.internal.hoverItem(n, e) },
		press: ({ api: e, props: t }, n) => Ge(e, t, n),
		bind(e, { api: t, key: n, props: r }) {
			return t.internal.register(e, {
				key: n,
				kind: "checkbox",
				label: () => (t.itemProps("checkbox-item", n) ?? r).label ?? c(e),
				disabled: () => e.getAttribute("aria-disabled") === "true",
				activate: (e) => Ge(t, t.itemProps("checkbox-item", n) ?? r, e)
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
		selects: M({ values: ({ props: e }) => [`radio:${e.name}`] }),
		role: "group",
		state: (e, { props: t, api: n }) => ({ value: n.radioValue(t.name) }),
		attrs: (e, { id: t, props: n }) => ({ "aria-labelledby": Fe(e, t, n.name) })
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
		selects: M({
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
				...W(a)
			};
		},
		on: { pointermove: (e, { api: t, el: n }) => t.internal.hoverItem(n, e) },
		press: ({ api: e, props: t }, n) => Ke(e, t, n),
		bind(e, { api: t, key: n, props: r }) {
			return t.internal.register(e, {
				key: `${r.group}:${n}`,
				kind: "radio",
				label: () => (t.itemProps("radio-item", n) ?? r).label ?? c(e),
				disabled: () => e.getAttribute("aria-disabled") === "true",
				activate: (e) => Ke(t, t.itemProps("radio-item", n) ?? r, e)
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
		selects: M({ values: ({ props: e, api: t }) => [Be(t, e)] }),
		present: (e, { props: t, api: n }) => !!t.keepMounted || J(n, t).checked,
		state: (e, { props: t, api: n }) => J(n, t),
		attrs: (e, { props: t, api: n }) => {
			let { checked: r, disabled: i } = J(n, t);
			return {
				"aria-hidden": "true",
				...W(r),
				"data-disabled": i ? "" : void 0
			};
		},
		bind: (e, { api: t, props: n }) => J(t, n).checked ? pe(e) : void 0
	})
} };
function Be(e, t) {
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
function Ve(e) {
	let t = getComputedStyle(e);
	return (parseFloat(t.paddingTop) || 0) + (parseFloat(t.borderTopWidth) || 0);
}
var He = /* @__PURE__ */ new WeakSet();
function Ue(e, t, n, r, i = r ?? G()) {
	if (n.disabled || e.isPending(t)) return;
	r && He.add(r), e.clearError(t);
	let a = [n.onSelect?.(i)], o = i.defaultPrevented;
	!o && n.value !== void 0 && a.push(e.root().runAction(n.value, r));
	let s = !o && n.closeOnSelect !== !1, c = a.filter(u);
	c.length ? e.wait(t, Promise.all(c), () => s && e.action(void 0, r)) : s && e.action(void 0, r);
}
function We(e, t, n, r, i) {
	r.matches("a[href]") && !be(i, r) && r.ownerDocument.defaultView?.addEventListener("click", (r) => {
		r === i && i.defaultPrevented && !He.has(i) && Ue(e, t, n(), i, G());
	}, { once: !0 });
}
function Ge(e, t, n) {
	t.disabled || e.setCheckbox(t, n) && t.closeOnSelect && e.action(void 0, n);
}
function Ke(e, t, n) {
	if (t.disabled) return;
	let r = t.group;
	(e.radioValue(r) === t.value || e.setRadio(r, t.value, n)) && t.closeOnSelect && e.action(void 0, n);
}
// node_modules/@ui-sdk/core/dist/components/menu/menu.js
var Y = /* @__PURE__ */ N({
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
		modal: O,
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
		apple: x(),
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
		let t = Pe(e);
		return e.options().parent?.internal.children.add(t), t;
	},
	slots: Re,
	agent: { actions: ["setOpen"] }
}), X = /* @__PURE__ */ e(we(), 1), qe = X.createContext(null), Z = Te(), Je = H(Y, {
	trigger: "button",
	shortcut: "span",
	separator: "div"
});
_e(Y, "radio-group");
var Ye = X.createContext(void 0), Xe = X.createContext(null), Ze = X.createContext(null);
function Q() {
	return me(Y);
}
function Qe() {
	return z(Y, "radio-group")?.name;
}
function $e({ children: e, items: t, container: n, ...r }) {
	let i = X.useContext(qe), a = V(Y, {
		items: t,
		...r,
		menubar: i ? L(i, () => i.api) : void 0
	});
	g(r.controller, a);
	let o = E(e, $), [s, c] = T(!!t && !o), l = s || o;
	return /* @__PURE__ */ (0, Z.jsx)(U, {
		handle: a,
		children: /* @__PURE__ */ (0, Z.jsxs)(Ye.Provider, {
			value: n,
			children: [/* @__PURE__ */ (0, Z.jsx)(qe.Provider, {
				value: null,
				children: /* @__PURE__ */ (0, Z.jsx)(C, {
					value: c,
					children: e
				})
			}), /* @__PURE__ */ (0, Z.jsx)(C, {
				value: null,
				children: t && !l && /* @__PURE__ */ (0, Z.jsx)($, { children: /* @__PURE__ */ (0, Z.jsx)(ft, { items: t }) })
			})]
		})
	});
}
function et({ controller: e, ...t }) {
	let { disabled: n, focusableWhenDisabled: r, payload: i, shortcut: a, render: o, ...s } = t;
	return /* @__PURE__ */ (0, Z.jsx)(y, {
		primitive: Y,
		controller: e,
		fallback: () => he("button", {
			type: "button",
			disabled: n && !r,
			"aria-disabled": n && r || void 0,
			...s
		}, o, {
			open: !1,
			disabled: !!n
		}),
		children: /* @__PURE__ */ (0, Z.jsx)(Je.Trigger, { ...t })
	});
}
function $({ side: e, align: t, sideOffset: n, alignOffset: r, collisionPadding: i, arrowPadding: a, anchor: o, finalFocus: s, keepMounted: c, container: l, render: u, ...f }) {
	w();
	let p = Q(), ee = d(m(l, Ye)), g = {
		side: e,
		align: t,
		sideOffset: n,
		alignOffset: r,
		collisionPadding: i,
		arrowPadding: a,
		anchor: o,
		finalFocus: s,
		keepMounted: c
	}, _ = p.api.root() !== p.api, te = {
		...f,
		render: _ ? u : v(p, u)
	}, y = B(p, "content", g, te);
	return y && (_ ? y : h(y, ee));
}
function tt({ value: e, label: t, disabled: n, shortcut: r, closeOnSelect: i, destructive: o, onSelect: s, render: c, children: l, ...u }) {
	let d = Q(), f = {
		id: X.useId(),
		value: e,
		label: t,
		disabled: n,
		shortcut: r,
		closeOnSelect: i,
		destructive: o,
		onSelect: s
	}, p = (e) => /* @__PURE__ */ (0, Z.jsxs)(Z.Fragment, { children: [typeof l == "function" ? l(e) : l, r && /* @__PURE__ */ (0, Z.jsx)(nt, { children: a(r, d.state.apple) })] });
	return B(d, "item", f, {
		...u,
		children: p,
		render: c
	});
}
var nt = Je.Shortcut;
function rt({ value: e, label: t, disabled: n, checked: r, defaultChecked: i, onCheckedChange: a, closeOnSelect: o, render: s, ...c }) {
	let l = Q();
	l.instance.use(ze);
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
	return /* @__PURE__ */ (0, Z.jsx)(Ze.Provider, {
		value: d,
		children: B(l, "checkbox-item", u, {
			...c,
			render: s
		})
	});
}
function it({ name: e, value: t, defaultValue: n, onValueChange: r, render: i, ...a }) {
	let o = Q();
	o.instance.use(ze);
	let s = X.useId(), c = e ?? s;
	return B(o, "radio-group", {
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
function at({ value: e, label: t, disabled: n, closeOnSelect: r, render: i, ...a }) {
	let o = Q();
	o.instance.use(ze);
	let s = Qe(), c = {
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
	return /* @__PURE__ */ (0, Z.jsx)(Ze.Provider, {
		value: l,
		children: B(o, "radio-item", c, {
			...a,
			render: i
		})
	});
}
function ot(e) {
	let t = X.useId();
	return /* @__PURE__ */ (0, Z.jsx)(Xe.Provider, {
		value: t,
		children: B(Q(), "group", { id: t }, e)
	});
}
function st({ render: e, ...t }) {
	let n = Q(), r = Qe(), i = X.useContext(Xe), a = r ?? i;
	if (!a) throw Error("<MenuGroupLabel> must be used inside <MenuGroup> or <MenuRadioGroup>.");
	return B(n, "group-label", {
		id: a,
		group: a
	}, {
		...t,
		render: e
	}, "div");
}
var ct = Je.Separator;
function lt({ children: e, ...t }) {
	let n = Q(), r = V(Y, {
		...t,
		parent: n.api
	});
	return /* @__PURE__ */ (0, Z.jsx)(U, {
		handle: r,
		children: e
	});
}
function ut({ disabled: e, ...t }) {
	return B(Q(), "trigger", { disabled: e }, t);
}
var dt = $;
function ft({ items: e }) {
	return e.map((e, t) => {
		let n = typeof e == "string" ? {
			value: e,
			label: e
		} : e;
		switch (n.type) {
			case void 0:
			case "item": return /* @__PURE__ */ (0, Z.jsx)(tt, {
				value: n.value,
				disabled: n.disabled,
				shortcut: n.shortcut,
				closeOnSelect: n.closeOnSelect,
				destructive: n.destructive,
				children: n.label
			}, n.value);
			case "separator": return /* @__PURE__ */ (0, Z.jsx)(ct, {}, `separator-${t}`);
			case "group": return /* @__PURE__ */ (0, Z.jsxs)(ot, { children: [n.label && /* @__PURE__ */ (0, Z.jsx)(st, { children: n.label }), /* @__PURE__ */ (0, Z.jsx)(ft, { items: n.items })] }, `group-${t}`);
			case "checkbox": return /* @__PURE__ */ (0, Z.jsx)(rt, {
				value: n.value,
				disabled: n.disabled,
				checked: n.checked,
				defaultChecked: n.defaultChecked,
				closeOnSelect: n.closeOnSelect,
				children: n.label
			}, n.value);
			case "radio-group": return /* @__PURE__ */ (0, Z.jsxs)(it, {
				name: n.name,
				value: n.value,
				defaultValue: n.defaultValue,
				children: [n.label && /* @__PURE__ */ (0, Z.jsx)(st, { children: n.label }), n.items.map((e) => /* @__PURE__ */ (0, Z.jsx)(at, {
					value: e.value,
					disabled: e.disabled,
					children: e.label
				}, e.value))]
			}, n.name);
			case "submenu": return /* @__PURE__ */ (0, Z.jsxs)(lt, { children: [/* @__PURE__ */ (0, Z.jsx)(ut, {
				disabled: n.disabled,
				children: n.label
			}), /* @__PURE__ */ (0, Z.jsx)(dt, { children: /* @__PURE__ */ (0, Z.jsx)(ft, { items: n.items }) })] }, `submenu-${t}`);
		}
	});
}
// src/components/liquid-glass/glass-dropdown-menu.tsx
var pt = (0, X.createContext)(void 0);
function mt({ children: e, over: t, from: n = "top", tempo: r, ...i }) {
	let a = A({
		opening: t ? "morph" : "stretch",
		from: n,
		tempo: r
	});
	return /* @__PURE__ */ (0, Z.jsx)($e, {
		...i,
		children: /* @__PURE__ */ (0, Z.jsx)(pt.Provider, {
			value: t,
			children: /* @__PURE__ */ (0, Z.jsx)(D.Provider, {
				value: a,
				children: e
			})
		})
	});
}
function ht({ children: e, asChild: t = !1, className: n = "", ...r }) {
	let i = (0, X.useContext)(D), a = (0, X.useContext)(pt);
	return t || !i ? /* @__PURE__ */ (0, Z.jsx)(et, {
		render: X.Children.only(e),
		...r
	}) : /* @__PURE__ */ (0, Z.jsxs)(et, {
		"data-glass-host": "",
		className: `inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/10 bg-white/60 px-5 text-sm font-semibold whitespace-nowrap text-neutral-900 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 [&_svg]:size-4 [&_svg]:shrink-0 ${n}`,
		...r,
		children: [/* @__PURE__ */ (0, Z.jsx)(j, { popup: i }), /* @__PURE__ */ (0, Z.jsx)("span", {
			className: "inline-flex items-center gap-[inherit]",
			children: a ? le(e) : e
		})]
	});
}
function gt({ children: e, className: t = "", sideOffset: n, align: r = "center", ...i }) {
	let a = (0, X.useContext)(D), o = (0, X.useContext)(pt), s = o === "center";
	return /* @__PURE__ */ (0, Z.jsxs)($, {
		"data-glass-popup": "",
		"data-glass-skip": "",
		sideOffset: n ?? (o ? 0 : 12),
		align: r,
		className: `group/glass min-w-44 rounded-3xl p-1.5 text-[15px] text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 ${o && n === void 0 ? s ? se : ie : ""} ${t}`,
		...i,
		...s ? { side: "bottom" } : null,
		children: [a && /* @__PURE__ */ (0, Z.jsx)(k, { popup: a }), /* @__PURE__ */ (0, Z.jsx)("div", {
			"data-glass-list": "",
			className: "flex flex-col",
			children: X.Children.toArray(e).map((e, t) => (0, X.isValidElement)(e) ? (0, X.cloneElement)(e, { style: {
				"--glass-i": t,
				...e.props.style
			} }) : e)
		})]
	});
}
function _t({ className: e = "", ...t }) {
	return /* @__PURE__ */ (0, Z.jsx)(tt, {
		className: `relative flex h-10 cursor-pointer items-center gap-2.5 rounded-2xl px-3.5 font-medium whitespace-nowrap outline-none select-none data-[disabled]:cursor-not-allowed data-[highlighted]:bg-current/10 data-[destructive]:text-red-600 group-data-[glass-tone=dark]/glass:data-[destructive]:text-red-400 [&_svg]:size-4 [&_svg]:shrink-0 ${e}`,
		...t
	});
}
export { mt as GlassDropdownMenu, mt as default, gt as GlassDropdownMenuContent, _t as GlassDropdownMenuItem, ht as GlassDropdownMenuTrigger };
