import { n as e } from "./events-BMltcvYJ.js";
// node_modules/@ui-sdk/core/dist/foundation/drag-and-drop/pointer.js
function t(e, t, r) {
	n.add(t);
	let i = e.ownerDocument.defaultView ?? window, a = t.pointerId, l = 0, u = !1, d = {
		x: 0,
		y: 0,
		movementX: 0,
		movementY: 0,
		locked: !1,
		event: t
	}, f = t.clientX, p = t.clientY, m = !r.threshold && !r.onStart, h = !1, g = () => {
		try {
			e.setPointerCapture(a);
		} catch {}
	};
	r.threshold || g();
	let _ = () => e.ownerDocument.pointerLockElement === e, v = () => {
		l = 0, u && (u = !1, r.onMove(d), d.movementX = 0, d.movementY = 0);
	}, y = (n) => {
		if (n.pointerId !== a) return;
		if (n.pointerType === "mouse" && n.buttons === 0) return T(n, !1);
		if (!m) {
			let i = r.threshold ?? 0, a = Math.abs(n.clientX - t.clientX), o = Math.abs(n.clientY - t.clientY);
			if (i && a < i && o < i) return;
			if (m = !0, r.onStart?.(n) === !1) return w();
			i && g(), r.cancelOnEscape && e.ownerDocument.addEventListener("keydown", S, !0);
		}
		!h && o(n.clientX - t.clientX, n.clientY - t.clientY) && (h = !0, r.lock && t.pointerType === "mouse" && s(e));
		let c = _();
		d.movementX += c ? n.movementX : n.clientX - f, d.movementY += c ? n.movementY : n.clientY - p, d.x = f = n.clientX, d.y = p = n.clientY, d.locked = c, d.event = n, u = !0, l ||= i.requestAnimationFrame(v);
	}, b = (t) => {
		t.pointerId === a && (h && c(e.ownerDocument), T(t, !1));
	}, x = (e) => {
		e.pointerId === a && T(e, !0);
	}, S = (t) => {
		t.key === "Escape" && (t.preventDefault(), t.stopPropagation(), h && c(e.ownerDocument, !0, a), T(d.event, !0));
	}, C = [
		["pointermove", y],
		["pointerup", b],
		["pointercancel", x]
	];
	for (let [t, n] of C) e.ownerDocument.addEventListener(t, n);
	m && r.cancelOnEscape && e.ownerDocument.addEventListener("keydown", S, !0);
	function w() {
		l && i.cancelAnimationFrame(l), l = 0;
		for (let [t, n] of C) e.ownerDocument.removeEventListener(t, n);
		e.ownerDocument.removeEventListener("keydown", S, !0), e.hasPointerCapture?.(a) && e.releasePointerCapture(a), _() && e.ownerDocument.exitPointerLock();
	}
	function T(e, t) {
		v(), w(), r.onEnd(e, t);
	}
	return w;
}
var n = /* @__PURE__ */ new WeakSet(), r = (e) => n.has(e), i = (e) => !e.isPrimary && e.pointerType !== "mouse" && e.pointerType !== "";
function a(n) {
	let r;
	n?.(() => r?.cancel());
	let a = {
		accepts(e) {
			return e.button !== 0 || i(e) || e.defaultPrevented ? !1 : (r && r.down !== e && r.down.pointerType === e.pointerType && r.cancel(), !r);
		},
		start(e, n, i) {
			let a = () => {
				r === c && (r = void 0);
			}, o = i.onStart, s = t(e, n, {
				...i,
				onStart: o && ((e) => {
					let t = o(e);
					return t === !1 && a(), t;
				}),
				onEnd(e, t) {
					a(), i.onEnd(e, t);
				}
			}), c = {
				down: n,
				cancel() {
					a(), s(), i.onEnd(n, !0);
				}
			};
			r = c;
		},
		startOnMove(t, n, { pick: i, onTap: s, ...l }) {
			let u = t.ownerDocument, d = (e) => e.pointerId === n.pointerId, f = () => {
				p.forEach((e) => e()), r === m && (r = void 0);
			}, p = [
				e(u, "pointermove", (e) => {
					if (!d(e)) return;
					let r = i(e);
					r !== void 0 && (f(), r && a.start(t, e, {
						...l,
						onEnd(t, r) {
							let i = (e) => o(t.clientX - e.clientX, t.clientY - e.clientY);
							!r && i(n) && !i(e) && c(u), l.onEnd(t, r);
						}
					}));
				}),
				e(u, "pointerup", (e) => {
					d(e) && (f(), s?.(e));
				}),
				e(u, "pointercancel", (e) => d(e) && f())
			], m = {
				down: n,
				cancel: f
			};
			r = m;
		},
		cancel: () => r?.cancel()
	};
	return a;
}
function o(e, t) {
	return Math.abs(e) >= 3 || Math.abs(t) >= 3;
}
function s(e) {
	if (typeof e.requestPointerLock == "function") try {
		let t = e.requestPointerLock();
		t instanceof Promise && t.catch(() => {});
	} catch {}
}
function c(e, t = !1, n) {
	let r = e.defaultView ?? window, i = (e) => n === void 0 || !("pointerId" in e) || e.pointerId === n, a = (t) => {
		i(t) && (t.preventDefault(), t.stopPropagation(), e.removeEventListener("click", a, !0));
	}, o = () => {
		e.removeEventListener("click", a, !0), e.removeEventListener("pointerdown", s, !0), e.removeEventListener("pointerup", c, !0), e.removeEventListener("pointercancel", c, !0);
	}, s = (e) => i(e) && o(), c = (e) => i(e) && r.setTimeout(o);
	if (e.addEventListener("click", a, !0), e.addEventListener("pointerdown", s, !0), !t) return r.setTimeout(o);
	e.addEventListener("pointerup", c, !0), e.addEventListener("pointercancel", c, !0);
}
// node_modules/@ui-sdk/core/dist/foundation/platform/keyboard.js
var l = /* @__PURE__ */ new WeakMap();
function u(e, t, n) {
	let r = Math.max(0, t.layoutHeight - t.offsetTop - t.height);
	return Math.abs(t.height - t.layoutHeight) <= 1 && l.set(e, t.scale), n > 0 ? Math.round(Math.min(n, r)) : t.scale > (l.get(e) ?? 1) + .01 ? 0 : Math.round(r);
}
function d(e, t) {
	let n = e.ownerDocument.defaultView, r = n?.visualViewport;
	if (!n || !r) return () => {};
	let i = null, a = (r) => {
		let a = u(n, r, 0), o = i !== null && a !== i;
		i = a, o && t?.before(), e.style.setProperty("--keyboard-inset", `${a}px`), e.style.setProperty("--visual-viewport-height", `${Math.round(r.height)}px`), a > 0 ? e.setAttribute("data-keyboard", "") : e.removeAttribute("data-keyboard"), o && t?.after();
	}, o = g.get(n);
	a(o && o.layoutHeight - o.offsetTop - o.height <= 1 ? o : f(n, r));
	let s = h(n, r, a);
	return () => {
		s(), e.style.removeProperty("--keyboard-inset"), e.style.removeProperty("--visual-viewport-height"), e.removeAttribute("data-keyboard");
	};
}
function f(e, t) {
	return {
		width: t.width,
		layoutHeight: e.innerHeight,
		height: t.height,
		offsetTop: t.offsetTop,
		scale: t.scale
	};
}
var p = /* @__PURE__ */ new WeakMap();
function m(e, t) {
	let n = /* @__PURE__ */ new Set(), r = (r) => {
		let i = f(e, t);
		for (let e of n) e(i, r);
	};
	t.addEventListener("resize", r), t.addEventListener("scroll", r);
	let i = {
		followers: n,
		stop: () => {
			t.removeEventListener("resize", r), t.removeEventListener("scroll", r), p.delete(t);
		}
	};
	return p.set(t, i), i;
}
function h(e, t, n) {
	let { followers: r, stop: i } = p.get(t) ?? m(e, t);
	return r.add(n), () => {
		r.delete(n) && !r.size && i();
	};
}
var g = /* @__PURE__ */ new WeakMap();
export { c as i, a as n, r, d as t };
