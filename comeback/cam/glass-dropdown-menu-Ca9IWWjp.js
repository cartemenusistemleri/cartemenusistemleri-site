import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { B as t, C as n, F as r, I as i, L as a, N as o, P as s, T as c, U as l, W as u, a as d, d as f, f as p, i as m, l as ee, n as h, o as g, p as _, r as v, s as te, t as y, u as ne, v as b, z as x } from "./popup-S29s1Wk-.js";
import { a as S, d as re, i as C, l as ie, n as w, o as T, p as ae, s as oe, t as se, u as ce } from "./children-6bS6TZsL.js";
import { C as E, L as le, P as D, U as ue, a as O, c as de, d as k, f as A, g as j, l as M, m as fe, n as N, o as P, t as F } from "./use-primitive-pI7agA-m.js";
import { r as pe } from "./env-DFdBg4kd.js";
import { a as I, i as L, p as me, s as R, t as z } from "./presence-j-JhlKVp.js";
import { n as he, r as B } from "./events-BMltcvYJ.js";
import { n as V } from "./shortcuts-DeBMRzwB.js";
import { a as ge, f as H, i as _e, l as U, n as W, o as G, r as K, s as ve, t as ye } from "./glass-popup-IQCPoZWr.js";
import { n as be, o as xe, t as Se } from "./button-C6MOcIJa.js";
import { n as Ce, t as we } from "./jsx-runtime-CeLZwjoV.js";
// node_modules/@ui-sdk/core/dist/foundation/shortcuts/shortcut-slot.js
function Te(e) {
	queueMicrotask(() => e.get().apple !== t() && e.set({ apple: t() }));
}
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
	let r, i = [], a = (t) => {
		let r = `shortcut:${t}`;
		if (e.get().pending.includes(r)) return;
		e.get().error?.key === r && e.set({ error: null });
		let i = n(t);
		u(i) && Ae(e, r, i, () => {});
	}, o = () => {
		let { shortcutItems: n } = e.get();
		n !== r && (r = n, i.forEach((e) => e()), i = [], n && ke(n, (e, n) => i.push(V.register(n, () => a(e), { layer: t }))));
	};
	o();
	let s = e.subscribe(o);
	return () => {
		s(), i.forEach((e) => e());
	};
}
function Me(e) {
	let { id: t, store: a, options: s, element: c, props: u } = e;
	ee(e, ["highlighted"], (e) => e ? void 0 : { highlighted: null });
	let d = s().parent, p = ue(), m = /* @__PURE__ */ new WeakMap(), h = /* @__PURE__ */ new Set(), g = n(), _ = Ee(), v = "none";
	l({
		...e,
		options: () => M().options()
	}, () => a.get().pending.length > 0);
	let y, b = 0, x = NaN, S = NaN, re = d ? void 0 : s().menubar, C = () => re?.();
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
	let T = () => w().el, se = (t) => te(e, "trigger").some(({ el: e, props: n }) => e.contains(t) && !q(a.get(), n)), E = ae(e, {
		preset: oe,
		behavior: { blur: d ? "never" : "always" },
		rules: () => ({
			trigger: T,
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
				if ([...h].some((t) => t.treeContains(e)) || C()?.internal.onTrigger(e) || t && se(e)) return !0;
				let { el: n, context: r } = w();
				return n?.contains(e) ? !r || t?.button === 2 : !1;
			},
			modal: () => ({
				...ne(M().modalSetting()),
				...d && { inertAndLock: !1 }
			}),
			persistent: () => {
				let e = C()?.internal.element();
				return e && M().modalSetting() === !0 ? [e] : [];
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
				j({
					reason: "escape-key",
					event: e,
					focus: !1
				}), B();
			} : void 0,
			open(e, n) {
				let { event: r } = e;
				(d ? [...d.internal.children] : []).every((e) => e === U || I(e, "submenu-switch")) && C()?.internal.opening(t, r) !== !1 && (v = e.focus ?? "first", K = e.reason === "trigger-hover", n(e.by ?? f(r)));
			},
			reopen(e) {
				v = e.focus ?? "first", we()?.focus({ preventScroll: !0 });
			},
			close({ reason: e, event: t }, n) {
				let r = F();
				if (r && !le(R(e, t), () => I(r, "parent-close"))) return;
				let a = O.element(), s = a && o(a.ownerDocument), c = e === "parent-close" && !!s && i(a, s);
				n() && c && B();
			}
		})
	}), O = E.internal.popup, de = E.internal.presentation, k = E.internal.control, { show: A, hide: j } = k;
	function M() {
		return d ? d.root() : U;
	}
	function fe(e) {
		let t = e === null ? void 0 : p.get(e);
		return t?.el.isConnected ? t : void 0;
	}
	let N = (e) => m.get(e);
	function P(e, { focus: t = !0, scroll: n = !1 } = {}) {
		let r = fe(e), i = F();
		(!i || r?.el === i.triggerElement() || e === null || I(i, "submenu-switch")) && (a.set({ highlighted: e }), t && (r ? (r.el.focus({ preventScroll: !0 }), n && r.el.scrollIntoView({ block: "nearest" })) : O.element()?.focus({ preventScroll: !0 })));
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
	function L() {
		T()?.focus({ preventScroll: !0 });
	}
	let z;
	a.subscribe(() => {
		let e = fe(a.get().highlighted)?.el;
		e !== z && (z?.removeAttribute("data-highlighted"), e?.setAttribute("data-highlighted", ""), z = e);
	});
	function B() {
		let e = c("trigger"), t = e && d?.internal.entryOf(e)?.key;
		t !== void 0 && d && d.internal.highlight(t);
	}
	function V(e) {
		return e.checked ?? a.get().values[e.value] ?? e.defaultChecked ?? !1;
	}
	function ge(e) {
		let t = u("radio-group", e);
		return t?.value === void 0 ? a.get().values[`radio:${e}`] ?? t?.defaultValue ?? null : t.value;
	}
	function H(e, t, n = "item-press") {
		let r = !V(e), i = D({
			reason: n,
			event: t
		}, R(n, t));
		if (e.onCheckedChange?.(r, i), i.canceled) return !1;
		let o = D({
			reason: n,
			event: t,
			value: e.value
		}, R(n, t));
		return M().options().onCheckedChange?.(r, o), !o.canceled && (e.checked === void 0 && a.set({ values: {
			...a.get().values,
			[e.value]: r
		} }), !0);
	}
	function _e(e, t, n, r = "item-press") {
		let i = u("radio-group", e);
		if (ge(e) === t) return !1;
		let o = D({
			reason: r,
			event: n
		}, R(r, n));
		if (i?.onValueChange?.(t, o), o.canceled) return !1;
		let s = D({
			reason: r,
			event: n,
			group: e
		}, R(r, n));
		return M().options().onValueChange?.(t, s), !s.canceled && (i?.value === void 0 && a.set({ values: {
			...a.get().values,
			[`radio:${e}`]: t
		} }), !0);
	}
	let U = {
		...k.api,
		id: t,
		options: s,
		getPayload: () => a.get().payload,
		focus: () => L(),
		show: A,
		hide: j,
		parentMenu: () => d,
		popupElement: () => O.element(),
		itemProps: (e, t) => u(e, t),
		triggerElement: T,
		focusTriggerItem: B,
		checkboxValue: V,
		radioValue: ge,
		setCheckbox: H,
		setRadio: _e,
		root: M,
		treeContains: Ce,
		isMounted: () => a.get().mounted,
		modalSetting: () => ie(a.get().presentation, s().modal ?? C()?.internal.modal(), "pointer"),
		menubar: C,
		presentation: () => a.get().presentation,
		anchor: (e, t) => k.anchor() ?? (e ? ce(e, t, T) : T()),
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
			Ae(a, e, t, () => r === b && n());
		},
		isPending: (e) => a.get().pending.includes(e),
		clearError(e) {
			a.get().error?.key === e && a.set({ error: null });
		},
		focusTrigger: L,
		internal: {
			findEntry: Se,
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
				t ? a.set({ openChild: e }) : a.get().openChild === e && a.set({ openChild: null });
			},
			hoverItem(e, t) {
				if (t.pointerType === "touch") return;
				let n = x !== t.clientX || S !== t.clientY;
				x = t.clientX, S = t.clientY, (n || a.get().highlighted === null) && W(e, t);
			},
			cancelHoverOpen: () => clearTimeout(y),
			trackPointer(e) {
				e.pointerType !== "touch" && (x = e.clientX, S = e.clientY);
			},
			popup: O,
			presentation: de,
			layer: () => O.layer(),
			barArrow: ve,
			barKeydown: ye,
			runPendingFocus: we,
			onKeyDown: Te,
			pointerPress: be,
			takeOver: k.takeOver,
			contextOpen: xe,
			consumePressClick() {
				let e = G;
				return G = !1, e;
			}
		}
	};
	function W(e, t) {
		let n = N(e);
		if (!n) return;
		let r = F();
		r && r.triggerElement() !== e && (_.contains({
			x: t.clientX,
			y: t.clientY
		}, () => W(e, t)) || (_.stop(), !I(r, "submenu-switch", t))) || ((a.get().highlighted !== n.key || document.activeElement !== e) && P(n.key), clearTimeout(y), n.openSubmenu && !n.disabled() && a.get().presentation !== "sheet" && (y = setTimeout(() => !n.disabled() && n.openSubmenu("none", "trigger-hover", t), s().delay ?? 100)));
	}
	let G = !1, K = !1;
	function ve(e, n) {
		let r = C()?.internal.menuArrow(t, e, n);
		return r === "close" && j({
			reason: "escape-key",
			event: n
		}), !!r;
	}
	function ye(e, n, r, i) {
		let o = C().internal.triggerKeydown(e, t, n, q(a.get(), i));
		o && A({
			focus: o,
			event: e,
			trigger: r,
			payload: i.payload
		});
	}
	function be(e, t, n, o) {
		G = !0;
		let { open: s, trigger: c } = a.get(), l = !s || c !== null && c !== n;
		s ? l ? k.takeOver({
			trigger: n,
			payload: o,
			reason: "trigger-press",
			event: t
		}) : K || j({
			reason: "trigger-press",
			event: t
		}) : A({
			focus: "popup",
			event: t,
			trigger: n,
			payload: o
		}), K = !1;
		let u = {
			x: t.clientX,
			y: t.clientY,
			time: performance.now()
		}, d = he(window, "pointerup", (t) => {
			d();
			let n = t.composedPath()[0];
			if (i(e, n) || (G = !1), !l) return;
			let a = performance.now() - u.time >= 200, o = Math.hypot(t.clientX - u.x, t.clientY - u.y) > 4;
			if (!a || !o && i(e, n)) return;
			let s = r(n, Oe), c = s && Se(s);
			c && !c.entry.disabled() && !c.entry.openSubmenu ? c.entry.activate(t) : s || i(e, n) || M().treeContains(n) || j({
				reason: "trigger-release",
				event: t,
				focus: !1
			});
		});
	}
	function xe(e, { event: t, by: n, key: r, payload: i }) {
		a.get().open ? (k.takeOver({
			trigger: r,
			payload: i,
			anchor: e,
			reason: "trigger-press",
			event: t
		}), n === "keyboard" && A({
			focus: "first",
			event: t
		})) : A({
			focus: n === "keyboard" ? "first" : "popup",
			event: t,
			by: n,
			anchor: e,
			trigger: r,
			payload: i
		});
	}
	function Se(e) {
		let t = N(e);
		if (t) return { entry: t };
		for (let t of h) {
			let n = t.internal.findEntry(e);
			if (n) return n;
		}
	}
	function Ce(e) {
		let t = O.element() ?? c("content");
		return t && i(t, e) ? !0 : [...h].some((t) => t.treeContains(e));
	}
	function we() {
		let e = v;
		v = "none";
		let t = p.list();
		if (e === "first" && t.length) P(t[0].key, { scroll: !0 });
		else if (e === "last" && t.length) P(t.at(-1).key, { scroll: !0 });
		else if (e === "popup") return O.element();
	}
	function Te(e) {
		if (e.target.closest("[role=\"menu\"]") !== O.element()) return;
		let t = p.list(), n = N(document.activeElement)?.key ?? a.get().highlighted, r = t.findIndex((e) => e.key === n), i = t[r], o = s().loop ?? !0, c = (n) => {
			if (e.preventDefault(), !t.length) return;
			let r = o ? (n + t.length) % t.length : Math.max(0, Math.min(t.length - 1, n));
			P(t[r].key, { scroll: !0 });
		}, l = pe(O.element());
		switch (l && e.key === "ArrowRight" ? "ArrowLeft" : l && e.key === "ArrowLeft" ? "ArrowRight" : e.key) {
			case "ArrowDown": return c(r === -1 ? 0 : r + 1);
			case "ArrowUp": return c(r === -1 ? t.length - 1 : r - 1);
			case "Home":
			case "PageUp": return c(0);
			case "End":
			case "PageDown": return c(t.length - 1);
			case "ArrowRight":
				i?.openSubmenu && !i.disabled() ? (e.preventDefault(), i.openSubmenu("first", "trigger-press", e)) : M().internal.barArrow(1, e) && e.preventDefault();
				return;
			case "ArrowLeft":
				d ? (e.preventDefault(), j({
					reason: "escape-key",
					event: e,
					focus: !1
				}), B()) : ve(-1, e) && e.preventDefault();
				return;
			case "Escape":
				e.preventDefault(), d ? (j({
					reason: "escape-key",
					event: e,
					focus: !1
				}), B()) : j({
					reason: "escape-key",
					event: e
				});
				return;
			case "Tab": return O.keydown(e);
			case "Enter":
			case " ":
				if (e.key === " " && g.active()) {
					let n = g(" ", t.map((e) => e.label()), r);
					if (n !== -1) {
						e.preventDefault(), P(t[n].key, { scroll: !0 });
						return;
					}
					g.reset();
				}
				if (!i || i.disabled() || i.openSubmenu || i.el.matches("a[href]")) {
					if (e.preventDefault(), !i || i.disabled()) return;
					let t = i.el;
					i.openSubmenu ? i.openSubmenu("first", "trigger-press", e) : le(me(e), () => t.click());
					return;
				}
				i.activate(e), e.preventDefault();
				return;
		}
		if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
			let n = g(e.key, t.map((e) => e.label()), r);
			n !== -1 && (e.preventDefault(), P(t[n].key, { scroll: !0 }));
		}
	}
	return U;
}
var Ne = Me, q = (e, t) => !!t.disabled || e.barDisabled, Pe = (e, t, n) => e.groupLabels.includes(n) ? `${t}-label-${I(n)}` : void 0, Fe = (e, t) => t || (e.trigger === null ? e.triggers.length > 0 : e.triggers.includes(e.trigger)), Ie = (e, t) => e.triggerElements[t] ?? "button", Le = (e) => ({
	trigger: e({
		props: {
			id: "id",
			disabled: "boolean",
			focusableWhenDisabled: "boolean",
			payload: "value",
			shortcut: "string"
		},
		selects: H({
			values: [],
			triggerElements: ({ key: e }) => [e]
		}),
		role: (e, { api: t, key: n }) => t.root() !== t || t.menubar() ? "menuitem" : Ie(e, n) === "other" ? "button" : void 0,
		roles: ["menuitem", "button"],
		focus: "roving",
		state: (e, { api: t, key: n, props: r }) => ({
			open: e.open && (t.root() !== t || e.trigger === null || e.trigger === n),
			disabled: q(e, r)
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
				let a = q(e, i), o = e.barStop ?? r.menubar().internal.isStop(t, !a);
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
				...be(Ie(e, n), {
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
				t.root() === t && e.button === 0 && e.pointerType !== "touch" && (q(a.get(), i) || t.internal.pointerPress(n, e, r, i.payload));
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
			if (q(i.get(), n) || e.internal.consumePressClick()) return;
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
			Te(n);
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
			})), !a && n.get().trigger === null && n.set({ trigger: r }), a || o.push(U(n, "triggers", r));
			let s = t.menubar(), l = Se(e);
			if (!a && !s && Ie(n.get(), r) !== l && n.set({ triggerElements: {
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
					disabled: () => q(n.get(), a()),
					open: (e) => t.show({
						...e,
						trigger: r,
						payload: a().payload
					}),
					close: (e) => t.hide(e)
				}), s.internal.subscribe(c)), c();
			}
			return a || o.push(V.register(() => t.itemProps("trigger", r)?.shortcut, (e) => {
				let i = t.itemProps("trigger", r) ?? {};
				q(n.get(), i) || (t.isOpen() ? t.hide({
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
		selects: H({ values: [] }),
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
					return re(r, {
						side: r.side ?? (a || n.menubar()?.internal.orientation() === "vertical" ? pe(t) ? "left" : "right" : "bottom"),
						align: "start",
						sideOffset: a ? 0 : 4,
						alignOffset: -s
					});
				},
				rendered: (e) => E(t, e),
				initialFocus: n.internal.runPendingFocus,
				drillIn: a && (() => [a.popupElement(), n.triggerElement()])
			});
		}
	}),
	viewport: e({
		selects: H({ values: [] }),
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
		selects: H({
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
			id: `${t}-item-${I(n)}`,
			tabindex: "-1",
			"aria-disabled": r.disabled || e.pending.includes(n) ? "true" : void 0,
			"aria-busy": e.pending.includes(n) ? "true" : void 0,
			"data-disabled": r.disabled ? "" : void 0,
			"data-pending": e.pending.includes(n) ? "" : void 0,
			"data-destructive": r.destructive ? "" : void 0,
			"aria-keyshortcuts": r.shortcut ? s(r.shortcut, e.apple) : void 0
		}),
		on: { pointermove: (e, { api: t, el: n }) => t.internal.hoverItem(n, e) },
		press: ({ api: e, key: t, props: n }, r) => He(e, t, n, r),
		bind(e, { api: t, key: n, props: r, id: i }) {
			let a = () => t.itemProps("item", n) ?? r, o = [he(e, "click", (r) => Ue(t, n, a, e, r)), t.internal.register(e, {
				key: n,
				kind: "item",
				label: () => a().label ?? c(e),
				disabled: () => e.getAttribute("aria-disabled") === "true",
				activate: (e) => He(t, n, a(), e)
			})];
			return () => o.forEach((e) => e());
		}
	}),
	group: e({
		props: { id: "id" },
		selects: H({ values: [] }),
		role: "group",
		attrs: (e, { id: t, key: n }) => ({ "aria-labelledby": Pe(e, t, n) })
	}),
	"group-label": e({
		props: { group: "string" },
		selects: H({ values: [] }),
		attrs: (e, { id: t, props: n }) => ({ id: `${t}-label-${I(n.group ?? "")}` }),
		bind: (e, { store: t, props: n }) => U(t, "groupLabels", n.group)
	}),
	separator: e({
		selects: H({ values: [] }),
		role: "separator",
		attrs: () => ({ "aria-orientation": "horizontal" })
	}),
	shortcut: e({
		selects: H({ values: [] }),
		attrs: () => ({
			"aria-hidden": "true",
			translate: "no"
		})
	})
}), J = (e) => e, Re = { slots: {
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
		selects: H({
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
				id: `${t}-item-${I(n)}`,
				tabindex: "-1",
				"aria-checked": String(a),
				"aria-disabled": r.disabled ? "true" : void 0,
				"data-disabled": r.disabled ? "" : void 0,
				...L(a)
			};
		},
		on: { pointermove: (e, { api: t, el: n }) => t.internal.hoverItem(n, e) },
		press: ({ api: e, props: t }, n) => We(e, t, n),
		bind(e, { api: t, key: n, props: r }) {
			return t.internal.register(e, {
				key: n,
				kind: "checkbox",
				label: () => (t.itemProps("checkbox-item", n) ?? r).label ?? c(e),
				disabled: () => e.getAttribute("aria-disabled") === "true",
				activate: (e) => We(t, t.itemProps("checkbox-item", n) ?? r, e)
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
		selects: H({ values: ({ props: e }) => [`radio:${e.name}`] }),
		role: "group",
		state: (e, { props: t, api: n }) => ({ value: n.radioValue(t.name) }),
		attrs: (e, { id: t, props: n }) => ({ "aria-labelledby": Pe(e, t, n.name) })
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
		selects: H({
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
				id: `${t}-item-${I(r.group ?? "")}-${I(n)}`,
				tabindex: "-1",
				"aria-checked": String(a),
				"aria-disabled": r.disabled ? "true" : void 0,
				"data-disabled": r.disabled ? "" : void 0,
				...L(a)
			};
		},
		on: { pointermove: (e, { api: t, el: n }) => t.internal.hoverItem(n, e) },
		press: ({ api: e, props: t }, n) => Ge(e, t, n),
		bind(e, { api: t, key: n, props: r }) {
			return t.internal.register(e, {
				key: `${r.group}:${n}`,
				kind: "radio",
				label: () => (t.itemProps("radio-item", n) ?? r).label ?? c(e),
				disabled: () => e.getAttribute("aria-disabled") === "true",
				activate: (e) => Ge(t, t.itemProps("radio-item", n) ?? r, e)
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
		selects: H({ values: ({ props: e, api: t }) => [ze(t, e)] }),
		present: (e, { props: t, api: n }) => !!t.keepMounted || Y(n, t).checked,
		state: (e, { props: t, api: n }) => Y(n, t),
		attrs: (e, { props: t, api: n }) => {
			let { checked: r, disabled: i } = Y(n, t);
			return {
				"aria-hidden": "true",
				...L(r),
				"data-disabled": i ? "" : void 0
			};
		},
		bind: (e, { api: t, props: n }) => Y(t, n).checked ? z(e) : void 0
	})
} };
function ze(e, t) {
	if (t.item === "checkbox-item") return t.itemKey;
	let n = e.itemProps(t.item, t.itemKey);
	return `radio:${t.group ?? n?.group}`;
}
function Y(e, t) {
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
function He(e, t, n, r, i = r ?? B()) {
	if (n.disabled || e.isPending(t)) return;
	r && Ve.add(r), e.clearError(t);
	let a = [n.onSelect?.(i)], o = i.defaultPrevented;
	!o && n.value !== void 0 && a.push(e.root().runAction(n.value, r));
	let s = !o && n.closeOnSelect !== !1, c = a.filter(u);
	c.length ? e.wait(t, Promise.all(c), () => s && e.action(void 0, r)) : s && e.action(void 0, r);
}
function Ue(e, t, n, r, i) {
	r.matches("a[href]") && !xe(i, r) && r.ownerDocument.defaultView?.addEventListener("click", (r) => {
		r === i && i.defaultPrevented && !Ve.has(i) && He(e, t, n(), i, B());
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
var X = /* @__PURE__ */ j({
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
		modal: T,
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
		let t = Ne(e);
		return e.options().parent?.internal.children.add(t), t;
	},
	slots: Le,
	agent: { actions: ["setOpen"] }
}), Z = /* @__PURE__ */ e(Ce(), 1), Ke = Z.createContext(null), Q = we(), qe = N(X, {
	trigger: "button",
	shortcut: "span",
	separator: "div"
});
P(X, "radio-group");
var Je = Z.createContext(void 0), Ye = Z.createContext(null), Xe = Z.createContext(null);
function $() {
	return M(X);
}
function Ze() {
	return de(X, "radio-group")?.name;
}
function Qe({ children: e, items: t, container: n, ...r }) {
	let i = Z.useContext(Ke), a = A(X, {
		items: t,
		...r,
		menubar: i ? O(i, () => i.api) : void 0
	});
	g(r.controller, a);
	let o = w(e, et), [s, c] = S(!!t && !o), l = s || o;
	return /* @__PURE__ */ (0, Q.jsx)(F, {
		handle: a,
		children: /* @__PURE__ */ (0, Q.jsxs)(Je.Provider, {
			value: n,
			children: [/* @__PURE__ */ (0, Q.jsx)(Ke.Provider, {
				value: null,
				children: /* @__PURE__ */ (0, Q.jsx)(se, {
					value: c,
					children: e
				})
			}), /* @__PURE__ */ (0, Q.jsx)(se, {
				value: null,
				children: t && !l && /* @__PURE__ */ (0, Q.jsx)(et, { children: /* @__PURE__ */ (0, Q.jsx)(ft, { items: t }) })
			})]
		})
	});
}
function $e({ controller: e, ...t }) {
	let { disabled: n, focusableWhenDisabled: r, payload: i, shortcut: a, render: o, ...s } = t;
	return /* @__PURE__ */ (0, Q.jsx)(y, {
		primitive: X,
		controller: e,
		fallback: () => fe("button", {
			type: "button",
			disabled: n && !r,
			"aria-disabled": n && r || void 0,
			...s
		}, o, {
			open: !1,
			disabled: !!n
		}),
		children: /* @__PURE__ */ (0, Q.jsx)(qe.Trigger, { ...t })
	});
}
function et({ side: e, align: t, sideOffset: n, alignOffset: r, collisionPadding: i, arrowPadding: a, anchor: o, finalFocus: s, keepMounted: c, container: l, render: u, ...f }) {
	C();
	let p = $(), ee = d(m(l, Je)), g = {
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
	}, y = k(p, "content", g, te);
	return y && (_ ? y : h(y, ee));
}
function tt({ value: e, label: t, disabled: n, shortcut: r, closeOnSelect: i, destructive: o, onSelect: s, render: c, children: l, ...u }) {
	let d = $(), f = {
		id: Z.useId(),
		value: e,
		label: t,
		disabled: n,
		shortcut: r,
		closeOnSelect: i,
		destructive: o,
		onSelect: s
	}, p = (e) => /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [typeof l == "function" ? l(e) : l, r && /* @__PURE__ */ (0, Q.jsx)(nt, { children: a(r, d.state.apple) })] });
	return k(d, "item", f, {
		...u,
		children: p,
		render: c
	});
}
var nt = qe.Shortcut;
function rt({ value: e, label: t, disabled: n, checked: r, defaultChecked: i, onCheckedChange: a, closeOnSelect: o, render: s, ...c }) {
	let l = $();
	l.instance.use(Re);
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
	return /* @__PURE__ */ (0, Q.jsx)(Xe.Provider, {
		value: d,
		children: k(l, "checkbox-item", u, {
			...c,
			render: s
		})
	});
}
function it({ name: e, value: t, defaultValue: n, onValueChange: r, render: i, ...a }) {
	let o = $();
	o.instance.use(Re);
	let s = Z.useId(), c = e ?? s;
	return k(o, "radio-group", {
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
	let o = $();
	o.instance.use(Re);
	let s = Ze(), c = {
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
	return /* @__PURE__ */ (0, Q.jsx)(Xe.Provider, {
		value: l,
		children: k(o, "radio-item", c, {
			...a,
			render: i
		})
	});
}
function ot(e) {
	let t = Z.useId();
	return /* @__PURE__ */ (0, Q.jsx)(Ye.Provider, {
		value: t,
		children: k($(), "group", { id: t }, e)
	});
}
function st({ render: e, ...t }) {
	let n = $(), r = Ze(), i = Z.useContext(Ye), a = r ?? i;
	if (!a) throw Error("<MenuGroupLabel> must be used inside <MenuGroup> or <MenuRadioGroup>.");
	return k(n, "group-label", {
		id: a,
		group: a
	}, {
		...t,
		render: e
	}, "div");
}
var ct = qe.Separator;
function lt({ children: e, ...t }) {
	let n = $(), r = A(X, {
		...t,
		parent: n.api
	});
	return /* @__PURE__ */ (0, Q.jsx)(F, {
		handle: r,
		children: e
	});
}
function ut({ disabled: e, ...t }) {
	return k($(), "trigger", { disabled: e }, t);
}
var dt = et;
function ft({ items: e }) {
	return e.map((e, t) => {
		let n = typeof e == "string" ? {
			value: e,
			label: e
		} : e;
		switch (n.type) {
			case void 0:
			case "item": return /* @__PURE__ */ (0, Q.jsx)(tt, {
				value: n.value,
				disabled: n.disabled,
				shortcut: n.shortcut,
				closeOnSelect: n.closeOnSelect,
				destructive: n.destructive,
				children: n.label
			}, n.value);
			case "separator": return /* @__PURE__ */ (0, Q.jsx)(ct, {}, `separator-${t}`);
			case "group": return /* @__PURE__ */ (0, Q.jsxs)(ot, { children: [n.label && /* @__PURE__ */ (0, Q.jsx)(st, { children: n.label }), /* @__PURE__ */ (0, Q.jsx)(ft, { items: n.items })] }, `group-${t}`);
			case "checkbox": return /* @__PURE__ */ (0, Q.jsx)(rt, {
				value: n.value,
				disabled: n.disabled,
				checked: n.checked,
				defaultChecked: n.defaultChecked,
				closeOnSelect: n.closeOnSelect,
				children: n.label
			}, n.value);
			case "radio-group": return /* @__PURE__ */ (0, Q.jsxs)(it, {
				name: n.name,
				value: n.value,
				defaultValue: n.defaultValue,
				children: [n.label && /* @__PURE__ */ (0, Q.jsx)(st, { children: n.label }), n.items.map((e) => /* @__PURE__ */ (0, Q.jsx)(at, {
					value: e.value,
					disabled: e.disabled,
					children: e.label
				}, e.value))]
			}, n.name);
			case "submenu": return /* @__PURE__ */ (0, Q.jsxs)(lt, { children: [/* @__PURE__ */ (0, Q.jsx)(ut, {
				disabled: n.disabled,
				children: n.label
			}), /* @__PURE__ */ (0, Q.jsx)(dt, { children: /* @__PURE__ */ (0, Q.jsx)(ft, { items: n.items }) })] }, `submenu-${t}`);
		}
	});
}
// src/components/liquid-glass/glass-dropdown-menu.tsx
var pt = (0, Z.createContext)(void 0);
function mt({ children: e, over: t, from: n = "top", tempo: r, ...i }) {
	let a = ve({
		opening: t ? "morph" : "stretch",
		from: n,
		tempo: r
	});
	return /* @__PURE__ */ (0, Q.jsx)(Qe, {
		...i,
		children: /* @__PURE__ */ (0, Q.jsx)(pt.Provider, {
			value: t,
			children: /* @__PURE__ */ (0, Q.jsx)(W.Provider, {
				value: a,
				children: e
			})
		})
	});
}
function ht({ children: e, asChild: t = !1, className: n = "", ...r }) {
	let i = (0, Z.useContext)(W), a = (0, Z.useContext)(pt);
	return t || !i ? /* @__PURE__ */ (0, Q.jsx)($e, {
		render: Z.Children.only(e),
		...r
	}) : /* @__PURE__ */ (0, Q.jsxs)($e, {
		"data-glass-host": "",
		className: `inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/10 bg-white/60 px-5 text-sm font-semibold whitespace-nowrap text-neutral-900 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 [&_svg]:size-4 [&_svg]:shrink-0 ${n}`,
		...r,
		children: [/* @__PURE__ */ (0, Q.jsx)(ye, { popup: i }), /* @__PURE__ */ (0, Q.jsx)("span", {
			className: "inline-flex items-center gap-[inherit]",
			children: a ? G(e) : e
		})]
	});
}
function gt({ children: e, className: t = "", sideOffset: n, align: r = "center", ...i }) {
	let a = (0, Z.useContext)(W), o = (0, Z.useContext)(pt), s = o === "center";
	return /* @__PURE__ */ (0, Q.jsxs)(et, {
		"data-glass-popup": "",
		"data-glass-skip": "",
		sideOffset: n ?? (o ? 0 : 12),
		align: r,
		className: `group/glass min-w-44 rounded-3xl p-1.5 text-[15px] text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 ${o && n === void 0 ? s ? _e : ge : ""} ${t}`,
		...i,
		...s ? { side: "bottom" } : null,
		children: [a && /* @__PURE__ */ (0, Q.jsx)(K, { popup: a }), /* @__PURE__ */ (0, Q.jsx)("div", {
			"data-glass-list": "",
			className: "flex flex-col",
			children: Z.Children.toArray(e).map((e, t) => (0, Z.isValidElement)(e) ? (0, Z.cloneElement)(e, { style: {
				"--glass-i": t,
				...e.props.style
			} }) : e)
		})]
	});
}
function _t({ className: e = "", ...t }) {
	return /* @__PURE__ */ (0, Q.jsx)(tt, {
		className: `relative flex h-10 cursor-pointer items-center gap-2.5 rounded-2xl px-3.5 font-medium whitespace-nowrap outline-none select-none data-[disabled]:cursor-not-allowed data-[highlighted]:bg-current/10 data-[destructive]:text-red-600 group-data-[glass-tone=dark]/glass:data-[destructive]:text-red-400 [&_svg]:size-4 [&_svg]:shrink-0 ${e}`,
		...t
	});
}
export { mt as GlassDropdownMenu, mt as default, gt as GlassDropdownMenuContent, _t as GlassDropdownMenuItem, ht as GlassDropdownMenuTrigger };
