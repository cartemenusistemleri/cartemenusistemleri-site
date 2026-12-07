import { r as e, t } from "./rolldown-runtime-DKYsOz5J.js";
import { n, t as r } from "./jsx-runtime-CeLZwjoV.js";
import { t as i } from "./react-dom-DiS7T4DR.js";
import { n as a, t as o } from "./dom-snapshot-l-MGEeLN.js";
import { a as s, i as c, n as l, r as u, t as d } from "./glass-layer-KeBB3ALq.js";
import { C as f, S as p, _ as m, h, p as g, v as _, x as v, y } from "./engine-BdFdZUdL.js";
import { d as b, s as x } from "./form-BLe_4HxQ.js";
import { C as S, D as C, E as w, F as ee, I as T, g as te, n as ne, s as E, v as re, z as ie } from "./popup-mHmygy36.js";
import { a as ae, i as D, n as O, r as oe, t as se } from "./button-C6MOcIJa.js";
import { O as ce, P as k, d as A, f as le, g as ue, m as j, n as M, s as N } from "./use-primitive-pI7agA-m.js";
import { a as de, c as fe, g as P, l as pe, n as me, s as F, t as I } from "./presence-j-JhlKVp.js";
import { r as he, t as ge } from "./announce-Zqa_XIYq.js";
import { l as _e, n as ve } from "./events-BMltcvYJ.js";
import { n as L, r as R, t as ye } from "./field-context-Du-HJoN6.js";
import { n as be, t as xe } from "./keyboard-CqDpW7ty.js";
import { r as Se } from "./env-DFdBg4kd.js";
import { i as Ce } from "./typeahead-CeS_XskI.js";
import { t as we } from "./shortcuts-g1HcIiIy.js";
import { n as Te, r as Ee, t as De } from "./glass-gather-CIV7AdSN.js";
import { _ as Oe, a as ke, c as Ae, d as je, g as Me, h as Ne, i as Pe, l as Fe, m as Ie, n as Le, o as Re, p as ze, r as Be, s as Ve, t as He, v as Ue } from "./shared-REK4lzhD.js";
// node_modules/scheduler/cjs/scheduler.production.js
var We = /* @__PURE__ */ t(((e) => {
	function t(e, t) {
		var n = e.length;
		for (e.push(t); 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, S || (S = !0, ne());
			else {
				var t = n(l);
				t !== null && ie(x, t.startTime - e);
			}
		}
	}
	var S = !1, C = -1, w = 5, ee = -1;
	function T() {
		return g ? !0 : !(e.unstable_now() - ee < w);
	}
	function te() {
		if (g = !1, S) {
			var t = e.unstable_now();
			ee = t;
			var i = !0;
			try {
				e: {
					m = !1, h && (h = !1, v(C), C = -1), p = !0;
					var a = f;
					try {
						t: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && T());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break t;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && ie(x, u.startTime - t), i = !1;
							}
						}
						break e;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? ne() : S = !1;
			}
		}
	}
	var ne;
	if (typeof y == "function") ne = function() {
		y(te);
	};
	else if (typeof MessageChannel < "u") {
		var E = new MessageChannel(), re = E.port2;
		E.port1.onmessage = te, ne = function() {
			re.postMessage(null);
		};
	} else ne = function() {
		_(te, 0);
	};
	function ie(t, n) {
		C = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : w = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 0x3fffffff;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, ie(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, ne()))), r;
	}, e.unstable_shouldYield = T, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), Ge = /* @__PURE__ */ t(((e, t) => {
	t.exports = We();
})), Ke = /* @__PURE__ */ t(((e) => {
	var t = Ge(), r = n(), a = i();
	function o(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function s(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function c(e) {
		for (var t = e, n = t; n && !n.alternate;) t = n, t.flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function l(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function u(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function d(e) {
		if (c(e) !== e) throw Error(o(188));
	}
	function f(e) {
		var t = e.alternate;
		if (!t) {
			if (t = c(e), t === null) throw Error(o(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var i = n.return;
			if (i === null) break;
			var a = i.alternate;
			if (a === null) {
				if (r = i.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (i.child === a.child) {
				for (a = i.child; a;) {
					if (a === n) return d(i), e;
					if (a === r) return d(i), t;
					a = a.sibling;
				}
				throw Error(o(188));
			}
			if (n.return !== r.return) n = i, r = a;
			else {
				for (var s = !1, l = i.child; l;) {
					if (l === n) {
						s = !0, n = i, r = a;
						break;
					}
					if (l === r) {
						s = !0, r = i, n = a;
						break;
					}
					l = l.sibling;
				}
				if (!s) {
					for (l = a.child; l;) {
						if (l === n) {
							s = !0, n = a, r = i;
							break;
						}
						if (l === r) {
							s = !0, r = a, n = i;
							break;
						}
						l = l.sibling;
					}
					if (!s) throw Error(o(189));
				}
			}
			if (n.alternate !== r) throw Error(o(190));
		}
		if (n.tag !== 3) throw Error(o(188));
		return n.stateNode.current === n ? e : t;
	}
	function p(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = p(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function m(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && m(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function h(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function g(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function _(e) {
		var t = [null, null], n = h(e);
		return n === null || v(t, e, n.child, { foundSelf: !1 }), t;
	}
	function v(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && v(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function y(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(o(559));
		}
	}
	var b = null, x = null;
	function S(e, t, n) {
		return e === n || e === t && (b = e, !0);
	}
	function C(e, t, n) {
		return e === n ? (x = e, !1) : e === t && (x !== null && (b = e), !0);
	}
	function w(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function ee(e, t, n) {
		for (var r = 0, i = e; i; i = n(i)) r++;
		i = 0;
		for (var a = t; a; a = n(a)) i++;
		for (; 0 < r - i;) e = n(e), r--;
		for (; 0 < i - r;) t = n(t), i--;
		for (; r--;) {
			if (e === t || t !== null && e === t.alternate) return e;
			e = n(e), t = n(t);
		}
		return null;
	}
	var T = Object.assign, te = Symbol.for("react.element"), ne = Symbol.for("react.transitional.element"), E = Symbol.for("react.portal"), re = Symbol.for("react.fragment"), ie = Symbol.for("react.strict_mode"), ae = Symbol.for("react.profiler"), D = Symbol.for("react.consumer"), O = Symbol.for("react.context"), oe = Symbol.for("react.forward_ref"), se = Symbol.for("react.suspense"), ce = Symbol.for("react.suspense_list"), k = Symbol.for("react.memo"), A = Symbol.for("react.lazy"), le = Symbol.for("react.activity"), ue = Symbol.for("react.legacy_hidden"), j = Symbol.for("react.memo_cache_sentinel"), M = Symbol.for("react.view_transition"), N = Symbol.for("react.recoverable"), de = Symbol.iterator;
	function fe(e) {
		return typeof e != "object" || !e ? null : (e = de && e[de] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var P = Symbol.for("react.client.reference");
	function pe(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === P ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case re: return "Fragment";
			case ae: return "Profiler";
			case ie: return "StrictMode";
			case se: return "Suspense";
			case ce: return "SuspenseList";
			case le: return "Activity";
			case M: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case E: return "Portal";
			case O: return e.displayName || "Context";
			case D: return (e._context.displayName || "Context") + ".Consumer";
			case oe:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case k: return t = e.displayName || null, t === null ? pe(e.type) || "Memo" : t;
			case A:
				t = e._payload, e = e._init;
				try {
					return pe(e(t));
				} catch {}
		}
		return null;
	}
	var me = Array.isArray, F = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, I = a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, he = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, ge = [], _e = -1;
	function ve(e) {
		return { current: e };
	}
	function L(e) {
		0 > _e || (e.current = ge[_e], ge[_e] = null, _e--);
	}
	function R(e, t) {
		_e++, ge[_e] = e.current, e.current = t;
	}
	var ye = ve(null), be = ve(null), xe = ve(null), Se = ve(null);
	function Ce(e, t) {
		switch (R(xe, t), R(be, e), R(ye, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? up(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = up(t), e = dp(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		L(ye), R(ye, e);
	}
	function we() {
		L(ye), L(be), L(xe);
	}
	function Te(e) {
		var t = e.memoizedState;
		t !== null && (sh._currentValue = t.memoizedState, R(Se, e)), t = ye.current;
		var n = dp(t, e.type);
		t !== n && (R(be, e), R(ye, n));
	}
	function Ee(e) {
		be.current === e && (L(ye), L(be)), Se.current === e && (L(Se), sh._currentValue = he);
	}
	var De, Oe;
	function ke(e) {
		if (De === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			De = t && t[1] || "", Oe = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + De + e + Oe;
	}
	var Ae = !1;
	function je(e, t) {
		if (!e || Ae) return "";
		Ae = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							n = !1;
							try {
								var i = Object.getOwnPropertyDescriptor(e.prototype, "props");
								Object.defineProperty(e.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								}), n = !0, new e();
							} finally {
								n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
							}
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			Ae = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? ke(n) : "";
	}
	function Me(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return ke(e.type);
			case 16: return ke("Lazy");
			case 13: return e.child !== t && t !== null ? ke("Suspense Fallback") : ke("Suspense");
			case 19: return ke("SuspenseList");
			case 0:
			case 15: return je(e.type, !1);
			case 11: return je(e.type.render, !1);
			case 1: return je(e.type, !0);
			case 31: return ke("Activity");
			case 30: return ke("ViewTransition");
			default: return "";
		}
	}
	function Ne(e) {
		try {
			var t = "", n = null;
			do
				t += Me(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var Pe = Object.prototype.hasOwnProperty, Fe = t.unstable_scheduleCallback, Ie = t.unstable_cancelCallback, Le = t.unstable_shouldYield, Re = t.unstable_requestPaint, ze = t.unstable_now, Be = t.unstable_getCurrentPriorityLevel, Ve = t.unstable_ImmediatePriority, He = t.unstable_UserBlockingPriority, Ue = t.unstable_NormalPriority, We = t.unstable_LowPriority, Ke = t.unstable_IdlePriority, qe = t.log, z = t.unstable_setDisableYieldValue, B = null, Je = null;
	function Ye(e) {
		if (typeof qe == "function" && z(e), Je && typeof Je.setStrictMode == "function") try {
			Je.setStrictMode(B, e);
		} catch {}
	}
	var Xe = Math.clz32 ? Math.clz32 : $e, Ze = Math.log, Qe = Math.LN2;
	function $e(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (Ze(e) / Qe | 0) | 0;
	}
	var et = 256, tt = 262144, nt = 4194304;
	function rt(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & -e;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 0x8000000: return 0x8000000;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 0x40000000: return 0;
			default: return e;
		}
	}
	function it(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = rt(n))) : i = rt(o) : i = rt(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = rt(n))) : i = rt(o)) : i = rt(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function at(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function ot(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - Xe(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function st(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return t + 5e3;
			default: return -1;
		}
	}
	function ct() {
		var e = nt;
		return nt <<= 1, !(nt & 62914560) && (nt = 4194304), e;
	}
	function lt(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function ut(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function dt(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - Xe(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && ft(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function ft(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - Xe(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function pt(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - Xe(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function mt(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : ht(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function ht(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
				e = 128;
				break;
			case 268435456:
				e = 0x8000000;
				break;
			default: e = 0;
		}
		return e;
	}
	function gt(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function _t() {
		var e = I.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : Ch(e.type)) : e;
	}
	function vt(e, t) {
		var n = I.p;
		try {
			return I.p = e, t();
		} finally {
			I.p = n;
		}
	}
	var yt = Math.random().toString(36).slice(2), bt = "__reactFiber$" + yt, xt = "__reactProps$" + yt, St = "__reactContainer$" + yt, Ct = "__reactEvents$" + yt, wt = "__reactListeners$" + yt, Tt = "__reactHandles$" + yt, Et = "__reactResources$" + yt, Dt = "__reactMarker$" + yt, Ot = "__reactLoad$" + yt;
	function kt(e) {
		delete e[bt], delete e[xt], delete e[wt], delete e[Tt];
	}
	function At(e) {
		var t;
		if (t = e[bt]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[St] || n[bt]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = fm(e); e !== null;) {
					if (n = e[bt]) return n;
					e = fm(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function jt(e) {
		if (e = e[bt] || e[St]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function Mt(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(o(33));
	}
	function Nt(e) {
		var t = e[Et];
		return t ||= e[Et] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function Pt(e) {
		e[Dt] = !0;
	}
	function Ft(e) {
		e[Ot] = void 0;
	}
	var It = /* @__PURE__ */ new Set(), Lt = {};
	function Rt(e, t) {
		zt(e, t), zt(e + "Capture", t);
	}
	function zt(e, t) {
		for (Lt[e] = t, e = 0; e < t.length; e++) It.add(t[e]);
	}
	var Bt = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Vt = {}, Ht = {};
	function Ut(e) {
		return Pe.call(Ht, e) ? !0 : Pe.call(Vt, e) ? !1 : Bt.test(e) ? Ht[e] = !0 : (Vt[e] = !0, !1);
	}
	var V = !1;
	function Wt() {
		var e = V;
		return V = !1, e;
	}
	function Gt(e, t, n) {
		if (Ut(t)) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, n);
			}
		}
	}
	function Kt(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, n);
		}
	}
	function qt(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, r);
		}
	}
	function Jt(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined":
			case "object": return e;
			default: return "";
		}
	}
	function Yt(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function Xt(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function Zt(e) {
		if (!e._valueTracker) {
			var t = Yt(e) ? "checked" : "value";
			e._valueTracker = Xt(e, t, "" + e[t]);
		}
	}
	function Qt(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = Yt(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	var $t = /[\n"\\]/g;
	function en(e) {
		return e.replace($t, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function tn(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Jt(t)) : e.value !== "" + Jt(t) && (e.value = "" + Jt(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : rn(e, Jt(n)) : o === "number" && e.value == t ? rn(e, Jt(e.value)) : rn(e, Jt(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + Jt(s) : e.removeAttribute("name");
	}
	function nn(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				Zt(e);
				return;
			}
			n = n == null ? "" : "" + Jt(n), t = t == null ? n : "" + Jt(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), Zt(e);
	}
	function rn(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function an(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + Jt(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function on(e, t, n) {
		t != null && (t = "" + Jt(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + Jt(n);
	}
	function sn(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(o(92));
				if (me(r)) {
					if (1 < r.length) throw Error(o(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = Jt(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), Zt(e);
	}
	function cn(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var ln = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function un(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || ln.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function dn(e, t, n) {
		if (t != null && typeof t != "object") throw Error(o(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", V = !0);
			for (var i in t) r = t[i], t.hasOwnProperty(i) && n[i] !== r && (un(e, i, r), V = !0);
		} else for (var a in t) t.hasOwnProperty(a) && un(e, a, t[a]);
	}
	function fn(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var pn = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["maskType", "mask-type"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), mn = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function hn(e) {
		return mn.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function gn() {}
	var _n = null;
	function vn(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var yn = null, bn = null;
	function xn(e) {
		var t = jt(e);
		if (t && (e = t.stateNode)) {
			var n = e[xt] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (tn(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + en("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var i = r[xt] || null;
								if (!i) throw Error(o(90));
								tn(r, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && Qt(r);
					}
					break;
				case "textarea":
					on(e, n.value, n.defaultValue);
					break;
				case "select": t = n.value, t != null && an(e, !!n.multiple, t, !1);
			}
		}
	}
	var Sn = !1;
	function Cn(e, t, n) {
		if (Sn) return e(t, n);
		Sn = !0;
		try {
			return e(t);
		} finally {
			if (Sn = !1, (yn !== null || bn !== null) && (zd(), yn && (t = yn, e = bn, bn = yn = null, xn(t), e))) for (t = 0; t < e.length; t++) xn(e[t]);
		}
	}
	function wn(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[xt] || null;
		if (r === null) return null;
		switch (n = r[t], t) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(o(231, t, typeof n));
		return n;
	}
	var Tn = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, En = !1;
	if (Tn) try {
		var Dn = {};
		Object.defineProperty(Dn, "passive", { get: function() {
			En = !0;
		} }), window.addEventListener("test", Dn, Dn), window.removeEventListener("test", Dn, Dn);
	} catch {
		En = !1;
	}
	var On = null, kn = null, An = null;
	function jn() {
		if (An) return An;
		var e, t = kn, n = t.length, r, i = "value" in On ? On.value : On.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return An = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function Mn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function Nn() {
		return !0;
	}
	function Pn() {
		return !1;
	}
	function Fn(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? Nn : Pn, this.isPropagationStopped = Pn, this;
		}
		return T(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Nn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Nn);
			},
			persist: function() {},
			isPersistent: Nn
		}), t;
	}
	var In = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, Ln = Fn(In), Rn = T({}, In, {
		view: 0,
		detail: 0
	}), zn = Fn(Rn), Bn, Vn, Hn, Un = T({}, Rn, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: er,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== Hn && (Hn && e.type === "mousemove" ? (Bn = e.screenX - Hn.screenX, Vn = e.screenY - Hn.screenY) : Vn = Bn = 0, Hn = e), Bn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : Vn;
		}
	}), Wn = Fn(Un), Gn = Fn(T({}, Un, { dataTransfer: 0 })), Kn = Fn(T({}, Rn, { relatedTarget: 0 })), qn = Fn(T({}, In, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Jn = Fn(T({}, In, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), Yn = Fn(T({}, In, { data: 0 })), Xn = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, Zn = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, Qn = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function $n(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = Qn[e]) ? !!t[e] : !1;
	}
	function er() {
		return $n;
	}
	var tr = Fn(T({}, Rn, {
		key: function(e) {
			if (e.key) {
				var t = Xn[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = Mn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Zn[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: er,
		charCode: function(e) {
			return e.type === "keypress" ? Mn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? Mn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), nr = Fn(T({}, Un, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), rr = Fn(T({}, In, { submitter: 0 })), ir = Fn(T({}, Rn, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: er
	})), ar = Fn(T({}, In, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), or = Fn(T({}, Un, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), sr = Fn(T({}, In, {
		newState: 0,
		oldState: 0,
		source: 0
	})), cr = [
		9,
		13,
		27,
		32
	], lr = Tn && "CompositionEvent" in window, ur = null;
	Tn && "documentMode" in document && (ur = document.documentMode);
	var dr = Tn && "TextEvent" in window && !ur, fr = Tn && (!lr || ur && 8 < ur && 11 >= ur), pr = " ", mr = !1;
	function hr(e, t) {
		switch (e) {
			case "keyup": return cr.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function gr(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var _r = !1;
	function vr(e, t) {
		switch (e) {
			case "compositionend": return gr(t);
			case "keypress": return t.which === 32 ? (mr = !0, pr) : null;
			case "textInput": return e = t.data, e === pr && mr ? null : e;
			default: return null;
		}
	}
	function yr(e, t) {
		if (_r) return e === "compositionend" || !lr && hr(e, t) ? (e = jn(), An = kn = On = null, _r = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return fr && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var br = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function xr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!br[e.type] : t === "textarea";
	}
	function Sr(e, t, n, r) {
		yn ? bn ? bn.push(r) : bn = [r] : yn = r, t = Jf(t, "onChange"), 0 < t.length && (n = new Ln("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var Cr = null, wr = null;
	function Tr(e) {
		Vf(e, 0);
	}
	function Er(e) {
		if (Qt(Mt(e))) return e;
	}
	function Dr(e, t) {
		if (e === "change") return t;
	}
	var Or = !1;
	if (Tn) {
		var kr;
		if (Tn) {
			var Ar = "oninput" in document;
			if (!Ar) {
				var jr = document.createElement("div");
				jr.setAttribute("oninput", "return;"), Ar = typeof jr.oninput == "function";
			}
			kr = Ar;
		} else kr = !1;
		Or = kr && (!document.documentMode || 9 < document.documentMode);
	}
	function Mr() {
		Cr && (Cr.detachEvent("onpropertychange", Nr), wr = Cr = null);
	}
	function Nr(e) {
		if (e.propertyName === "value" && Er(wr)) {
			var t = [];
			Sr(t, wr, e, vn(e)), Cn(Tr, t);
		}
	}
	function Pr(e, t, n) {
		e === "focusin" ? (Mr(), Cr = t, wr = n, Cr.attachEvent("onpropertychange", Nr)) : e === "focusout" && Mr();
	}
	function Fr(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return Er(wr);
	}
	function Ir(e, t) {
		if (e === "click") return Er(t);
	}
	function Lr(e, t) {
		if (e === "input" || e === "change") return Er(t);
	}
	function Rr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var zr = typeof Object.is == "function" ? Object.is : Rr;
	function Br(e, t) {
		if (zr(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!Pe.call(t, i) || !zr(e[i], t[i])) return !1;
		}
		return !0;
	}
	function Vr(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function Hr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function Ur(e, t) {
		var n = Hr(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			e: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break e;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = Hr(n);
		}
	}
	function Wr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Wr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function Gr(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Vr(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Vr(e.document);
		}
		return t;
	}
	function Kr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var qr = Tn && "documentMode" in document && 11 >= document.documentMode, Jr = null, Yr = null, Xr = null, Zr = !1;
	function Qr(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		Zr || Jr == null || Jr !== Vr(r) || (r = Jr, "selectionStart" in r && Kr(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), Xr && Br(Xr, r) || (Xr = r, r = Jf(Yr, "onSelect"), 0 < r.length && (t = new Ln("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = Jr)));
	}
	function $r(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var ei = {
		animationend: $r("Animation", "AnimationEnd"),
		animationiteration: $r("Animation", "AnimationIteration"),
		animationstart: $r("Animation", "AnimationStart"),
		transitionrun: $r("Transition", "TransitionRun"),
		transitionstart: $r("Transition", "TransitionStart"),
		transitioncancel: $r("Transition", "TransitionCancel"),
		transitionend: $r("Transition", "TransitionEnd")
	}, ti = {}, ni = {};
	Tn && (ni = document.createElement("div").style, "AnimationEvent" in window || (delete ei.animationend.animation, delete ei.animationiteration.animation, delete ei.animationstart.animation), "TransitionEvent" in window || delete ei.transitionend.transition);
	function ri(e) {
		if (ti[e]) return ti[e];
		if (!ei[e]) return e;
		var t = ei[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in ni) return ti[e] = t[n];
		return e;
	}
	var ii = ri("animationend"), ai = ri("animationiteration"), oi = ri("animationstart"), si = ri("transitionrun"), ci = ri("transitionstart"), li = ri("transitioncancel"), ui = ri("transitionend"), di = /* @__PURE__ */ new Map(), fi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	fi.push("scrollEnd");
	function pi(e, t) {
		di.set(e, t), Rt(t, [e]);
	}
	var mi = 0;
	function hi(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = bd.identifierPrefix;
		var n = mi++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function gi(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = Od;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function _i(e, t) {
		return e = gi(e), t = gi(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var vi = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, yi = [], bi = 0, xi = 0;
	function Si() {
		for (var e = bi, t = xi = bi = 0; t < e;) {
			var n = yi[t];
			yi[t++] = null;
			var r = yi[t];
			yi[t++] = null;
			var i = yi[t];
			yi[t++] = null;
			var a = yi[t];
			if (yi[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && Ei(n, i, a);
		}
	}
	function Ci(e, t, n, r) {
		yi[bi++] = e, yi[bi++] = t, yi[bi++] = n, yi[bi++] = r, xi |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function wi(e, t, n, r) {
		return Ci(e, t, n, r), Di(e);
	}
	function Ti(e, t) {
		return Ci(e, null, null, t), Di(e);
	}
	function Ei(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Xe(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function Di(e) {
		if (50 < kd) throw kd = 0, Ad = null, Error(o(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var Oi = {};
	function ki(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function Ai(e, t, n, r) {
		return new ki(e, t, n, r);
	}
	function ji(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function Mi(e, t) {
		var n = e.alternate;
		return n === null ? (n = Ai(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function Ni(e, t) {
		e.flags &= 0x47f00002;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function Pi(e, t, n, r, i, a) {
		var s = 0;
		if (r = e, typeof r == "function") ji(r) && (s = 1);
		else if (typeof r == "string") s = qm(e, n, ye.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (r) {
			case le: return e = Ai(31, n, t, i), e.elementType = le, e.lanes = a, e;
			case re: return Fi(n.children, i, a, t);
			case ie:
				s = 8, i |= 24;
				break;
			case ae: return e = Ai(12, n, t, i | 2), e.elementType = ae, e.lanes = a, e;
			case se: return e = Ai(13, n, t, i), e.elementType = se, e.lanes = a, e;
			case ce: return e = Ai(19, n, t, i), e.elementType = ce, e.lanes = a, e;
			case ue:
			case M: return e = i | 32, e = Ai(30, n, t, e), e.elementType = M, e.lanes = a, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case O:
						s = 10;
						break e;
					case D:
						s = 9;
						break e;
					case oe:
						s = 11;
						break e;
					case k:
						s = 14;
						break e;
					case A:
						s = 16, r = null;
						break e;
				}
				s = 29, n = Error(o(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = Ai(s, n, t, i), t.elementType = e, t.type = r, t.lanes = a, t;
	}
	function Fi(e, t, n, r) {
		return e = Ai(7, e, r, t), e.lanes = n, e;
	}
	function Ii(e, t, n) {
		return e = Ai(6, e, null, t), e.lanes = n, e;
	}
	function Li(e) {
		var t = Ai(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function Ri(e, t, n) {
		return t = Ai(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var zi = /* @__PURE__ */ new WeakMap();
	function Bi(e, t) {
		if (typeof e == "object" && e) {
			var n = zi.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: Ne(t)
			}, zi.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: Ne(t)
		};
	}
	var Vi = [], Hi = 0, Ui = null, Wi = 0, Gi = [], Ki = 0, qi = null, Ji = 1, Yi = "";
	function Xi(e, t) {
		Vi[Hi++] = Wi, Vi[Hi++] = Ui, Ui = e, Wi = t;
	}
	function Zi(e, t, n) {
		Gi[Ki++] = Ji, Gi[Ki++] = Yi, Gi[Ki++] = qi, qi = e;
		var r = Ji;
		e = Yi;
		var i = 32 - Xe(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - Xe(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, Ji = 1 << 32 - Xe(t) + i | n << i | r, Yi = a + e;
		} else Ji = 1 << a | n << i | r, Yi = e;
	}
	function Qi(e) {
		e.return !== null && (Xi(e, 1), Zi(e, 1, 0));
	}
	function $i(e) {
		for (; e === Ui;) Ui = Vi[--Hi], Vi[Hi] = null, Wi = Vi[--Hi], Vi[Hi] = null;
		for (; e === qi;) qi = Gi[--Ki], Gi[Ki] = null, Yi = Gi[--Ki], Gi[Ki] = null, Ji = Gi[--Ki], Gi[Ki] = null;
	}
	function ea(e, t) {
		Gi[Ki++] = Ji, Gi[Ki++] = Yi, Gi[Ki++] = qi, Ji = t.id, Yi = t.overflow, qi = e;
	}
	var ta = null, na = null, H = !1, ra = null, ia = !1, aa = Error(o(519));
	function oa(e) {
		throw fa(Bi(Error(o(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), aa;
	}
	function sa(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[bt] = e, t[xt] = r, n) {
			case "dialog":
				Q("cancel", t), Q("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				Q("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < zf.length; n++) Q(zf[n], t);
				break;
			case "source":
				Q("error", t);
				break;
			case "img":
			case "image":
			case "link":
				Q("error", t), Q("load", t);
				break;
			case "details":
				Q("toggle", t);
				break;
			case "input":
				Q("invalid", t), nn(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				Q("invalid", t);
				break;
			case "textarea": Q("invalid", t), sn(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || ep(t.textContent, n) ? (r.popover != null && (Q("beforetoggle", t), Q("toggle", t)), r.onScroll != null && Q("scroll", t), r.onScrollEnd != null && Q("scrollend", t), r.onClick != null && (t.onclick = gn), t = !0) : t = !1, t || oa(e, !0);
	}
	function ca(e) {
		for (ta = e.return; ta;) switch (ta.tag) {
			case 5:
			case 31:
			case 13:
				ia = !1;
				return;
			case 27:
			case 3:
				ia = !0;
				return;
			default: ta = ta.return;
		}
	}
	function la(e) {
		if (e !== ta) return !1;
		if (!H) return ca(e), H = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || pp(e.type, e.memoizedProps)), n = !n), n && na && oa(e), ca(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(o(317));
			na = dm(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(o(317));
			na = dm(e);
		} else t === 27 ? (t = na, Sp(e.type) ? (e = um, um = null, na = e) : na = t) : na = ta ? lm(e.stateNode.nextSibling) : null;
		return !0;
	}
	function ua() {
		na = ta = null, H = !1;
	}
	function da() {
		var e = ra;
		return e !== null && (fd === null ? fd = e : fd.push.apply(fd, e), ra = null), e;
	}
	function fa(e) {
		ra === null ? ra = [e] : ra.push(e);
	}
	var pa = ve(null), ma = null, ha = null;
	function ga(e, t, n) {
		R(pa, t._currentValue), t._currentValue = n;
	}
	function _a(e) {
		e._currentValue = pa.current, L(pa);
	}
	function va(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function ya(e, t, n, r) {
		var i = e.child;
		for (i !== null && (i.return = e); i !== null;) {
			var a = i.dependencies;
			if (a !== null) {
				var s = i.child;
				a = a.firstContext;
				e: for (; a !== null;) {
					var c = a;
					a = i;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						a.lanes |= n, c = a.alternate, c !== null && (c.lanes |= n), va(a.return, n, e), r || (s = null);
						break e;
					}
					a = c.next;
				}
			} else if (i.tag === 18) {
				if (s = i.return, s === null) throw Error(o(341));
				s.lanes |= n, a = s.alternate, a !== null && (a.lanes |= n), va(s, n, e), s = null;
			} else i.tag === 13 && i.memoizedState !== null && i.memoizedState.dehydrated === null ? (i.lanes |= n, s = i.alternate, s !== null && (s.lanes |= n), va(i.return, n, e), s = i.child, s = s === null ? null : s.sibling) : s = i.child;
			if (s !== null) s.return = i;
			else for (s = i; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if (i = s.sibling, i !== null) {
					i.return = s.return, s = i;
					break;
				}
				s = s.return;
			}
			i = s;
		}
	}
	function ba(e, t, n, r) {
		e = null;
		for (var i = t, a = !1; i !== null;) {
			if (!a) {
				if (i.flags & 524288) a = !0;
				else if (i.flags & 262144) break;
			}
			if (i.tag === 10) {
				var s = i.alternate;
				if (s === null) throw Error(o(387));
				if (s = s.memoizedProps, s !== null) {
					var c = i.type;
					zr(i.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (i === Se.current) {
				if (s = i.alternate, s === null) throw Error(o(387));
				s.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e === null ? e = [sh] : e.push(sh));
			}
			i = i.return;
		}
		return e !== null && ya(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function xa(e) {
		for (e = e.firstContext; e !== null;) {
			if (!zr(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function Sa(e) {
		ma = e, ha = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function Ca(e) {
		return Ta(ma, e);
	}
	function wa(e, t) {
		return ma === null && Sa(e), Ta(e, t);
	}
	function Ta(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, ha === null) {
			if (e === null) throw Error(o(308));
			ha = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else ha = ha.next = t;
		return n;
	}
	var Ea = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, Da = t.unstable_scheduleCallback, Oa = t.unstable_NormalPriority, ka = {
		$$typeof: O,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function Aa() {
		return {
			controller: new Ea(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function ja(e) {
		e.refCount--, e.refCount === 0 && Da(Oa, function() {
			e.controller.abort();
		});
	}
	function Ma(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var Na = null;
	function Pa(e) {
		var t = e.transitionTypes;
		return e.transitionTypes = null, t;
	}
	var Fa = null, Ia = 0, La = 0, Ra = null;
	function za(e, t) {
		if (Fa === null) {
			var n = Fa = [];
			Ia = 0, La = Pf(), Ra = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return Ia++, t.then(Ba, Ba), t;
	}
	function Ba() {
		if (--Ia === 0 && (Na = null, Fa !== null)) {
			Ra !== null && (Ra.status = "fulfilled");
			var e = Fa;
			Fa = null, La = 0, Ra = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function Va(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var Ha = F.S;
	F.S = function(e, t) {
		if (hd = ze(), typeof t == "object" && t && typeof t.then == "function" && za(e, t), Na !== null) for (var n = bf; n !== null;) Ma(n, Na), n = n.next;
		if (n = e.types, n !== null) {
			for (var r = bf; r !== null;) Ma(r, n), r = r.next;
			if (La !== 0) {
				r = Na, r === null && (r = Na = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		Ha !== null && Ha(e, t);
	};
	var Ua = ve(null);
	function Wa() {
		var e = Ua.current;
		return e === null ? q.pooledCache : e;
	}
	function Ga(e, t) {
		t === null ? R(Ua, Ua.current) : R(Ua, t.pool);
	}
	function Ka() {
		var e = Wa();
		return e === null ? null : {
			parent: ka._currentValue,
			pool: e
		};
	}
	var qa = Error(o(460)), Ja = Error(o(474)), Ya = Error(o(542)), Xa = { then: function() {} };
	function Za(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function Qa(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(gn, gn), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, no(e), e === void 0 && !("reason" in t) ? Error(o(600)) : e;
			default:
				if (typeof t.status == "string") t.then(gn, gn);
				else {
					if (e = q, e !== null && 100 < e.shellSuspendCounter) throw Error(o(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, no(e), e;
				}
				throw eo = t, qa;
		}
	}
	function $a(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (eo = e, qa) : e;
		}
	}
	var eo = null;
	function to() {
		if (eo === null) throw Error(o(459));
		var e = eo;
		return eo = null, e;
	}
	function no(e) {
		if (e === qa || e === Ya) throw Error(o(483));
	}
	var ro = null, io = 0;
	function ao(e) {
		var t = io;
		return io += 1, ro === null && (ro = []), Qa(ro, e, t);
	}
	function oo(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function so(e, t) {
		throw t.$$typeof === te ? Error(o(525)) : (e = Object.prototype.toString.call(t), Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function co(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function i(e, t) {
			return e = Mi(e, t), e.index = 0, e.sibling = null, e;
		}
		function a(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 0x8000002, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 0x8000002), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = Ii(n, e.mode, r), t.return = e, t) : (t = i(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var a = n.type;
			return a === re ? (e = d(e, t, n.props.children, r, n.key), oo(e, n), e) : t !== null && (t.elementType === a || typeof a == "object" && a && a.$$typeof === A && $a(a) === t.type) ? (t = i(t, n.props), oo(t, n), t.return = e, t) : (t = Pi(n.type, n.key, n.props, null, e.mode, r), oo(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = Ri(n, e.mode, r), t.return = e, t) : (t = i(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, a) {
			return t === null || t.tag !== 7 ? (t = Fi(n, e.mode, r, a), t.return = e, t) : (t = i(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = Ii("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case ne: return n = Pi(t.type, t.key, t.props, null, e.mode, n), oo(n, t), n.return = e, n;
					case E: return t = Ri(t, e.mode, n), t.return = e, t;
					case A: return t = $a(t), f(e, t, n);
				}
				if (me(t) || fe(t)) return t = Fi(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, ao(t), n);
				if (t.$$typeof === O) return f(e, wa(e, t), n);
				so(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case ne: return n.key === i ? l(e, t, n, r) : null;
					case E: return n.key === i ? u(e, t, n, r) : null;
					case A: return n = $a(n), p(e, t, n, r);
				}
				if (me(n) || fe(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, ao(n), r);
				if (n.$$typeof === O) return p(e, t, wa(e, n), r);
				so(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case ne: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case E: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case A: return r = $a(r), m(e, t, n, r, i);
				}
				if (me(r) || fe(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, ao(r), i);
				if (r.$$typeof === O) return m(e, t, n, wa(t, r), i);
				so(t, r);
			}
			return null;
		}
		function h(i, o, s, c) {
			for (var l = null, u = null, d = o, h = o = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), o = a(_, o, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), H && Xi(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (o = a(d, o, h), u === null ? l = d : u.sibling = d, u = d);
				return H && Xi(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && (_ = g.alternate, _ !== null && d.delete(_.key === null ? h : _.key)), o = a(g, o, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), H && Xi(i, h), l;
		}
		function g(i, s, c, l) {
			if (c == null) throw Error(o(151));
			for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(i, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(i, h), s = a(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(i, h), H && Xi(i, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(i, v.value, l), v !== null && (s = a(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return H && Xi(i, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, i, g, v.value, l), v !== null && (e && (_ = v.alternate, _ !== null && h.delete(_.key === null ? g : _.key)), s = a(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(i, e);
			}), H && Xi(i, g), u;
		}
		function _(e, r, a, c) {
			if (typeof a == "object" && a && a.type === re && a.key === null && a.props.ref === void 0 && (a = a.props.children), typeof a == "object" && a) {
				switch (a.$$typeof) {
					case ne:
						e: {
							for (var l = a.key; r !== null;) {
								if (r.key === l) {
									if (l = a.type, l === re) {
										if (r.tag === 7) {
											n(e, r.sibling), c = i(r, a.props.children), oo(c, a), c.return = e, e = c;
											break e;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === A && $a(l) === r.type) {
										n(e, r.sibling), c = i(r, a.props), oo(c, a), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							a.type === re ? (c = Fi(a.props.children, e.mode, c, a.key), oo(c, a), c.return = e, e = c) : (c = Pi(a.type, a.key, a.props, null, e.mode, c), oo(c, a), c.return = e, e = c);
						}
						return s(e);
					case E:
						e: {
							for (l = a.key; r !== null;) {
								if (r.key === l) {
									if (r.tag === 4 && r.stateNode.containerInfo === a.containerInfo && r.stateNode.implementation === a.implementation) {
										n(e, r.sibling), c = i(r, a.children || []), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							c = Ri(a, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case A: return a = $a(a), _(e, r, a, c);
				}
				if (me(a)) return h(e, r, a, c);
				if (fe(a)) {
					if (l = fe(a), typeof l != "function") throw Error(o(150));
					return a = l.call(a), g(e, r, a, c);
				}
				if (typeof a.then == "function") return _(e, r, ao(a), c);
				if (a.$$typeof === O) return _(e, r, wa(e, a), c);
				so(e, a);
			}
			return typeof a == "string" && a !== "" || typeof a == "number" || typeof a == "bigint" ? (a = "" + a, r !== null && r.tag === 6 ? (n(e, r.sibling), c = i(r, a), c.return = e, e = c) : (n(e, r), c = Ii(a, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				io = 0;
				var i = _(e, t, n, r);
				return ro = null, i;
			} catch (t) {
				if (t === qa || t === Ya) throw t;
				var a = Ai(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var lo = co(!0), uo = co(!1), fo = !1;
	function po(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function mo(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function ho(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function go(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, K & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = Di(e), Ei(e, null, n), t;
		}
		return Ci(e, r, t, n), Di(e);
	}
	function _o(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, pt(e, n);
		}
	}
	function vo(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var yo = !1;
	function bo() {
		if (yo) {
			var e = Ra;
			if (e !== null) throw e;
		}
	}
	function xo(e, t, n, r) {
		yo = !1;
		var i = e.updateQueue;
		fo = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (Y & f) === f : (r & f) === f) {
					f !== 0 && f === La && (yo = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					e: {
						var m = e, h = s;
						f = t;
						var g = n;
						switch (h.tag) {
							case 1:
								if (m = h.payload, typeof m == "function") {
									d = m.call(g, d, f);
									break e;
								}
								d = m;
								break e;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = h.payload, f = typeof m == "function" ? m.call(g, d, f) : m, f == null) break e;
								d = T({}, d, f);
								break e;
							case 2: fo = !0;
						}
					}
					f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), od |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function So(e, t) {
		if (typeof e != "function") throw Error(o(191, e));
		e.call(t);
	}
	function Co(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) So(n[e], t);
	}
	var wo = ve(null), To = ve(0);
	function Eo(e, t) {
		e = id, R(To, e), R(wo, t), id = e | t.baseLanes;
	}
	function Do() {
		R(To, id), R(wo, wo.current);
	}
	function Oo() {
		id = To.current, L(wo), L(To);
	}
	var ko = ve(null), Ao = null;
	function jo(e) {
		var t = e.alternate;
		R(Io, Io.current & 1), R(ko, e), Ao === null && (t === null || wo.current !== null || t.memoizedState !== null) && (Ao = e);
	}
	function Mo(e) {
		R(Io, Io.current), R(ko, e), Ao === null && (Ao = e);
	}
	function No(e) {
		e.tag === 22 ? (R(Io, Io.current), R(ko, e), Ao === null && (Ao = e)) : Po();
	}
	function Po() {
		R(Io, Io.current), R(ko, ko.current);
	}
	function Fo(e) {
		L(ko), Ao === e && (Ao = null), L(Io);
	}
	var Io = ve(0);
	function Lo(e, t) {
		R(ko, ko.current), R(Io, t);
	}
	function Ro(e) {
		L(Io), L(ko), Ao === e && (Ao = null);
	}
	function zo(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || om(n) || sm(n))) return t;
			} else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var Bo = 0, U = null, W = null, Vo = null, Ho = !1, Uo = !1, Wo = !1, Go = 0, Ko = 0, qo = null, Jo = 0;
	function Yo() {
		throw Error(o(321));
	}
	function Xo(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!zr(e[n], t[n])) return !1;
		return !0;
	}
	function Zo(e, t, n, r, i, a) {
		return Bo = a, U = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, F.H = e === null || e.memoizedState === null ? mc : hc, Wo = !1, a = n(r, i), Wo = !1, Uo && (a = $o(t, n, r, i)), Qo(e), a;
	}
	function Qo(e) {
		F.H = pc;
		var t = W !== null && W.next !== null;
		if (Bo = 0, Vo = W = U = null, Ho = !1, Ko = 0, qo = null, t) throw Error(o(300));
		e === null || Mc || (e = e.dependencies, e !== null && xa(e) && (Mc = !0));
	}
	function $o(e, t, n, r) {
		U = e;
		var i = 0;
		do {
			if (Uo && (qo = null), Ko = 0, Uo = !1, 25 <= i) throw Error(o(301));
			if (i += 1, Vo = W = null, e.updateQueue != null) {
				var a = e.updateQueue;
				a.lastEffect = null, a.events = null, a.stores = null, a.memoCache != null && (a.memoCache.index = 0);
			}
			F.H = gc, a = t(n, r);
		} while (Uo);
		return a;
	}
	function es() {
		var e = F.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? ss(t) : t, e = e.useState()[0], (W === null ? null : W.memoizedState) !== e && (U.flags |= 1024), t;
	}
	function ts() {
		var e = Go !== 0;
		return Go = 0, e;
	}
	function ns(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function rs(e) {
		if (Ho) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			Ho = !1;
		}
		Bo = 0, Vo = W = U = null, Uo = !1, Ko = Go = 0, qo = null;
	}
	function is() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return Vo === null ? U.memoizedState = Vo = e : Vo = Vo.next = e, Vo;
	}
	function as() {
		if (W === null) {
			var e = U.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = W.next;
		var t = Vo === null ? U.memoizedState : Vo.next;
		if (t !== null) Vo = t, W = e;
		else {
			if (e === null) throw U.alternate === null ? Error(o(467)) : Error(o(310));
			W = e, e = {
				memoizedState: W.memoizedState,
				baseState: W.baseState,
				baseQueue: W.baseQueue,
				queue: W.queue,
				next: null
			}, Vo === null ? U.memoizedState = Vo = e : Vo = Vo.next = e;
		}
		return Vo;
	}
	function os() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function ss(e) {
		var t = Ko;
		return Ko += 1, qo === null && (qo = []), e = Qa(qo, e, t), t = U, (Vo === null ? t.memoizedState : Vo.next) === null && (t = t.alternate, F.H = t === null || t.memoizedState === null ? mc : hc), e;
	}
	function cs(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return ss(e);
			if (e.$$typeof === N) return;
			if (e.$$typeof === O) return Ca(e);
		}
		throw Error(o(438, String(e)));
	}
	function ls(e) {
		var t = null, n = U.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = U.alternate;
			r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			})));
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = os(), U.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = j;
		return t.index++, n;
	}
	function us(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function ds(e) {
		return fs(as(), W, e);
	}
	function fs(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(o(311));
		r.lastRenderedReducer = n;
		var i = e.baseQueue, a = r.pending;
		if (a !== null) {
			if (i !== null) {
				var s = i.next;
				i.next = a.next, a.next = s;
			}
			t.baseQueue = i = a, r.pending = null;
		}
		if (a = e.baseState, i === null) e.memoizedState = a;
		else {
			t = i.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (Bo & f) === f : (Y & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === La && (d = !0);
					else if ((Bo & p) === p) {
						u = u.next, p === La && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = a) : l = l.next = f, U.lanes |= p, od |= p;
					f = u.action, Wo && n(a, f), a = u.hasEagerState ? u.eagerState : n(a, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = a) : l = l.next = p, U.lanes |= f, od |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = a : l.next = c, !zr(a, e.memoizedState) && (Mc = !0, d && (n = Ra, n !== null))) throw n;
			e.memoizedState = a, e.baseState = s, e.baseQueue = l, r.lastRenderedState = a;
		}
		return i === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function ps(e) {
		var t = as(), n = t.queue;
		if (n === null) throw Error(o(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, i = n.pending, a = t.memoizedState;
		if (i !== null) {
			n.pending = null;
			var s = i = i.next;
			do
				a = e(a, s.action), s = s.next;
			while (s !== i);
			zr(a, t.memoizedState) || (Mc = !0), t.memoizedState = a, t.baseQueue === null && (t.baseState = a), n.lastRenderedState = a;
		}
		return [a, r];
	}
	function ms(e, t, n) {
		var r = U, i = as(), a = H;
		if (a) {
			if (n === void 0) throw Error(o(407));
			n = n();
		} else n = t();
		var s = !zr((W || i).memoizedState, n);
		if (s && (i.memoizedState = n, Mc = !0), i = i.queue, zs(_s.bind(null, r, i, e), [e]), e = i.getSnapshot !== t || s || Vo !== null && !!(Vo.memoizedState.tag & 1), Ps(e ? 9 : 8, { destroy: void 0 }, gs.bind(null, r, i, n, t), null), e) {
			if (r.flags |= 2048, q === null) throw Error(o(349));
			a || Bo & 127 || hs(r, t, n);
		}
		return n;
	}
	function hs(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = U.updateQueue, t === null ? (t = os(), U.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function gs(e, t, n, r) {
		t.value = n, t.getSnapshot = r, vs(t) && ys(e);
	}
	function _s(e, t, n) {
		return n(function() {
			vs(t) && ys(e);
		});
	}
	function vs(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !zr(e, n);
		} catch {
			return !0;
		}
	}
	function ys(e) {
		var t = Ti(e, 2);
		t !== null && Pd(t, e, 2);
	}
	function bs(e) {
		var t = is();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), Wo) {
				Ye(!0);
				try {
					n();
				} finally {
					Ye(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: us,
			lastRenderedState: e
		}, t;
	}
	function xs(e, t, n, r) {
		return e.baseState = n, fs(e, W, typeof r == "function" ? r : us);
	}
	function Ss(e, t, n, r, i) {
		if (uc(e)) throw Error(o(485));
		if (e = t.action, e !== null) {
			var a = {
				payload: i,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					a.listeners.push(e);
				}
			};
			F.T === null ? a.isTransition = !1 : n(!0), r(a), n = t.pending, n === null ? (a.next = t.pending = a, Cs(t, a)) : (a.next = n.next, t.pending = n.next = a);
		}
	}
	function Cs(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = F.T, o = {};
			o.types = a === null ? null : a.types, F.T = o;
			try {
				var s = n(i, r), c = F.S;
				c !== null && c(o, s), ws(e, t, s);
			} catch (n) {
				Es(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), F.T = a;
			}
		} else try {
			a = n(i, r), ws(e, t, a);
		} catch (n) {
			Es(e, t, n);
		}
	}
	function ws(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			Ts(e, t, n);
		}, function(n) {
			return Es(e, t, n);
		}) : Ts(e, t, n);
	}
	function Ts(e, t, n) {
		t.status = "fulfilled", t.value = n, Ds(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Cs(e, n)));
	}
	function Es(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, Ds(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function Ds(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function Os(e, t) {
		return t;
	}
	function ks(e, t) {
		if (H) {
			var n = q.formState;
			if (n !== null) {
				e: {
					var r = U;
					if (H) {
						if (na) {
							t: {
								for (var i = na, a = ia; i.nodeType !== 8;) if (!a || (i = lm(i.nextSibling), i === null)) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								na = lm(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						oa(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = is(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Os,
			lastRenderedState: t
		}, n.queue = r, n = sc.bind(null, U, r), r.dispatch = n, r = bs(!1), a = lc.bind(null, U, !1, r.queue), r = is(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = Ss.bind(null, U, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function As(e) {
		return js(as(), W, e);
	}
	function js(e, t, n) {
		if (t = fs(e, t, Os)[0], e = ds(us)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = ss(t);
		} catch (e) {
			throw e === qa ? Ya : e;
		}
		else r = t;
		t = as();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (U.flags |= 2048, Ps(9, { destroy: void 0 }, Ms.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Ms(e, t) {
		e.action = t;
	}
	function Ns(e) {
		var t = as(), n = W;
		if (n !== null) return js(t, n, e);
		as(), t = t.memoizedState, n = as();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function Ps(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = U.updateQueue, t === null && (t = os(), U.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function Fs() {
		return as().memoizedState;
	}
	function Is(e, t, n, r) {
		var i = is();
		U.flags |= e, i.memoizedState = Ps(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function Ls(e, t, n, r) {
		var i = as();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		W !== null && r !== null && Xo(r, W.memoizedState.deps) ? i.memoizedState = Ps(t, a, n, r) : (U.flags |= e, i.memoizedState = Ps(1 | t, a, n, r));
	}
	function Rs(e, t) {
		Is(8390656, 8, e, t);
	}
	function zs(e, t) {
		Ls(2048, 8, e, t);
	}
	function Bs(e) {
		U.flags |= 4;
		var t = U.updateQueue;
		if (t === null) t = os(), U.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function Vs(e) {
		var t = as().memoizedState;
		return Bs({
			ref: t,
			nextImpl: e
		}), function() {
			if (K & 2) throw Error(o(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function Hs(e, t) {
		return Ls(4, 2, e, t);
	}
	function Us(e, t) {
		return Ls(4, 4, e, t);
	}
	function Ws(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function Gs(e, t, n) {
		n = n == null ? null : n.concat([e]), Ls(4, 4, Ws.bind(null, t, e), n);
	}
	function Ks() {}
	function qs(e, t) {
		var n = as();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && Xo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function Js(e, t) {
		var n = as();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && Xo(t, r[1])) return r[0];
		if (r = e(), Wo) {
			Ye(!0);
			try {
				e();
			} finally {
				Ye(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function Ys(e, t, n) {
		return n === void 0 || Bo & 0x40000000 && !(Y & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = Md(), U.lanes |= e, od |= e, n);
	}
	function Xs(e, t, n, r) {
		return zr(n, t) ? n : wo.current === null ? !(Bo & 106) || Bo & 0x40000000 && !(Y & 261930) ? (Mc = !0, e.memoizedState = n) : (e = Md(), U.lanes |= e, od |= e, t) : (e = Ys(e, n, r), zr(e, t) || (Mc = !0), e);
	}
	function Zs(e, t, n, r, i) {
		var a = I.p;
		I.p = a !== 0 && 8 > a ? a : 8;
		var o = F.T, s = {};
		s.types = o === null ? null : o.types, F.T = s, lc(e, !1, t, n);
		try {
			var c = i(), l = F.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? cc(e, t, Va(c, r), jd(e)) : cc(e, t, r, jd(e));
		} catch (n) {
			cc(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, jd());
		} finally {
			I.p = a, o !== null && s.types !== null && (o.types = s.types), F.T = o;
		}
	}
	function Qs() {}
	function $s(e, t, n, r) {
		if (e.tag !== 5) throw Error(o(476));
		Zs(e, ec(e).queue, t, he, n === null ? Qs : function() {
			return tc(e), n(r);
		});
	}
	function ec(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: he,
			baseState: he,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: us,
				lastRenderedState: he
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: us,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function tc(e) {
		var t = ec(e);
		t.next === null && (t = e.alternate.memoizedState), cc(e, t.next.queue, {}, jd());
	}
	function nc() {
		return Ca(sh);
	}
	function rc() {
		return as().memoizedState;
	}
	function ic() {
		return as().memoizedState;
	}
	function ac(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = jd();
					e = ho(n);
					var r = go(t, e, n);
					r !== null && (Pd(r, t, n), _o(r, t, n)), t = { cache: Aa() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function oc(e, t, n) {
		var r = jd();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, uc(e) ? dc(t, n) : (n = wi(e, t, n, r), n !== null && (Pd(n, e, r), fc(n, t, r)));
	}
	function sc(e, t, n) {
		cc(e, t, n, jd());
	}
	function cc(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (uc(e)) dc(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, zr(s, o)) return Ci(e, t, i, 0), q === null && Si(), !1;
			} catch {}
			if (n = wi(e, t, i, r), n !== null) return Pd(n, e, r), fc(n, t, r), !0;
		}
		return !1;
	}
	function lc(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: Pf(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, uc(e)) {
			if (t) throw Error(o(479));
		} else t = wi(e, n, r, 2), t !== null && Pd(t, e, 2);
	}
	function uc(e) {
		var t = e.alternate;
		return e === U || t !== null && t === U;
	}
	function dc(e, t) {
		Uo = Ho = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function fc(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, pt(e, n);
		}
	}
	var pc = {
		readContext: Ca,
		use: cs,
		useCallback: Yo,
		useContext: Yo,
		useEffect: Yo,
		useImperativeHandle: Yo,
		useLayoutEffect: Yo,
		useInsertionEffect: Yo,
		useMemo: Yo,
		useReducer: Yo,
		useRef: Yo,
		useState: Yo,
		useDebugValue: Yo,
		useDeferredValue: Yo,
		useTransition: Yo,
		useSyncExternalStore: Yo,
		useId: Yo,
		useHostTransitionStatus: Yo,
		useFormState: Yo,
		useActionState: Yo,
		useOptimistic: Yo,
		useMemoCache: Yo,
		useCacheRefresh: Yo,
		useEffectEvent: Yo
	}, mc = {
		readContext: Ca,
		use: cs,
		useCallback: function(e, t) {
			return is().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: Ca,
		useEffect: Rs,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), Is(4194308, 4, Ws.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return Is(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			Is(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = is();
			t = t === void 0 ? null : t;
			var r = e();
			if (Wo) {
				Ye(!0);
				try {
					e();
				} finally {
					Ye(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = is();
			if (n !== void 0) {
				var i = n(t);
				if (Wo) {
					Ye(!0);
					try {
						n(t);
					} finally {
						Ye(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = oc.bind(null, U, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = is();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = bs(e);
			var t = e.queue, n = sc.bind(null, U, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: Ks,
		useDeferredValue: function(e, t) {
			return Ys(is(), e, t);
		},
		useTransition: function() {
			var e = bs(!1);
			return e = Zs.bind(null, U, e.queue, !0, !1), is().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = U, i = is();
			if (H) {
				if (n === void 0) throw Error(o(407));
				n = n();
			} else {
				if (n = t(), q === null) throw Error(o(349));
				Y & 127 || hs(r, t, n);
			}
			i.memoizedState = n;
			var a = {
				value: n,
				getSnapshot: t
			};
			return i.queue = a, Rs(_s.bind(null, r, a, e), [e]), r.flags |= 2048, Ps(9, { destroy: void 0 }, gs.bind(null, r, a, n, t), null), n;
		},
		useId: function() {
			var e = is(), t = q.identifierPrefix;
			if (H) {
				var n = Yi, r = Ji;
				n = (r & ~(1 << 32 - Xe(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Go++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = Jo++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: nc,
		useFormState: ks,
		useActionState: ks,
		useOptimistic: function(e) {
			var t = is();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = lc.bind(null, U, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: ls,
		useCacheRefresh: function() {
			return is().memoizedState = ac.bind(null, U);
		},
		useEffectEvent: function(e) {
			var t = is(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (K & 2) throw Error(o(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, hc = {
		readContext: Ca,
		use: cs,
		useCallback: qs,
		useContext: Ca,
		useEffect: zs,
		useImperativeHandle: Gs,
		useInsertionEffect: Hs,
		useLayoutEffect: Us,
		useMemo: Js,
		useReducer: ds,
		useRef: Fs,
		useState: function() {
			return ds(us);
		},
		useDebugValue: Ks,
		useDeferredValue: function(e, t) {
			return Xs(as(), W.memoizedState, e, t);
		},
		useTransition: function() {
			var e = ds(us)[0], t = as().memoizedState;
			return [typeof e == "boolean" ? e : ss(e), t];
		},
		useSyncExternalStore: ms,
		useId: rc,
		useHostTransitionStatus: nc,
		useFormState: As,
		useActionState: As,
		useOptimistic: function(e, t) {
			return xs(as(), W, e, t);
		},
		useMemoCache: ls,
		useCacheRefresh: ic,
		useEffectEvent: Vs
	}, gc = {
		readContext: Ca,
		use: cs,
		useCallback: qs,
		useContext: Ca,
		useEffect: zs,
		useImperativeHandle: Gs,
		useInsertionEffect: Hs,
		useLayoutEffect: Us,
		useMemo: Js,
		useReducer: ps,
		useRef: Fs,
		useState: function() {
			return ps(us);
		},
		useDebugValue: Ks,
		useDeferredValue: function(e, t) {
			var n = as();
			return W === null ? Ys(n, e, t) : Xs(n, W.memoizedState, e, t);
		},
		useTransition: function() {
			var e = ps(us)[0], t = as().memoizedState;
			return [typeof e == "boolean" ? e : ss(e), t];
		},
		useSyncExternalStore: ms,
		useId: rc,
		useHostTransitionStatus: nc,
		useFormState: Ns,
		useActionState: Ns,
		useOptimistic: function(e, t) {
			var n = as();
			return W === null ? (n.baseState = e, [e, n.queue.dispatch]) : xs(n, W, e, t);
		},
		useMemoCache: ls,
		useCacheRefresh: ic,
		useEffectEvent: Vs
	};
	function _c(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : T({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var vc = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = jd(), i = ho(r);
			i.payload = t, n != null && (i.callback = n), t = go(e, i, r), t !== null && (Pd(t, e, r), _o(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = jd(), i = ho(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = go(e, i, r), t !== null && (Pd(t, e, r), _o(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = jd(), r = ho(n);
			r.tag = 2, t != null && (r.callback = t), t = go(e, r, n), t !== null && (Pd(t, e, n), _o(t, e, n));
		}
	};
	function yc(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !Br(n, r) || !Br(i, a) : !0;
	}
	function bc(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && vc.enqueueReplaceState(t, t.state, null);
	}
	function xc(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = T({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function Sc(e) {
		vi(e);
	}
	function Cc(e) {
		console.error(e);
	}
	function wc(e) {
		vi(e);
	}
	function Tc(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Ec(e, t, n) {
		try {
			(0, e.onCaughtError)(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Dc(e, t, n) {
		return n = ho(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			Tc(e, t);
		}, n;
	}
	function Oc(e) {
		return e = ho(e), e.tag = 3, e;
	}
	function kc(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				Ec(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			Ec(t, n, r), typeof i != "function" && (vd === null ? vd = /* @__PURE__ */ new Set([this]) : vd.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function Ac(e, t, n, r, i) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && ba(t, n, i, !0), n = ko.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return Ao === null ? Kd() : n.alternate === null && ad === 0 && (ad = 3), n.flags &= -257, n.flags |= 65536, n.lanes = i, r === Xa ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), mf(e, r, i)), !1;
					case 22: return n.flags |= 65536, r === Xa ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), mf(e, r, i)), !1;
				}
				throw Error(o(435, n.tag));
			}
			return mf(e, r, i), Kd(), !1;
		}
		if (H) return t = ko.current, t === null ? (r !== aa && (t = Error(o(423), { cause: r }), fa(Bi(t, n))), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, r = Bi(r, n), i = Dc(e.stateNode, r, i), vo(e, i), ad !== 4 && (ad = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = i, r !== aa && (e = Error(o(422), { cause: r }), fa(Bi(e, n)))), !1;
		var a = Error(o(520), { cause: r });
		if (a = Bi(a, n), dd === null ? dd = [a] : dd.push(a), ad !== 4 && (ad = 2), t === null) return !0;
		r = Bi(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = i & -i, n.lanes |= e, e = Dc(n.stateNode, r, e), vo(n, e), !1;
				case 1:
					if (t = n.type, a = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || a !== null && typeof a.componentDidCatch == "function" && (vd === null || !vd.has(a)))) return n.flags |= 65536, i &= -i, n.lanes |= i, i = Oc(i), kc(i, e, n, r), vo(n, i), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var jc = Error(o(461)), Mc = !1;
	function Nc(e, t, n, r) {
		t.child = e === null ? uo(t, null, n, r) : lo(t, e.child, n, r);
	}
	function Pc(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return Sa(t), r = Zo(e, t, n, o, a, i), s = ts(), e !== null && !Mc ? (ns(e, t, i), cl(e, t, i)) : (H && s && Qi(t), t.flags |= 1, Nc(e, t, r, i), t.child);
	}
	function Fc(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !ji(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, Ic(e, t, a, r, i)) : (e = Pi(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !ll(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? Br : n, n(o, r) && e.ref === t.ref) return cl(e, t, i);
		}
		return t.flags |= 1, e = Mi(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function Ic(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (Br(a, r) && e.ref === t.ref) {
				if (Mc = !1, t.pendingProps = r = a, ll(e, i)) e.flags & 131072 && (Mc = !0);
				else return t.lanes = e.lanes, cl(e, t, i);
			}
		}
		return Wc(e, t, n, r, i);
	}
	function Lc(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return zc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && Ga(t, a === null ? null : a.cachePool), a === null ? Do() : Eo(t, a), No(t);
			else return r = t.lanes = 536870912, zc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && Ga(t, null), Do(), Po()) : (Ga(t, a.cachePool), Eo(t, a), Po(), t.memoizedState = null);
		return Nc(e, t, i, n), t.child;
	}
	function Rc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function zc(e, t, n, r, i) {
		var a = Wa();
		return a = a === null ? null : {
			parent: ka._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && Ga(t, null), Do(), No(t), e !== null && ba(e, t, r, !0), t.childLanes = i, null;
	}
	function Bc(e, t) {
		return t = $c({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function Vc(e, t, n) {
		return lo(t, e.child, null, n), e = Bc(t, t.pendingProps), e.flags |= 2, Fo(t), t.memoizedState = null, e;
	}
	function Hc(e, t, n) {
		var r = t.pendingProps, i = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (H) {
				if (r.mode === "hidden") return e = Bc(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, Rc(null, e);
				if (Mo(t), (e = na) ? (e = am(e, ia), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: qi === null ? null : {
						id: Ji,
						overflow: Yi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Li(e), n.return = t, t.child = n, ta = t, na = null)) : e = null, e === null) throw oa(t);
				return t.lanes = 536870912, null;
			}
			return Bc(t, r);
		}
		var a = e.memoizedState;
		if (a !== null) {
			var s = a.dehydrated;
			if (Mo(t), i) {
				if (t.flags & 256) t.flags &= -257, t = Vc(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(o(558));
			} else if (Mc || ba(e, t, n, !1), i = (n & e.childLanes) !== 0, Mc || i) {
				if (wo.current === null) {
					if (r = q, r !== null && (s = mt(r, n), s !== 0 && s !== a.retryLane)) throw a.retryLane = s, Ti(e, s), Pd(r, e, s), jc;
					Kd();
				}
				t = Vc(e, t, n);
			} else e = a.treeContext, na = lm(s.nextSibling), ta = t, H = !0, ra = null, ia = !1, e !== null && ea(t, e), t = Bc(t, r), t.flags |= 0x8001000;
			return t;
		}
		return e = Mi(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function Uc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(o(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function Wc(e, t, n, r, i) {
		return Sa(t), n = Zo(e, t, n, r, void 0, i), r = ts(), e !== null && !Mc ? (ns(e, t, i), cl(e, t, i)) : (H && r && Qi(t), t.flags |= 1, Nc(e, t, n, i), t.child);
	}
	function Gc(e, t, n, r, i, a) {
		return Sa(t), t.updateQueue = null, n = $o(t, r, n, i), Qo(e), r = ts(), e !== null && !Mc ? (ns(e, t, a), cl(e, t, a)) : (H && r && Qi(t), t.flags |= 1, Nc(e, t, n, a), t.child);
	}
	function Kc(e, t, n, r, i) {
		if (Sa(t), t.stateNode === null) {
			var a = Oi, o = n.contextType;
			typeof o == "object" && o && (a = Ca(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = vc, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, po(t), o = n.contextType, a.context = typeof o == "object" && o ? Ca(o) : Oi, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (_c(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && vc.enqueueReplaceState(a, a.state, null), xo(t, r, a, i), bo(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = xc(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = Oi, typeof u == "object" && u && (o = Ca(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && bc(t, a, r, o), fo = !1;
			var f = t.memoizedState;
			a.state = f, xo(t, r, a, i), bo(), l = t.memoizedState, s || f !== l || fo ? (typeof d == "function" && (_c(t, n, d, r), l = t.memoizedState), (c = fo || yc(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, mo(e, t), o = t.memoizedProps, u = xc(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = Oi, typeof l == "object" && l && (c = Ca(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && bc(t, a, r, c), fo = !1, f = t.memoizedState, a.state = f, xo(t, r, a, i), bo();
			var p = t.memoizedState;
			o !== d || f !== p || fo || e !== null && e.dependencies !== null && xa(e.dependencies) ? (typeof s == "function" && (_c(t, n, s, r), p = t.memoizedState), (u = fo || yc(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && xa(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, Uc(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = lo(t, e.child, null, i), t.child = lo(t, null, n, i)) : Nc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = cl(e, t, i), e;
	}
	function qc(e, t, n, r) {
		return ua(), t.flags |= 256, Nc(e, t, n, r), t.child;
	}
	var Jc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function Yc(e) {
		return {
			baseLanes: e,
			cachePool: Ka()
		};
	}
	function Xc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= ld), e;
	}
	function Zc(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(Io.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (H) {
				if (i ? jo(t) : Po(), (e = na) ? (e = am(e, ia), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: qi === null ? null : {
						id: Ji,
						overflow: Yi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Li(e), n.return = t, t.child = n, ta = t, na = null)) : e = null, e === null) throw oa(t);
				return t.lanes = sm(e) ? 32 : 536870912, null;
			}
			return a = r.children, r = r.fallback, i ? (Po(), i = t.mode, a = $c({
				mode: "hidden",
				children: a
			}, i), r = Fi(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = Yc(n), r.childLanes = Xc(e, o, n), t.memoizedState = Jc, Rc(null, r)) : (jo(t), Qc(t, a));
		}
		var s = e.memoizedState;
		if (s !== null) {
			var c = s.dehydrated;
			if (c !== null) return tl(e, t, a, o, r, c, s, n);
		}
		return i ? (Po(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = Mi(s, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = s.subtreeFlags & 0x47f00000, c === null ? (i = Fi(i, a, n, null), i.flags |= 2) : i = Mi(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, Rc(null, r), r = t.child, i = e.child.memoizedState, i === null ? i = Yc(n) : (a = i.cachePool, a === null ? a = Ka() : (s = ka._currentValue, a = a.parent === s ? a : {
			parent: s,
			pool: s
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: a
		}), r.memoizedState = i, r.childLanes = Xc(e, o, n), t.memoizedState = Jc, Rc(e.child, r)) : (jo(t), n = e.child, e = n.sibling, n = Mi(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function Qc(e, t) {
		return t = $c({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function $c(e, t) {
		return e = Ai(22, e, null, t), e.lanes = 0, e;
	}
	function el(e, t, n) {
		return lo(t, e.child, null, n), e = Qc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function tl(e, t, n, r, i, a, s, c) {
		if (n) return t.flags & 256 ? (jo(t), t.flags &= -257, el(e, t, c)) : t.memoizedState === null ? (Po(), a = i.fallback, s = t.mode, i = $c({
			mode: "visible",
			children: i.children
		}, s), a = Fi(a, s, c, null), a.flags |= 2, i.return = t, a.return = t, i.sibling = a, t.child = i, lo(t, e.child, null, c), i = t.child, i.memoizedState = Yc(c), i.childLanes = Xc(e, r, c), t.memoizedState = Jc, Rc(null, i)) : (Po(), t.child = e.child, t.flags |= 128, null);
		if (jo(t), sm(a)) {
			if (r = a.nextSibling && a.nextSibling.dataset, r) var l = r.dgst;
			return r = l, r !== "" && (i = Error(o(419)), i.stack = "", i.digest = r, fa({
				value: i,
				source: null,
				stack: null
			})), el(e, t, c);
		}
		if (Mc || ba(e, t, c, !1), r = (c & e.childLanes) !== 0, Mc || r) {
			if (wo.current !== null) return el(e, t, c);
			if (r = q, r !== null && (i = mt(r, c), i !== 0 && i !== s.retryLane)) throw s.retryLane = i, Ti(e, i), Pd(r, e, i), jc;
			return om(a) || Kd(), el(e, t, c);
		}
		return om(a) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, na = lm(a.nextSibling), ta = t, H = !0, ra = null, ia = !1, e !== null && ea(t, e), t = Qc(t, i.children), t.flags |= 0x8001000, t);
	}
	function nl(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), va(e.return, t, n);
	}
	function rl(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && zo(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function il(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function al(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function ol(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = Io.current;
		if (t.flags & 128) return Lo(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, Lo(t, o), i === "backwards" && e !== null ? (al(e), Nc(e, t, r, n), al(e)) : Nc(e, t, r, n), r = H ? Wi : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && nl(e, n, t);
			else if (e.tag === 19) nl(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break e;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "backwards":
				n = rl(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, al(t)), il(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && zo(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				il(t, !0, n, null, a, r);
				break;
			case "together":
				il(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: n = rl(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), il(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function sl(e, t, n) {
		var r = t.pendingProps;
		return ga(t, t.type, r.value), Nc(e, t, r.children, n), t.child;
	}
	function cl(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), od |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (ba(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(o(153));
		if (t.child !== null) {
			for (e = t.child, n = Mi(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Mi(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function ll(e, t) {
		return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && xa(e)));
	}
	function ul(e, t, n) {
		switch (t.tag) {
			case 3:
				Ce(t, t.stateNode.containerInfo), ga(t, ka, e.memoizedState.cache), ua();
				break;
			case 27:
			case 5:
				Te(t);
				break;
			case 4:
				Ce(t, t.stateNode.containerInfo);
				break;
			case 10:
				ga(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, Mo(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) {
					if (r.dehydrated !== null) return jo(t), t.flags |= 128, null;
					r = ba(e, t, n, !1);
					var i = t.child.childLanes;
					return r || (n & i) !== 0 ? Zc(e, t, n) : (jo(t), e = cl(e, t, n), e === null ? null : e.sibling);
				}
				jo(t);
				break;
			case 19:
				if (t.flags & 128) return ol(e, t, n);
				if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (ba(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return ol(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Lo(t, Io.current), r) break;
				return null;
			case 22: return t.lanes = 0, Lc(e, t, n, t.pendingProps);
			case 24: ga(t, ka, e.memoizedState.cache);
		}
		return cl(e, t, n);
	}
	function dl(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) Mc = !0;
			else {
				if (!ll(e, n) && !(t.flags & 128)) return Mc = !1, ul(e, t, n);
				Mc = !!(e.flags & 131072);
			}
		} else Mc = !1, H && t.flags & 1048576 && Zi(t, Wi, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = $a(t.elementType), t.type = e, typeof e == "function") ji(e) ? (r = xc(e, r), t.tag = 1, t = Kc(null, t, e, r, n)) : (t.tag = 0, t = Wc(null, t, e, r, n));
					else {
						if (e != null) {
							var i = e.$$typeof;
							if (i === oe) {
								t.tag = 11, t = Pc(null, t, e, r, n);
								break e;
							}
							if (i === k) {
								t.tag = 14, t = Fc(null, t, e, r, n);
								break e;
							}
							if (i === O) {
								t.tag = 10, t.type = e, t = sl(null, t, n);
								break e;
							}
						}
						throw t = pe(e) || e, Error(o(306, t, ""));
					}
				}
				return t;
			case 0: return Wc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, i = xc(r, t.pendingProps), Kc(e, t, r, i, n);
			case 3:
				e: {
					if (Ce(t, t.stateNode.containerInfo), e === null) throw Error(o(387));
					r = t.pendingProps;
					var a = t.memoizedState;
					i = a.element, mo(e, t), xo(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, ga(t, ka, r), r !== a.cache && ya(t, [ka], n, !0), bo(), r = s.element, a.isDehydrated) {
						if (a = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = a, t.memoizedState = a, t.flags & 256) {
							t = qc(e, t, r, n);
							break e;
						}
						if (r !== i) {
							i = Bi(Error(o(424)), t), fa(i), t = qc(e, t, r, n);
							break e;
						}
						for (e = t.stateNode.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, na = lm(e.firstChild), ta = t, H = !0, ra = null, ia = !0, n = uo(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
					} else {
						if (ua(), r === i) {
							t = cl(e, t, n);
							break e;
						}
						Nc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return Uc(e, t), e === null ? (n = Nm(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : H || (t.stateNode = fp(t.type, t.pendingProps, xe.current, t)) : t.memoizedState = Nm(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return Te(t), e === null && H && (r = t.stateNode = hm(t.type, t.pendingProps, xe.current), ta = t, ia = !0, i = na, Sp(t.type) ? (um = i, na = lm(r.firstChild)) : na = i), Nc(e, t, t.pendingProps.children, n), Uc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && H && ((i = r = na) && (r = rm(r, t.type, t.pendingProps, ia), r === null ? i = !1 : (t.stateNode = r, ta = t, na = lm(r.firstChild), ia = !1, i = !0)), i || oa(t)), Te(t), i = t.type, a = t.pendingProps, s = e === null ? null : e.memoizedProps, r = a.children, pp(i, a) ? r = null : s !== null && pp(i, s) && (t.flags |= 32), t.memoizedState !== null && (i = Zo(e, t, es, null, null, n), sh._currentValue = i), Uc(e, t), Nc(e, t, r, n), t.child;
			case 6: return e === null && H && ((e = n = na) && (n = im(n, t.pendingProps, ia), n === null ? e = !1 : (t.stateNode = n, ta = t, na = null, e = !0)), e || oa(t)), null;
			case 13: return Zc(e, t, n);
			case 4: return Ce(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = lo(t, null, r, n) : Nc(e, t, r, n), t.child;
			case 11: return Pc(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, Uc(e, t), Nc(e, t, r, n), t.child;
			case 8:
			case 12: return Nc(e, t, t.pendingProps.children, n), t.child;
			case 10: return sl(e, t, n);
			case 9: return i = t.type._context, r = t.pendingProps.children, Sa(t), i = Ca(i), r = r(i), t.flags |= 1, Nc(e, t, r, n), t.child;
			case 14: return Fc(e, t, t.type, t.pendingProps, n);
			case 15: return Ic(e, t, t.type, t.pendingProps, n);
			case 19: return ol(e, t, n);
			case 31: return Hc(e, t, n);
			case 22: return Lc(e, t, n, t.pendingProps);
			case 24: return Sa(t), r = Ca(ka), e === null ? (i = Wa(), i === null && (i = q, a = Aa(), i.pooledCache = a, a.refCount++, a !== null && (i.pooledCacheLanes |= n), i = a), t.memoizedState = {
				parent: r,
				cache: i
			}, po(t), ga(t, ka, i)) : ((e.lanes & n) !== 0 && (mo(e, t), xo(t, null, null, n), bo()), i = e.memoizedState, a = t.memoizedState, i.parent === r ? (r = a.cache, ga(t, ka, r), r !== i.cache && ya(t, [ka], n, !0)) : (i = {
				parent: r,
				cache: r
			}, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), ga(t, ka, r))), Nc(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), r = t.pendingProps, r.name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : H && Qi(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : Uc(e, t), Nc(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(o(156, t.tag));
	}
	function fl(e) {
		e.flags |= 4;
	}
	function pl(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? Jm(t, r) : Jm(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (Ud()) e.flags |= 8192;
				else throw eo = Xa, Ja;
			}
		} else e.flags &= -16777217;
	}
	function ml(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Ym(t)) {
			if (Ud()) e.flags |= 8192;
			else throw eo = Xa, Ja;
		}
	}
	function hl(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : ct(), e.lanes |= t, ud |= t);
	}
	function gl(e, t) {
		if (!H) switch (e.tailMode) {
			case "visible": break;
			case "collapsed":
				for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
				break;
			default:
				for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
		}
	}
	function _l(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function vl(e, t, n) {
		var r = t.pendingProps;
		switch ($i(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return _l(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), _a(ka), we(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (la(t) ? fl(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, da())), _l(t), null;
			case 26:
				var i = t.type, a = t.memoizedState;
				return e === null ? (fl(t), a === null ? (_l(t), pl(t, i, null, r, n)) : (_l(t), ml(t, a))) : a ? a === e.memoizedState ? (_l(t), t.flags &= -16777217) : (fl(t), _l(t), ml(t, a)) : (e = e.memoizedProps, e !== r && fl(t), _l(t), pl(t, i, e, r, n)), null;
			case 27:
				if (Ee(t), n = xe.current, i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && fl(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(o(166));
						return _l(t), t.subtreeFlags &= -33554433, null;
					}
					e = ye.current, la(t) ? sa(t, e) : (e = hm(i, r, n), t.stateNode = e, fl(t));
				}
				return _l(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (Ee(t), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && fl(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(o(166));
						return _l(t), t.subtreeFlags &= -33554433, null;
					}
					if (a = ye.current, la(t)) sa(t, a);
					else {
						var s = lp(xe.current);
						switch (a) {
							case 1:
								a = s.createElementNS("http://www.w3.org/2000/svg", i);
								break;
							case 2:
								a = s.createElementNS("http://www.w3.org/1998/Math/MathML", i);
								break;
							default: switch (i) {
								case "svg":
									a = s.createElementNS("http://www.w3.org/2000/svg", i);
									break;
								case "math":
									a = s.createElementNS("http://www.w3.org/1998/Math/MathML", i);
									break;
								case "script":
									a = s.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild);
									break;
								case "select":
									a = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? a.multiple = !0 : r.size && (a.size = r.size);
									break;
								default: a = typeof r.is == "string" ? s.createElement(i, { is: r.is }) : s.createElement(i);
							}
						}
						a[bt] = t, a[xt] = r;
						e: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) a.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break e;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						switch (t.stateNode = a, np(a, i, r), i) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break;
							case "img":
								r = !0;
								break;
							default: r = !1;
						}
						r && fl(t);
					}
				}
				return _l(t), t.subtreeFlags &= -33554433, pl(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && fl(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(o(166));
					if (e = xe.current, la(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, i = ta, i !== null) switch (i.tag) {
							case 27:
							case 5: r = i.memoizedProps;
						}
						e[bt] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || ep(e.nodeValue, n)), e || oa(t, !0);
					} else e = lp(e).createTextNode(r), e[bt] = t, t.stateNode = e;
				}
				return _l(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = la(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(o(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(o(557));
							e[bt] = t;
						} else ua(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						_l(t), e = !1;
					} else n = da(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (Fo(t), t) : (Fo(t), null);
					if (t.flags & 128) throw Error(o(558));
				}
				return _l(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (i = la(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!i) throw Error(o(318));
							if (i = t.memoizedState, i = i === null ? null : i.dehydrated, !i) throw Error(o(317));
							i[bt] = t;
						} else ua(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						_l(t), i = !1;
					} else i = da(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
					if (!i) return t.flags & 256 ? (Fo(t), t) : (Fo(t), null);
				}
				return Fo(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, i = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (i = r.alternate.memoizedState.cachePool.pool), a = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (a = r.memoizedState.cachePool.pool), a !== i && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), hl(t, t.updateQueue), _l(t), null);
			case 4: return we(), e === null && Wf(t.stateNode.containerInfo), t.flags |= 67108864, _l(t), null;
			case 10: return _a(t.type), _l(t), null;
			case 19:
				if (Ro(t), r = t.memoizedState, r === null) return _l(t), null;
				if (i = !!(t.flags & 128), a = r.rendering, a === null) {
					if (i) gl(r, !1);
					else {
						if (ad !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (a = zo(e), a !== null) {
								for (t.flags |= 128, gl(r, !1), e = a.updateQueue, t.updateQueue = e, hl(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) Ni(n, e), n = n.sibling;
								return Lo(t, Io.current & 1 | 2), H && Xi(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && ze() > gd && (t.flags |= 128, i = !0, gl(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!i) {
						if (e = zo(a), e !== null) {
							if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, hl(t, e), gl(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !a.alternate && !H) return _l(t), null;
						} else 2 * ze() - r.renderingStartTime > gd && n !== 536870912 && (t.flags |= 128, i = !0, gl(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (a.sibling = t.child, t.child = a) : (e = r.last, e === null ? t.child = a : e.sibling = a, r.last = a);
				}
				if (r.tail !== null) {
					e = r.tail;
					e: {
						for (n = e; n !== null;) {
							if (n.alternate !== null) {
								n = !1;
								break e;
							}
							n = n.sibling;
						}
						n = !0;
					}
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = ze(), e.sibling = null, a = Io.current, a = i ? a & 1 | 2 : a & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || H ? Lo(t, a) : (n = a, R(ko, t), R(Io, n), Ao === null && (Ao = t)), H && Xi(t, r.treeForkCount), e;
				}
				return _l(t), null;
			case 22:
			case 23: return Fo(t), Oo(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (_l(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : _l(t), n = t.updateQueue, n !== null && hl(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && L(Ua), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), _a(ka), _l(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, _l(t), null;
		}
		throw Error(o(156, t.tag));
	}
	function yl(e, t) {
		switch ($i(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return _a(ka), we(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return Ee(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (Fo(t), t.alternate === null) throw Error(o(340));
					ua();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (Fo(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(o(340));
					ua();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return Ro(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return we(), null;
			case 10: return _a(t.type), null;
			case 22:
			case 23: return Fo(t), Oo(), e !== null && L(Ua), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return _a(ka), null;
			default: return null;
		}
	}
	function bl(e, t) {
		switch ($i(t), t.tag) {
			case 3:
				_a(ka), we();
				break;
			case 26:
			case 27:
			case 5:
				Ee(t);
				break;
			case 4:
				we();
				break;
			case 31:
				t.memoizedState !== null && Fo(t);
				break;
			case 13:
				Fo(t);
				break;
			case 19:
				Ro(t);
				break;
			case 10:
				_a(t.type);
				break;
			case 22:
			case 23:
				Fo(t), Oo(), e !== null && L(Ua);
				break;
			case 24: _a(ka);
		}
	}
	function xl(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function Sl(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								Z(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function Cl(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				Co(t, n);
			} catch (t) {
				Z(e, e.return, t);
			}
		}
	}
	function wl(e, t, n) {
		n.props = xc(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Z(e, t, n);
		}
	}
	function Tl(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						var i = e.stateNode, a = hi(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = Pp(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new Fp(e);
							m(e.child, !1, Qp, o, void 0, void 0), e.stateNode = o;
						}
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			Z(e, t, n);
		}
	}
	function El(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				Z(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				Z(e, t, n);
			}
			else n.current = null;
		}
	}
	function Dl(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) em(e.stateNode, t[n]);
	}
	function Ol(e) {
		for (var t = e.return; t !== null && (jl(t) && em(e.stateNode, t.stateNode), !Al(t));) t = t.return;
	}
	function kl(e) {
		for (var t = e.return; t !== null && (jl(t) && tm(e.stateNode, t.stateNode), !Al(t));) t = t.return;
	}
	function Al(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function jl(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function Ml(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function Nl(e, t, n) {
		try {
			var r = e.stateNode;
			ip(r, e.type, n, t), r[xt] = t;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function Pl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Sp(e.type) || e.tag === 4;
	}
	function Fl(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Pl(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Sp(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Il(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(i), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = gn)), Dl(e, r), V = !0;
		else if (i !== 4 && (i === 27 && (Dl(e, r), r = null, Sp(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null)) for (Il(e, t, n, r), e = e.sibling; e !== null;) Il(e, t, n, r), e = e.sibling;
	}
	function Ll(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), Dl(e, r), V = !0;
		else if (i !== 4 && (i === 27 && (Dl(e, r), r = null, Sp(e.type) && (n = e.stateNode)), e = e.child, e !== null)) for (Ll(e, t, n, r), e = e.sibling; e !== null;) Ll(e, t, n, r), e = e.sibling;
	}
	function Rl(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			np(t, r, n), t[bt] = e, t[xt] = n;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	var zl = !1, Bl = null;
	function Vl(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (zl = !0);
	}
	var Hl = null;
	function Ul() {
		var e = Hl;
		return Hl = null, e;
	}
	var Wl = 0;
	function Gl(e, t, n, r, i) {
		return Wl = 0, Kl(e.child, t, n, r, i);
	}
	function Kl(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = Op(o);
					r.push(s), s.view && (a = !0);
				} else a || Op(o).view && (a = !0);
				zl = !0, Tp(o, Wl === 0 ? t : t + "_" + Wl, n), Wl++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || Kl(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function ql(e, t) {
		for (; e !== null;) e.tag === 5 ? Ep(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || ql(e.child, t), e = e.sibling;
	}
	function Jl(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (Jl(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(o(544));
				var n = t.name;
				t = _i(t.default, t.share), t !== "none" && (Gl(e, n, t, null, !1) || ql(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function Yl(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = hi(r, n), a = _i(r.default, n.paired ? r.share : r.enter);
			a === "none" ? Jl(e) : Gl(e, i, a, null, !1) ? (Jl(e), n.paired || t || Nd(e, r.onEnter)) : ql(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Yl(e, t), e = e.sibling;
		else Jl(e);
	}
	function Xl(e) {
		if (Bl !== null && Bl.size !== 0) {
			var t = Bl;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = _i(n.default, n.share);
								if (a !== "none" && (Gl(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, Nd(e, n.onShare)) : ql(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					Xl(e);
				}
				e = e.sibling;
			}
		}
	}
	function Zl(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = hi(t, e.stateNode), r = Bl === null ? void 0 : Bl.get(n), i = _i(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (Gl(e, n, i, null, !1) ? r === void 0 ? Nd(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, Bl.delete(n), Nd(e, t.onShare)) : ql(e.child, !1)), Bl !== null && Xl(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Zl(e), e = e.sibling;
		else Bl !== null && Xl(e);
	}
	function Ql(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = hi(t, e.stateNode);
				t = _i(t.default, t.update), e.flags &= -5, t !== "none" && Gl(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && Ql(e);
			e = e.sibling;
		}
	}
	function $l(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, ql(e.child, !1));
				}
				$l(e);
			}
			e = e.sibling;
		}
	}
	function eu(e) {
		if (e.tag === 30) e.stateNode.paired = null, ql(e.child, !1), $l(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) eu(e), e = e.sibling;
		else $l(e);
	}
	function tu(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? ql(e.child, !1) : e.subtreeFlags & 33554432 && tu(e), e = e.sibling;
	}
	function nu(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && Wl < a.length) {
					var l = a[Wl], u = Op(c);
					(l.view || u.view) && (s = !0);
					var d;
					if (d = !(e.flags & 4)) {
						if (u.clip) d = !0;
						else {
							d = l.rect;
							var f = u.rect;
							d = d.y !== f.y || d.x !== f.x || d.height !== f.height || d.width !== f.width;
						}
					}
					d && (e.flags |= 4), u.abs ? u = !l.abs : (l = l.rect, u = u.rect, u = l.height !== u.height || l.width !== u.width), u && (e.flags |= 32);
				} else e.flags |= 32;
				e.flags & 4 && Tp(c, Wl === 0 ? n : n + "_" + Wl, i), s && e.flags & 4 || (Hl === null && (Hl = []), Hl.push(c, Wl === 0 ? r : r + "_" + Wl, t.memoizedProps)), Wl++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : nu(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function ru(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = hi(n, r), a = _i(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(kp);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				Wl = 0, i = nu(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || Nd(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && ru(e, t);
			e = e.sibling;
		}
	}
	var iu = !1, G = !1, au = !1, ou = !1, su = typeof WeakSet == "function" ? WeakSet : Set, cu = null, lu = !1, uu = !1, du = !1, fu = !1;
	function pu(e, t, n) {
		if (e = e.containerInfo, sp = gh, e = Gr(e), Kr(e)) {
			if ("selectionStart" in e) var r = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else e: {
				r = (r = e.ownerDocument) && r.defaultView || window;
				var i = r.getSelection && r.getSelection();
				if (i && i.rangeCount !== 0) {
					r = i.anchorNode;
					var a = i.anchorOffset, o = i.focusNode;
					i = i.focusOffset;
					try {
						r.nodeType, o.nodeType;
					} catch {
						r = null;
						break e;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					t: for (;;) {
						for (var m; f !== r || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break t;
							if (p === r && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					r = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else r = null;
			}
			r ||= {
				start: 0,
				end: 0
			};
		} else r = null;
		for (cp = {
			focusedElem: e,
			selectionRange: r
		}, gh = !1, n = (n & 335544064) === n, cu = t, t = n ? 9270 : 1024; cu !== null;) {
			if (e = cu, n && (r = e.deletions, r !== null)) for (a = 0; a < r.length; a++) n && Zl(r[a]);
			if (e.alternate === null && e.flags & 2) n && Vl(e), mu(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && Zl(r), mu(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && Vl(e), mu(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, cu = r) : (n && Ql(e), mu(n));
			}
		}
		Bl = null;
	}
	function mu(e) {
		for (; cu !== null;) {
			var t = cu, n = e, r = t.alternate, i = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (i & 1024 && r !== null) {
						n = void 0, i = r.memoizedProps, r = r.memoizedState;
						var a = t.stateNode;
						try {
							var s = xc(t.type, i);
							n = a.getSnapshotBeforeUpdate(s, r), a.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							Z(t, t.return, e);
						}
					}
					break;
				case 3:
					if (i & 1024) {
						if (r = t.stateNode.containerInfo, n = r.nodeType, n === 9) nm(r);
						else if (n === 1) switch (r.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								nm(r);
								break;
							default: r.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				case 30:
					n && r !== null && (n = hi(r.memoizedProps, r.stateNode), i = t.memoizedProps, i = _i(i.default, i.update), i !== "none" && Gl(r, n, i, r.memoizedState = [], !0));
					break;
				default: if (i & 1024) throw Error(o(163));
			}
			if (r = t.sibling, r !== null) {
				r.return = t.return, cu = r;
				break;
			}
			cu = t.return;
		}
	}
	function hu(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				Fu(e, n), r & 4 && xl(5, n);
				break;
			case 1:
				if (Fu(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						Z(n, n.return, e);
					}
					else {
						var i = xc(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							Z(n, n.return, e);
						}
					}
				}
				r & 64 && Cl(n), r & 512 && Tl(n, n.return);
				break;
			case 3:
				if (Fu(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						Co(e, t);
					} catch (e) {
						Z(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && Rl(n);
			case 26:
			case 5:
				Fu(e, n), t === null && r & 4 && Ml(n), r & 512 && Tl(n, n.return);
				break;
			case 12:
				Fu(e, n);
				break;
			case 31:
				Fu(e, n), r & 4 && wu(e, n);
				break;
			case 13:
				Fu(e, n), r & 4 && Tu(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = _f.bind(null, n), cm(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || iu, !r) {
					var a = t !== null && t.memoizedState !== null || G;
					t = iu, i = G, iu = r, (G = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), Lu(e, n, r)) : Fu(e, n), iu = t, G = i;
				}
				break;
			case 30:
				Fu(e, n), r & 512 && Tl(n, n.return);
				break;
			case 7: r & 512 && Tl(n, n.return);
			default: Fu(e, n);
		}
	}
	function gu(e, t) {
		for (e = e.child; e !== null;) _u(e, t), e = e.sibling;
	}
	function _u(e, t) {
		switch (e.tag) {
			case 5:
			case 26:
				try {
					var n = e.stateNode;
					if (t) {
						var r = n.style;
						typeof r.setProperty == "function" ? r.setProperty("display", "none", "important") : r.display = "none";
					} else {
						var i = e.stateNode, a = e.memoizedProps.style, o = a != null && a.hasOwnProperty("display") ? a.display : null;
						i.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
					}
				} catch (t) {
					Z(e, e.return, t);
				}
				vu(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, V = !0;
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? wp(s, !0) : wp(e.stateNode, !1);
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && gu(e, t);
				break;
			default: gu(e, t);
		}
	}
	function vu(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			e: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						_u(n, r);
						break e;
					case 22:
						n.memoizedState === null && vu(n, r);
						break e;
					default: vu(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function yu(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, yu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && kt(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var bu = null, xu = !1;
	function Su(e, t, n) {
		for (n = n.child; n !== null;) Cu(e, t, n), n = n.sibling;
	}
	function Cu(e, t, n) {
		if (Je && typeof Je.onCommitFiberUnmount == "function") try {
			Je.onCommitFiberUnmount(B, n);
		} catch {}
		switch (n.tag) {
			case 26:
				G || El(n, t), Su(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !G && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				G || El(n, t), kl(n);
				var r = bu, i = xu;
				Sp(n.type) && (bu = n.stateNode, xu = !1), Su(e, t, n), gm(n.stateNode, n.type, n.memoizedProps), bu = r, xu = i;
				break;
			case 5: G || El(n, t), kl(n);
			case 6:
				if (n.tag === 6 && kl(n), r = bu, i = xu, bu = null, Su(e, t, n), bu = r, xu = i, bu !== null) {
					if (xu) try {
						(bu.nodeType === 9 ? bu.body : bu.nodeName === "HTML" ? bu.ownerDocument.body : bu).removeChild(n.stateNode), V = !0;
					} catch (e) {
						Z(n, t, e);
					}
					else try {
						bu.removeChild(n.stateNode), V = !0;
					} catch (e) {
						Z(n, t, e);
					}
				}
				break;
			case 18:
				bu !== null && (xu ? (e = bu, Cp(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Hh(e)) : Cp(bu, n.stateNode));
				break;
			case 4:
				r = bu, i = xu, bu = n.stateNode.containerInfo, xu = !0, Su(e, t, n), bu = r, xu = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Sl(2, n, t), G || Sl(4, n, t), Su(e, t, n);
				break;
			case 1:
				G || (El(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && wl(n, t, r)), Su(e, t, n);
				break;
			case 21:
				Su(e, t, n);
				break;
			case 22:
				G = (r = G) || n.memoizedState !== null, Su(e, t, n), G = r;
				break;
			case 30:
				El(n, t), Su(e, t, n);
				break;
			case 7:
				G || El(n, t), Su(e, t, n);
				break;
			default: Su(e, t, n);
		}
	}
	function wu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Hh(e);
			} catch (e) {
				Z(t, t.return, e);
			}
		}
	}
	function Tu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Hh(e);
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function Eu(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new su()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new su()), t;
			default: throw Error(o(435, e.tag));
		}
	}
	function Du(e, t) {
		var n = Eu(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = vf.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function Ou(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var i = 0; i < r.length; i++) {
			var a = r[i], s = e, c = t, l = c;
			e: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (Sp(l.type)) {
							bu = l.stateNode, xu = !1;
							break e;
						}
						break;
					case 5:
						bu = l.stateNode, xu = !1;
						break e;
					case 3:
					case 4:
						bu = l.stateNode.containerInfo, xu = !0;
						break e;
				}
				l = l.return;
			}
			if (bu === null) throw Error(o(160));
			Cu(s, c, a), bu = null, xu = !1, s = a.alternate, s !== null && (s.return = null), a.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) Au(t, e, n), t = t.sibling;
	}
	var ku = null;
	function Au(e, t, n) {
		var r = e.alternate, i = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (i & 4 && (r = e.updateQueue, r = r === null ? null : r.events, r !== null)) for (var a = 0; a < r.length; a++) {
					var s = r[a];
					s.ref.impl = s.nextImpl;
				}
				Ou(t, e, n), ju(e), i & 4 && (Sl(3, e, e.return), xl(3, e), Sl(5, e, e.return));
				break;
			case 1:
				Ou(t, e, n), ju(e), i & 512 && (G || r === null || El(r, r.return)), i & 64 && iu && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
				break;
			case 26:
				if (a = ku, Ou(t, e, n), ju(e), i & 512 && (G || r === null || El(r, r.return)), i & 4) {
					if (i = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (iu) e.stateNode = fp(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									e: {
										t = e.type, n = e.memoizedProps, i = a.ownerDocument || a;
										t: switch (t) {
											case "title":
												r = i.getElementsByTagName("title")[0], (!r || r[Dt] || r[bt] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = i.createElement(t), i.head.insertBefore(r, i.querySelector("head > title"))), np(r, t, n), r[bt] = e, Pt(r), t = r;
												break e;
											case "link":
												if (a = Gm("link", "href", i).get(t + (n.href || ""))) {
													for (s = 0; s < a.length; s++) if (r = a[s], r.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														a.splice(s, 1);
														break t;
													}
												}
												r = i.createElement(t), np(r, t, n), i.head.appendChild(r);
												break;
											case "meta":
												if (a = Gm("meta", "content", i).get(t + (n.content || ""))) {
													for (s = 0; s < a.length; s++) if (r = a[s], r.getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														a.splice(s, 1);
														break t;
													}
												}
												r = i.createElement(t), np(r, t, n), i.head.appendChild(r);
												break;
											default: throw Error(o(468, t));
										}
										r[bt] = e, Pt(r), t = r;
									}
									e.stateNode = t;
								}
							} else iu || Km(a, e.type, e.stateNode);
						} else e.stateNode = Bm(a, n, e.memoizedProps);
					} else i === n ? n === null && e.stateNode !== null && Nl(e, e.memoizedProps, r.memoizedProps) : (i === null ? (t = r.stateNode, t === null || G || t.parentNode.removeChild(t)) : i.count--, n === null ? iu || Km(a, e.type, e.stateNode) : Bm(a, n, e.memoizedProps));
				}
				break;
			case 27:
				Ou(t, e, n), ju(e), i & 512 && (G || r === null || El(r, r.return)), r !== null && i & 4 && Nl(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (a = au, au = !1, Ou(t, e, n), au = a, ju(e), i & 512 && (G || r === null || El(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						cn(t, ""), V = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				i & 4 && e.stateNode != null && (t = e.memoizedProps, Nl(e, t, r === null ? t : r.memoizedProps)), i & 1024 && (ou = !0);
				break;
			case 6:
				if (Ou(t, e, n), ju(e), i & 4) {
					if (e.stateNode === null) throw Error(o(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, V = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				break;
			case 3:
				if (V = !1, Wm = null, a = ku, ku = bm(t.containerInfo), Ou(t, e, n), ku = a, ju(e), i & 4 && r !== null && r.memoizedState.isDehydrated) try {
					Hh(t.containerInfo);
				} catch (t) {
					Z(e, e.return, t);
				}
				ou && (ou = !1, Mu(e)), V = !1;
				break;
			case 4:
				i = au, au = iu, r = Wt(), a = ku, ku = bm(e.stateNode.containerInfo), Ou(t, e, n), ju(e), ku = a, V && uu && (du = !0), V = r, au = i;
				break;
			case 12:
				Ou(t, e, n), ju(e);
				break;
			case 31:
				Ou(t, e, n), ju(e), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Du(e, t)));
				break;
			case 13:
				Ou(t, e, n), ju(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (md = ze()), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Du(e, t)));
				break;
			case 22:
				a = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = iu, l = G, u = au;
				iu = c || a, au = u || a, G = l || s, Ou(t, e, n), G = l, au = u, iu = c, ju(e), i & 8192 && (t = e.stateNode, t._visibility = a ? t._visibility & -2 : t._visibility | 1, !a || r === null || s || iu || G || (t = s || G, n = iu, r = G, iu = a || iu, G = t, Iu(e, 2), iu = n, G = r), !a && au || gu(e, a)), i & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, Du(e, n))));
				break;
			case 19:
				Ou(t, e, n), ju(e), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Du(e, t)));
				break;
			case 30:
				i & 512 && (G || r === null || El(r, r.return)), i = Wt(), a = uu, s = (n & 335544064) === n, c = e.memoizedProps, uu = s && _i(c.default, c.update) !== "none", Ou(t, e, n), ju(e), s && r !== null && V && (e.flags |= 4), uu = a, V = i;
				break;
			case 21: break;
			case 7: i & 512 && (G || r === null || El(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: Ou(t, e, n), ju(e);
		}
	}
	function ju(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (Pl(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var i = e.return; i !== null;) {
					if (jl(i)) {
						var a = i.stateNode;
						r === null ? r = [a] : r.push(a);
					}
					if (Al(i)) break;
					i = i.return;
				}
				var s = r;
				if (n == null) throw Error(o(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						Ll(e, Fl(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (cn(l, ""), n.flags &= -33), Ll(e, Fl(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						Il(e, Fl(e), u, s);
						break;
					default: throw Error(o(161));
				}
			} catch (t) {
				Z(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function Mu(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			Mu(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, gh = !0, t.reset(), gh = !1), e = e.sibling;
		}
	}
	function Nu(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) Pu(t, e), t = t.sibling;
		else ru(t, !1);
	}
	function Pu(e, t) {
		var n = e.alternate;
		if (n === null) Yl(e, !1);
		else switch (e.tag) {
			case 3:
				if (fu = lu = !1, Ul(), Nu(t, e), !lu && !du) {
					if (e = Hl, e !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						Ep(n, e[r + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(" + i + ")"
						});
					}
					e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate({
						opacity: [0, 0],
						pointerEvents: ["none", "none"]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition-group(root)"
					}), e.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition"
					})), fu = !0;
				}
				Hl = null;
				break;
			case 5:
				Nu(t, e);
				break;
			case 4:
				r = lu, lu = !1, Nu(t, e), lu && (du = !0), lu = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? Nu(t, e) : Yl(e, !1));
				break;
			case 30:
				r = lu, i = Ul(), lu = !1, Nu(t, e), lu && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = hi(a, o), o = hi(n.memoizedProps, o);
				var s = _i(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, Wl = 0, t = nu(e, n, t, o, s, a, !0), Wl !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (Nd(e, e.memoizedProps.onUpdate), Hl = i) : i !== null && (i.push.apply(i, Hl), Hl = i), lu = e.flags & 32 ? !0 : r;
				break;
			default: Nu(t, e);
		}
	}
	function Fu(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) hu(e, t.alternate, t), t = t.sibling;
	}
	function Iu(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Sl(4, n, n.return), Iu(n, r);
					break;
				case 1:
					El(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && wl(n, n.return, i), Iu(n, r);
					break;
				case 27: r & 2 && gm(n.stateNode, n.type, n.memoizedProps);
				case 5:
					El(n, n.return), n.tag !== 5 && n.tag !== 27 || kl(n), Iu(n, r);
					break;
				case 6:
					kl(n);
					break;
				case 26:
					El(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || G || i.parentNode.removeChild(i), Iu(n, r);
					break;
				case 22:
					n.memoizedState === null && Iu(n, r);
					break;
				case 30:
					El(n, n.return), Iu(n, r);
					break;
				case 7: El(n, n.return);
				default: Iu(n, r);
			}
			e = e.sibling;
		}
	}
	function Lu(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Lu(i, a, n), xl(4, a);
					break;
				case 1:
					if (Lu(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Z(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) So(l[i], c);
						} catch (e) {
							Z(r, r.return, e);
						}
					}
					s && o & 64 && Cl(a), Tl(a, a.return);
					break;
				case 27: n & 2 && Rl(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || Ol(a), Lu(i, a, n), s && r === null && o & 4 && Ml(a), Tl(a, a.return);
					break;
				case 6:
					Ol(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || iu || Km(bm(c.ownerDocument), a.type, c), Lu(i, a, n), s && r === null && o & 4 && Ml(a), Tl(a, a.return);
					break;
				case 12:
					Lu(i, a, n);
					break;
				case 31:
					Lu(i, a, n), s && o & 4 && wu(i, a);
					break;
				case 13:
					Lu(i, a, n), s && o & 4 && Tu(i, a);
					break;
				case 22:
					a.memoizedState === null && Lu(i, a, n), Tl(a, a.return);
					break;
				case 30:
					Lu(i, a, n), Tl(a, a.return);
					break;
				case 7: Tl(a, a.return);
				default: Lu(i, a, n);
			}
			t = t.sibling;
		}
	}
	function Ru(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && ja(n));
	}
	function zu(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ja(e));
	}
	function Bu(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) Vu(e, t, n, r), t = t.sibling;
		else i && tu(t);
	}
	function Vu(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && eu(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Bu(e, t, n, r), a & 2048 && xl(9, t);
				break;
			case 1:
				Bu(e, t, n, r);
				break;
			case 3:
				Bu(e, t, n, r), i && fu && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== a && (t.refCount++, a != null && ja(a)));
				break;
			case 12:
				if (a & 2048) {
					Bu(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						Z(t, t.return, e);
					}
				} else Bu(e, t, n, r);
				break;
			case 31:
			case 13:
				Bu(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && eu(t), o._visibility & 2 ? Bu(e, t, n, r) : (o._visibility |= 2, Hu(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))) : (i && s !== null && s.memoizedState === null && eu(s), o._visibility & 2 ? Bu(e, t, n, r) : Uu(e, t)), a & 2048 && Ru(s, t);
				break;
			case 24:
				Bu(e, t, n, r), a & 2048 && zu(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate, a !== null && (ql(a.child, !0), ql(t.child, !0))), Bu(e, t, n, r);
				break;
			default: Bu(e, t, n, r);
		}
	}
	function Hu(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Hu(a, o, s, c, i), xl(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Hu(a, o, s, c, i)) : u._visibility & 2 ? Hu(a, o, s, c, i) : Uu(a, o), i && l & 2048 && Ru(o.alternate, o);
					break;
				case 24:
					Hu(a, o, s, c, i), i && l & 2048 && zu(o.alternate, o);
					break;
				default: Hu(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function Uu(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					Uu(n, r), i & 2048 && Ru(r.alternate, r);
					break;
				case 24:
					Uu(n, r), i & 2048 && zu(r.alternate, r);
					break;
				default: Uu(n, r);
			}
			t = t.sibling;
		}
	}
	var Wu = 8192;
	function Gu(e, t, n) {
		if (e.subtreeFlags & Wu) for (e = e.child; e !== null;) Ku(e, t, n), e = e.sibling;
	}
	function Ku(e, t, n) {
		switch (e.tag) {
			case 26:
				Gu(e, t, n), e.flags & Wu && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && Zm(n, e)) : Qm(n, ku, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				Gu(e, t, n), e.flags & Wu && (e = e.stateNode, (t & 335544128) === t && Zm(n, e));
				break;
			case 3:
			case 4:
				var r = ku;
				ku = bm(e.stateNode.containerInfo), Gu(e, t, n), ku = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Wu, Wu = 16777216, Gu(e, t, n), Wu = r) : Gu(e, t, n));
				break;
			case 30:
				if ((e.flags & Wu) !== 0 && (r = e.memoizedProps.name, r != null && r !== "auto")) {
					var i = e.stateNode;
					i.paired = null, Bl === null && (Bl = /* @__PURE__ */ new Map()), Bl.set(r, i);
				}
				Gu(e, t, n);
				break;
			default: Gu(e, t, n);
		}
	}
	function qu(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Ju(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				cu = r, Zu(r, e);
			}
			qu(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Yu(e), e = e.sibling;
	}
	function Yu(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Ju(e), e.flags & 2048 && Sl(9, e, e.return);
				break;
			case 3:
			case 12:
				Ju(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Xu(e)) : Ju(e);
				break;
			default: Ju(e);
		}
	}
	function Xu(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				cu = r, Zu(r, e);
			}
			qu(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					Sl(8, t, t.return), Xu(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Xu(t));
					break;
				default: Xu(t);
			}
			e = e.sibling;
		}
	}
	function Zu(e, t) {
		for (; cu !== null;) {
			var n = cu;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Sl(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: ja(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, cu = r;
			else for (n = e; cu !== null;) {
				r = cu;
				var i = r.sibling, a = r.return;
				if (yu(r), r === n) {
					cu = null;
					break;
				}
				if (i !== null) {
					i.return = a, cu = i;
					break;
				}
				cu = a;
			}
		}
	}
	var Qu = {
		getCacheForType: function(e) {
			var t = Ca(ka), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return Ca(ka).controller.signal;
		}
	}, $u = typeof WeakMap == "function" ? WeakMap : Map, K = 0, q = null, J = null, Y = 0, X = 0, ed = null, td = !1, nd = !1, rd = !1, id = 0, ad = 0, od = 0, sd = 0, cd = 0, ld = 0, ud = 0, dd = null, fd = null, pd = !1, md = 0, hd = 0, gd = 1e400, _d = null, vd = null, yd = 0, bd = null, xd = null, Sd = 0, Cd = 0, wd = null, Td = null, Ed = null, Dd = null, Od = null, kd = 0, Ad = null;
	function jd() {
		return K & 2 && Y !== 0 ? Y & -Y : F.T === null ? _t() : Pf();
	}
	function Md() {
		if (ld === 0) {
			if (!(Y & 536870912) || H) {
				var e = tt;
				tt <<= 1, !(tt & 3932160) && (tt = 262144), ld = e;
			} else ld = 536870912;
		}
		return e = ko.current, e !== null && (e.flags |= 32), ld;
	}
	function Nd(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = Pp(hi(e.memoizedProps, n))), Dd === null && (Dd = []), Dd.push(t.bind(null, r));
		}
	}
	function Pd(e, t, n) {
		(e === q && (X === 2 || X === 9) || e.cancelPendingCommit !== null) && (Vd(e, 0), Rd(e, Y, ld, !1)), ut(e, n), K & 2 && e === q || (e === q && (!(K & 2) && (sd |= n), ad === 4 && Rd(e, Y, ld, !1)), Ef(e));
	}
	function Fd(e, t, n) {
		if (K & 6) throw Error(o(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || at(e, t), i = r ? Yd(e, t) : qd(e, t, !0), a = r;
		do {
			if (i === 0) {
				nd && !r && Rd(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, a && !Ld(n)) i = qd(e, t, !1), a = !1;
			else {
				if (i === 2) {
					if (a = t, e.errorRecoveryDisabledLanes & a) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						e: {
							var c = e;
							i = dd;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (Vd(c, s).flags |= 256), s = qd(c, s, !1), s !== 2 && s !== 6) {
								if (rd && !l) {
									c.errorRecoveryDisabledLanes |= a, sd |= a, i = 4;
									break e;
								}
								a = fd, fd = i, a !== null && (fd === null ? fd = a : fd.push.apply(fd, a));
							}
							i = s;
						}
						if (a = !1, i !== 2) continue;
					}
				}
				if (i === 1) {
					Vd(e, 0), Rd(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, a = i, a) {
						case 0:
						case 1: throw Error(o(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							Rd(r, t, ld, !td);
							break e;
						case 2:
							fd = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(o(329));
					}
					if ((t & 62914560) === t && (i = md + 300 - ze(), 10 < i)) {
						if (Rd(r, t, ld, !td), it(r, 0, !0) !== 0) break e;
						Sd = t, r.timeoutHandle = gp(Id.bind(null, r, n, fd, _d, pd, t, ld, sd, ud, td, a, "Throttled", -0, 0), i);
						break e;
					}
					Id(r, n, fd, _d, pd, t, ld, sd, ud, td, a, null, -0, 0);
				}
				break;
			}
		} while (1);
		Ef(e);
	}
	function Id(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		e.timeoutHandle = -1;
		var m = t.subtreeFlags, h = (a & 335544064) === a;
		d = null, (h || m & 8192 || (m & 16785408) == 16785408) && (d = {
			stylesheets: null,
			count: 0,
			imgCount: 0,
			imgBytes: 0,
			suspenseyImages: [],
			waitingForImages: !0,
			waitingForViewTransition: !1,
			unsuspend: gn
		}, Bl = null, Ku(t, a, d), h && (m = d, h = e.containerInfo, h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition, h != null && (m.count++, m.waitingForViewTransition = !0, m = nh.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? md - ze() : (a & 4194048) === a ? hd - ze() : 0, m = eh(d, m), m !== null) ? (Sd = a, e.cancelPendingCommit = m(nf.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), Rd(e, a, o, !l)) : nf(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function Ld(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!zr(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function Rd(e, t, n, r) {
		t = ot(e, t), t &= ~cd, t &= ~sd, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - Xe(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && ft(e, n, t);
	}
	function zd() {
		return K & 6 ? !0 : (Df(0, !1), !1);
	}
	function Bd() {
		if (J !== null) {
			if (X === 0) var e = J.return;
			else e = J, ha = ma = null, rs(e), ro = null, io = 0, e = J;
			for (; e !== null;) bl(e.alternate, e), e = e.return;
			J = null;
		}
	}
	function Vd(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, _p(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Sd = 0, Bd(), q = e, J = n = Mi(e.current, null), Y = t, X = 0, ed = null, td = !1, nd = at(e, t), rd = !1, ud = ld = cd = sd = od = ad = 0, fd = dd = null, pd = !1, id = ot(e, t), Si(), n;
	}
	function Hd(e, t) {
		U = null, F.H = pc, t === qa || t === Ya ? (t = to(), X = 3) : t === Ja ? (t = to(), X = 4) : X = t === jc ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, ed = t, J === null && (ad = 1, Tc(e, Bi(t, e.current)));
	}
	function Ud() {
		var e = ko.current;
		return e === null ? !0 : (Y & 4194048) === Y ? Ao === null : (Y & 62914560) === Y || Y & 536870912 ? e === Ao : !1;
	}
	function Wd() {
		var e = F.H;
		return F.H = pc, e === null ? pc : e;
	}
	function Gd() {
		var e = F.A;
		return F.A = Qu, e;
	}
	function Kd() {
		ad = 4, td || (Y & 4194048) !== Y && ko.current !== null || (nd = !0), !(od & 0x7ffffff) && !(sd & 0x7ffffff) || q === null || Rd(q, Y, ld, !1);
	}
	function qd(e, t, n) {
		var r = K;
		K |= 2;
		var i = Wd(), a = Gd();
		(q !== e || Y !== t) && (_d = null, Vd(e, t)), t = !1;
		var o = ad;
		e: do
			try {
				if (X !== 0 && J !== null) {
					var s = J, c = ed;
					switch (X) {
						case 8:
							Bd(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							ko.current === null && (t = !0);
							var l = X;
							if (X = 0, ed = null, $d(e, s, c, l), n && nd) {
								o = 0;
								break e;
							}
							break;
						default: l = X, X = 0, ed = null, $d(e, s, c, l);
					}
				}
				Jd(), o = ad;
				break;
			} catch (t) {
				Hd(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, ha = ma = null, K = r, F.H = i, F.A = a, J === null && (q = null, Y = 0, Si()), o;
	}
	function Jd() {
		for (; J !== null;) Zd(J);
	}
	function Yd(e, t) {
		var n = K;
		K |= 2;
		var r = Wd(), i = Gd();
		q !== e || Y !== t ? (_d = null, gd = ze() + 500, Vd(e, t)) : nd = at(e, t);
		e: do
			try {
				if (X !== 0 && J !== null) {
					t = J;
					var a = ed;
					t: switch (X) {
						case 1:
							X = 0, ed = null, $d(e, t, a, 1);
							break;
						case 2:
						case 9:
							if (Za(a)) {
								X = 0, ed = null, Qd(t);
								break;
							}
							t = function() {
								X !== 2 && X !== 9 || q !== e || (X = 7), Ef(e);
							}, a.then(t, t);
							break e;
						case 3:
							X = 7;
							break e;
						case 4:
							X = 5;
							break e;
						case 7:
							Za(a) ? (X = 0, ed = null, Qd(t)) : (X = 0, ed = null, $d(e, t, a, 7));
							break;
						case 5:
							var s = null;
							switch (J.tag) {
								case 26: s = J.memoizedState;
								case 5:
								case 27:
									var c = J;
									if (s ? Ym(s) : c.stateNode.complete) {
										X = 0, ed = null;
										var l = c.sibling;
										if (l !== null) J = l;
										else {
											var u = c.return;
											u === null ? J = null : (J = u, ef(u));
										}
										break t;
									}
							}
							X = 0, ed = null, $d(e, t, a, 5);
							break;
						case 6:
							X = 0, ed = null, $d(e, t, a, 6);
							break;
						case 8:
							Bd(), ad = 6;
							break e;
						default: throw Error(o(462));
					}
				}
				Xd();
				break;
			} catch (t) {
				Hd(e, t);
			}
		while (1);
		return ha = ma = null, F.H = r, F.A = i, K = n, J === null ? (q = null, Y = 0, Si(), ad) : 0;
	}
	function Xd() {
		for (; J !== null && !Le();) Zd(J);
	}
	function Zd(e) {
		var t = dl(e.alternate, e, id);
		e.memoizedProps = e.pendingProps, t === null ? ef(e) : J = t;
	}
	function Qd(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = Gc(n, t, t.pendingProps, t.type, void 0, Y);
				break;
			case 11:
				t = Gc(n, t, t.pendingProps, t.type.render, t.ref, Y);
				break;
			case 5:
				rs(t);
				var r = t;
				r === ta && (H ? (ca(r), r.tag === 5 && r.stateNode != null && (na = r.stateNode)) : (ca(r), H = !0));
			default: bl(n, t), t = J = Ni(t, id), t = dl(n, t, id);
		}
		e.memoizedProps = e.pendingProps, t === null ? ef(e) : J = t;
	}
	function $d(e, t, n, r) {
		ha = ma = null, rs(t), ro = null, io = 0;
		var i = t.return;
		try {
			if (Ac(e, i, t, n, Y)) {
				ad = 1, Tc(e, Bi(n, e.current)), J = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw J = i, t;
			ad = 1, Tc(e, Bi(n, e.current)), J = null;
			return;
		}
		t.flags & 32768 ? (H || r === 1 ? e = !0 : nd || Y & 536870912 ? e = !1 : (td = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = ko.current, r !== null && r.tag === 13 && (r.flags |= 16384))), tf(t, e)) : ef(t);
	}
	function ef(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				tf(t, td);
				return;
			}
			e = t.return;
			var n = vl(t.alternate, t, id);
			if (n !== null) {
				J = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				J = t;
				return;
			}
			J = t = e;
		} while (t !== null);
		ad === 0 && (ad = 5);
	}
	function tf(e, t) {
		do {
			var n = yl(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, J = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				J = e;
				return;
			}
			J = e = n;
		} while (e !== null);
		ad = 6, J = null;
	}
	function nf(e, t, n, r, i, a, s, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			df();
		while (yd !== 0);
		if (K & 6) throw Error(o(327));
		if (t !== null) {
			if (t === e.current) throw Error(o(177));
			e === q && (J = q = null, Y = 0), xd = t, bd = e, Sd = n, wd = i, Td = r, rf(e, t, n, s, c, l, f);
		}
	}
	function rf(e, t, n, r, i, a, o) {
		var s = t.lanes | t.childLanes;
		if (Cd = s, s |= xi, dt(e, n, s, r, i, a), Dd = null, (n & 335544064) === n ? (Od = Pa(e), r = 10262) : (Od = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, yf(Ue, function() {
			return ff(), null;
		})) : (e.callbackNode = null, e.callbackPriority = 0), zl = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
			r = F.T, F.T = null, i = I.p, I.p = 2, a = K, K |= 4;
			try {
				pu(e, t, n);
			} finally {
				K = a, I.p = i, F.T = r;
			}
		}
		yd = 1, zl ? Ed = Mp(o, e.containerInfo, Od, sf, cf, of, lf, ff, af, null, null) : (sf(), cf(), lf());
	}
	function af(e) {
		yd !== 0 && (0, bd.onRecoverableError)(e, { componentStack: null });
	}
	function of() {
		yd === 3 && (yd = 0, Pu(xd, bd), yd = 4);
	}
	function sf() {
		if (yd === 1) {
			yd = 0;
			var e = bd, t = xd, n = Sd, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = F.T, F.T = null;
				var i = I.p;
				I.p = 2;
				var a = K;
				K |= 4;
				try {
					uu = du = !1, Au(t, e, n), n = cp;
					var o = Gr(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && Wr(s.ownerDocument.documentElement, s)) {
						if (c !== null && Kr(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = Ur(s, h), v = Ur(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					gh = !!sp, cp = sp = null;
				} finally {
					K = a, I.p = i, F.T = r;
				}
			}
			e.current = t, yd = 2;
		}
	}
	function cf() {
		if (yd === 2) {
			yd = 0;
			var e = bd, t = xd, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = F.T, F.T = null;
				var r = I.p;
				I.p = 2;
				var i = K;
				K |= 4;
				try {
					hu(e, t.alternate, t);
				} finally {
					K = i, I.p = r, F.T = n;
				}
			}
			yd = 3;
		}
	}
	function lf() {
		if (yd === 4 || yd === 3) {
			yd = 0;
			var e = Ed;
			Ed = null, Re();
			var t = bd, n = xd, r = Sd, i = Td, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? yd = 5 : (yd = 0, xd = bd = null, uf(t, t.pendingLanes)), a = t.pendingLanes, a === 0 && (vd = null), gt(r), n = n.stateNode, Je && typeof Je.onCommitFiberRoot == "function") try {
				Je.onCommitFiberRoot(B, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = F.T, a = I.p, I.p = 2, F.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					F.T = n, I.p = a;
				}
			}
			if (i = Dd, o = Od, Od = null, i !== null && (Dd = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) n = (0, i[c])(o), n !== void 0 && e.finished.finally(n);
			Sd & 3 && df(), Ef(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === Ad ? kd++ : (kd = 0, Ad = t) : (kd = 0, Ad = null), Df(0, !1);
		}
	}
	function uf(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, ja(t)));
	}
	function df() {
		return Ed !== null && (Ed.skipTransition(), Ed = null), sf(), cf(), lf(), ff();
	}
	function ff() {
		if (yd !== 5) return !1;
		var e = bd, t = Cd;
		Cd = 0;
		var n = gt(Sd), r = F.T, i = I.p;
		try {
			I.p = 32 > n ? 32 : n, F.T = null, n = wd, wd = null;
			var a = bd, s = Sd;
			if (yd = 0, xd = bd = null, Sd = 0, K & 6) throw Error(o(331));
			var c = K;
			if (K |= 4, Yu(a.current), Vu(a, a.current, s, n), K = c, Df(0, !1), Je && typeof Je.onPostCommitFiberRoot == "function") try {
				Je.onPostCommitFiberRoot(B, a);
			} catch {}
			return !0;
		} finally {
			I.p = i, F.T = r, uf(e, t);
		}
	}
	function pf(e, t, n) {
		t = Bi(n, t), t = Dc(e.stateNode, t, 2), e = go(e, t, 2), e !== null && (ut(e, 2), Ef(e));
	}
	function Z(e, t, n) {
		if (e.tag === 3) pf(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				pf(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (vd === null || !vd.has(r))) {
					e = Bi(n, e), n = Oc(2), r = go(t, n, 2), r !== null && (kc(n, r, t, e), ut(r, 2), Ef(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function mf(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new $u();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (rd = !0, i.add(n), e = hf.bind(null, e, t, n), t.then(e, e));
	}
	function hf(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, q === e && (Y & n) === n && (ad === 4 || ad === 3 && (Y & 62914560) === Y && 300 > ze() - md ? K & 2 ? cd |= n : Vd(e, 0) : cd |= n, ud === Y && (ud = 0)), Ef(e);
	}
	function gf(e, t) {
		t === 0 && (t = ct()), e = Ti(e, t), e !== null && (ut(e, t), Ef(e));
	}
	function _f(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), gf(e, n);
	}
	function vf(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, i = e.memoizedState;
				i !== null && (n = i.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(o(314));
		}
		r !== null && r.delete(t), gf(e, n);
	}
	function yf(e, t) {
		return Fe(e, t);
	}
	var bf = null, xf = null, Sf = !1, Cf = !1, wf = !1, Tf = 0;
	function Ef(e) {
		e !== xf && e.next === null && (xf === null ? bf = xf = e : xf = xf.next = e), Cf = !0, Sf || (Sf = !0, Nf());
	}
	function Df(e, t) {
		if (!wf && Cf) {
			wf = !0;
			do
				for (var n = !1, r = bf; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - Xe(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, Mf(r, a));
						} else a = Y, a = it(r, r === q ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || at(r, a) || (n = !0, Mf(r, a));
					}
					r = r.next;
				}
			while (n);
			wf = !1;
		}
	}
	function Of() {
		kf();
	}
	function kf() {
		Cf = Sf = !1;
		var e = 0;
		Tf !== 0 && hp() && (e = Tf);
		for (var t = ze(), n = null, r = bf; r !== null;) {
			var i = r.next, a = Af(r, t);
			a === 0 ? (r.next = null, n === null ? bf = i : n.next = i, i === null && (xf = n)) : (n = r, (e !== 0 || a & 3) && (Cf = !0)), r = i;
		}
		yd !== 0 && yd !== 5 || Df(e, !1), Tf !== 0 && (Tf = 0);
	}
	function Af(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - Xe(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = st(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = q, n = Y, n = it(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (X === 2 || X === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && Ie(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || at(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && Ie(r), gt(n)) {
				case 2:
				case 8:
					n = He;
					break;
				case 32:
					n = Ue;
					break;
				case 268435456:
					n = Ke;
					break;
				default: n = Ue;
			}
			return r = jf.bind(null, e), n = Fe(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && Ie(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function jf(e, t) {
		if (yd !== 0 && yd !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (df() && e.callbackNode !== n) return null;
		var r = Y;
		return r = it(e, e === q ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (Fd(e, r, t), Af(e, ze()), e.callbackNode != null && e.callbackNode === n ? jf.bind(null, e) : null);
	}
	function Mf(e, t) {
		if (df()) return null;
		Fd(e, t, !0);
	}
	function Nf() {
		bp(function() {
			K & 6 ? Fe(Ve, Of) : kf();
		});
	}
	function Pf() {
		if (Tf === 0) {
			var e = La;
			e === 0 && (e = et, et <<= 1, !(et & 261888) && (et = 256)), Tf = e;
		}
		return Tf;
	}
	function Ff(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : hn(e);
	}
	function If(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = Ff((i[xt] || null).action), o = r.submitter;
			o && (t = (t = o[xt] || null) ? Ff(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new Ln("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (Tf !== 0) {
								var e = new FormData(i, o);
								$s(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), $s(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var Lf = 0; Lf < fi.length; Lf++) {
		var Rf = fi[Lf];
		pi(Rf.toLowerCase(), "on" + (Rf[0].toUpperCase() + Rf.slice(1)));
	}
	pi(ii, "onAnimationEnd"), pi(ai, "onAnimationIteration"), pi(oi, "onAnimationStart"), pi("dblclick", "onDoubleClick"), pi("focusin", "onFocus"), pi("focusout", "onBlur"), pi(si, "onTransitionRun"), pi(ci, "onTransitionStart"), pi(li, "onTransitionCancel"), pi(ui, "onTransitionEnd"), zt("onMouseEnter", ["mouseout", "mouseover"]), zt("onMouseLeave", ["mouseout", "mouseover"]), zt("onPointerEnter", ["pointerout", "pointerover"]), zt("onPointerLeave", ["pointerout", "pointerover"]), Rt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), Rt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), Rt("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), Rt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), Rt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), Rt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var zf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Bf = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(zf));
	function Vf(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			e: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						vi(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						vi(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function Q(e, t) {
		var n = t[Ct];
		n === void 0 && (n = t[Ct] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (Gf(t, e, 2, !1), n.add(r));
	}
	function Hf(e, t, n) {
		var r = 0;
		t && (r |= 4), Gf(n, e, r, t);
	}
	var Uf = "_reactListening" + Math.random().toString(36).slice(2);
	function Wf(e) {
		if (!e[Uf]) {
			e[Uf] = !0, It.forEach(function(t) {
				t !== "selectionchange" && (Bf.has(t) || Hf(t, !1, e), Hf(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[Uf] || (t[Uf] = !0, Hf("selectionchange", !1, t));
		}
	}
	function Gf(e, t, n, r) {
		switch (Ch(t)) {
			case 2:
				var i = _h;
				break;
			case 8:
				i = vh;
				break;
			default: i = yh;
		}
		n = i.bind(null, t, n, e), i = void 0, !En || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function Kf(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
			if (r === null) return;
			var o = r.tag;
			if (o === 3 || o === 4) {
				var s = r.stateNode.containerInfo;
				if (s === i) break;
				if (o === 4) for (o = r.return; o !== null;) {
					var l = o.tag;
					if ((l === 3 || l === 4) && o.stateNode.containerInfo === i) return;
					o = o.return;
				}
				for (; s !== null;) {
					if (o = At(s), o === null) return;
					if (l = o.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = o;
						continue e;
					}
					s = s.parentNode;
				}
			}
			r = r.return;
		}
		Cn(function() {
			var r = a, i = vn(n), o = [];
			e: {
				var s = di.get(e);
				if (s !== void 0) {
					var l = Ln, u = e;
					switch (e) {
						case "keypress": if (Mn(n) === 0) break e;
						case "keydown":
						case "keyup":
							l = tr;
							break;
						case "focusin":
							u = "focus", l = Kn;
							break;
						case "focusout":
							u = "blur", l = Kn;
							break;
						case "beforeblur":
						case "afterblur":
							l = Kn;
							break;
						case "click": if (n.button === 2) break e;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = Wn;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = Gn;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = ir;
							break;
						case ii:
						case ai:
						case oi:
							l = qn;
							break;
						case ui:
							l = ar;
							break;
						case "scroll":
						case "scrollend":
							l = zn;
							break;
						case "wheel":
							l = or;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = Jn;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = nr;
							break;
						case "submit":
							l = rr;
							break;
						case "toggle":
						case "beforetoggle": l = sr;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? s === null ? null : s + "Capture" : s;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = wn(m, p), g != null && d.push(qf(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (s = new l(s, u, null, n, i), o.push({
						event: s,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				e: {
					if (l = e === "mouseover" || e === "pointerover", s = e === "mouseout" || e === "pointerout", l && n !== _n && (u = n.relatedTarget || n.fromElement) && (At(u) || u[St])) break e;
					(s || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, s ? (l = n.relatedTarget || n.toElement, s = r, l = l ? At(l) : null, l !== null && (f = c(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (s = null, l = r), s !== l && (d = Wn, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = nr, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = s == null ? u : Mt(s), h = l == null ? u : Mt(l), u = new d(g, m + "leave", s, n, i), u.target = f, u.relatedTarget = h, g = null, At(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = s && l ? ee(s, l, Yf) : null, s !== null && Xf(o, u, s, d, !1), l !== null && f !== null && Xf(o, f, l, d, !0)));
				}
				e: {
					if (s = r ? Mt(r) : window, l = s.nodeName && s.nodeName.toLowerCase(), l === "select" || l === "input" && s.type === "file") var _ = Dr;
					else if (xr(s)) {
						if (Or) _ = Lr;
						else {
							_ = Fr;
							var v = Pr;
						}
					} else l = s.nodeName, !l || l.toLowerCase() !== "input" || s.type !== "checkbox" && s.type !== "radio" ? r && fn(r.elementType) && (_ = Dr) : _ = Ir;
					if (_ &&= _(e, r)) {
						Sr(o, _, n, i);
						break e;
					}
					v && v(e, s, r);
				}
				switch (v = r ? Mt(r) : window, e) {
					case "focusin":
						(xr(v) || v.contentEditable === "true") && (Jr = v, Yr = r, Xr = null);
						break;
					case "focusout":
						Xr = Yr = Jr = null;
						break;
					case "mousedown":
						Zr = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						Zr = !1, Qr(o, n, i);
						break;
					case "selectionchange": if (qr) break;
					case "keydown":
					case "keyup": Qr(o, n, i);
				}
				var y;
				if (lr) e: {
					switch (e) {
						case "compositionstart":
							var b = "onCompositionStart";
							break e;
						case "compositionend":
							b = "onCompositionEnd";
							break e;
						case "compositionupdate":
							b = "onCompositionUpdate";
							break e;
					}
					b = void 0;
				}
				else _r ? hr(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (fr && n.locale !== "ko" && (_r || b !== "onCompositionStart" ? b === "onCompositionEnd" && _r && (y = jn()) : (On = i, kn = "value" in On ? On.value : On.textContent, _r = !0)), v = Jf(r, b), 0 < v.length && (b = new Yn(b, e, null, n, i), o.push({
					event: b,
					listeners: v
				}), y ? b.data = y : (y = gr(n), y !== null && (b.data = y)))), (y = dr ? vr(e, n) : yr(e, n)) && (b = Jf(r, "onBeforeInput"), 0 < b.length && (v = new Yn("onBeforeInput", "beforeinput", null, n, i), o.push({
					event: v,
					listeners: b
				}), v.data = y)), If(o, e, r, n, i);
			}
			Vf(o, t);
		});
	}
	function qf(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function Jf(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = wn(e, n), i != null && r.unshift(qf(e, i, a)), i = wn(e, t), i != null && r.push(qf(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function Yf(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function Xf(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = wn(n, a), l != null && o.unshift(qf(n, l, c))) : i || (l = wn(n, a), l != null && o.push(qf(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var Zf = /\r\n?/g, Qf = /\u0000|\uFFFD/g;
	function $f(e) {
		return (typeof e == "string" ? e : "" + e).replace(Zf, "\n").replace(Qf, "");
	}
	function ep(e, t) {
		return t = $f(t), $f(e) === t;
	}
	function $(e, t, n, r, i, a) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || cn(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && cn(e, "" + r);
				else return;
				break;
			case "className":
				Kt(e, "class", r);
				break;
			case "tabIndex":
				Kt(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				Kt(e, n, r);
				break;
			case "style":
				dn(e, r, a);
				return;
			case "data": if (t !== "object") {
				Kt(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = hn(r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof a == "function" && (n === "formAction" ? (t !== "input" && $(e, t, "name", i.name, i, null), $(e, t, "formEncType", i.formEncType, i, null), $(e, t, "formMethod", i.formMethod, i, null), $(e, t, "formTarget", i.formTarget, i, null)) : ($(e, t, "encType", i.encType, i, null), $(e, t, "method", i.method, i, null), $(e, t, "target", i.target, i, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = hn(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = gn);
				return;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(o(61));
					if (n = r.__html, n != null) {
						if (i.children != null) throw Error(o(60));
						a?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref":
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = hn(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "credentialless":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				Q("beforetoggle", e), Q("toggle", e), Gt(e, "popover", r);
				break;
			case "xlinkActuate":
				qt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				qt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				qt(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				qt(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				qt(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				qt(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				qt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				qt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				qt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				Gt(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = pn.get(n) || n, Gt(e, n, r);
			else return;
		}
		V = !0;
	}
	function tp(e, t, n, r, i, a) {
		switch (n) {
			case "style":
				dn(e, r, a);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(o(61));
					if (n = r.__html, n != null) {
						if (i.children != null) throw Error(o(60));
						a?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "children":
				if (typeof r == "string") cn(e, r);
				else if (typeof r == "number" || typeof r == "bigint") cn(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = gn);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref":
			case "innerText":
			case "textContent": return;
			default:
				if (!Lt.hasOwnProperty(n)) e: {
					if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"), a = n.slice(2, i ? n.length - 7 : void 0), t = e[xt] || null, t = t == null ? null : t[n], typeof t == "function" && e.removeEventListener(a, t, i), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(a, r, i);
						break e;
					}
					V = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : Gt(e, n, r);
				}
				return;
		}
		V = !0;
	}
	function np(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				Q("error", e), Q("load", e);
				var r = !1, i = !1, a;
				for (a in n) if (n.hasOwnProperty(a)) {
					var s = n[a];
					if (s != null) switch (a) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							i = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(o(137, t));
						default: $(e, t, a, s, n, null);
					}
				}
				i && $(e, t, "srcSet", n.srcSet, n, null), r && $(e, t, "src", n.src, n, null);
				return;
			case "input":
				Q("invalid", e);
				var c = a = s = i = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							i = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							a = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(o(137, t));
							break;
						default: $(e, t, r, d, n, null);
					}
				}
				nn(e, a, c, l, u, s, i, !1);
				return;
			case "select":
				for (i in Q("invalid", e), r = s = a = null, n) if (n.hasOwnProperty(i) && (c = n[i], c != null)) switch (i) {
					case "value":
						a = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: $(e, t, i, c, n, null);
				}
				t = a, n = s, e.multiple = !!r, t == null ? n != null && an(e, !!r, n, !0) : an(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in Q("invalid", e), a = i = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						i = c;
						break;
					case "children":
						a = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(o(91));
						break;
					default: $(e, t, s, c, n, null);
				}
				sn(e, r, i, a);
				return;
			case "option":
				for (l in n) n.hasOwnProperty(l) && (r = n[l], r != null) && (l === "selected" ? e.selected = r && typeof r != "function" && typeof r != "symbol" : $(e, t, l, r, n, null));
				return;
			case "dialog":
				Q("beforetoggle", e), Q("toggle", e), Q("cancel", e), Q("close", e);
				break;
			case "iframe":
			case "object":
				Q("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < zf.length; r++) Q(zf[r], e);
				break;
			case "image":
				Q("error", e), Q("load", e);
				break;
			case "details":
				Q("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": Q("error", e), Q("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(o(137, t));
					default: $(e, t, u, r, n, null);
				}
				return;
			default: if (fn(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && tp(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && $(e, t, c, r, n, null));
	}
	var rp = {};
	function ip(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var i = null, a = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked":
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || $(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							m !== f && (V = !0), a = m;
							break;
						case "name":
							m !== f && (V = !0), i = m;
							break;
						case "checked":
							m !== f && (V = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (V = !0), d = m;
							break;
						case "value":
							m !== f && (V = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (V = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(o(137, t));
							break;
						default: m !== f && $(e, t, p, m, r, f);
					}
				}
				tn(e, s, c, l, u, d, a, i);
				return;
			case "select":
				for (a in m = s = c = p = null, n) if (l = n[a], n.hasOwnProperty(a) && l != null) switch (a) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(a) || $(e, t, a, null, r, l);
				}
				for (i in r) if (a = r[i], l = n[i], r.hasOwnProperty(i) && (a != null || l != null)) switch (i) {
					case "value":
						a !== l && (V = !0), p = a;
						break;
					case "defaultValue":
						a !== l && (V = !0), c = a;
						break;
					case "multiple": a !== l && (V = !0), s = a;
					default: a !== l && $(e, t, i, a, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? an(e, !!n, n ? [] : "", !1) : an(e, !!n, t, !0)) : an(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (i = n[c], n.hasOwnProperty(c) && i != null && !r.hasOwnProperty(c)) switch (c) {
					case "value":
					case "children": break;
					default: $(e, t, c, null, r, i);
				}
				for (s in r) if (i = r[s], a = n[s], r.hasOwnProperty(s) && (i != null || a != null)) switch (s) {
					case "value":
						i !== a && (V = !0), p = i;
						break;
					case "defaultValue":
						i !== a && (V = !0), m = i;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (i != null) throw Error(o(91));
						break;
					default: i !== a && $(e, t, s, i, r, a);
				}
				on(e, p, m);
				return;
			case "option":
				for (var h in n) p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h) && (h === "selected" ? e.selected = !1 : $(e, t, h, null, r, p));
				for (l in r) p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null) && (l === "selected" ? (p !== m && (V = !0), e.selected = p && typeof p != "function" && typeof p != "symbol") : $(e, t, l, p, r, m));
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && $(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(o(137, t));
						break;
					default: $(e, t, u, p, r, m);
				}
				return;
			default: if (fn(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && tp(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || tp(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && $(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || $(e, t, f, p, r, m);
	}
	function ap(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function op() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && ap(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && ap(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var sp = null, cp = null;
	function lp(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function up(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function dp(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function fp(e, t, n, r) {
		return n = lp(n).createElement(e), n[bt] = r, n[xt] = t, np(n, e, t), Pt(n), n;
	}
	function pp(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var mp = null;
	function hp() {
		var e = window.event;
		return e && e.type === "popstate" ? e !== mp && (mp = e, !0) : (mp = null, !1);
	}
	var gp = typeof setTimeout == "function" ? setTimeout : void 0, _p = typeof clearTimeout == "function" ? clearTimeout : void 0, vp = typeof Promise == "function" ? Promise : void 0, yp = typeof requestAnimationFrame == "function" ? requestAnimationFrame : gp, bp = typeof queueMicrotask == "function" ? queueMicrotask : vp === void 0 ? gp : function(e) {
		return vp.resolve(null).then(e).catch(xp);
	};
	function xp(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function Sp(e) {
		return e === "head";
	}
	function Cp(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if (n = i.data, n === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), Hh(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") _m(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, _m(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[Dt] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && _m(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		Hh(t);
	}
	function wp(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if (n = r.data, n === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function Tp(e, t, n) {
		if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
			if (t = e.getClientRects(), t.length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
		}
	}
	function Ep(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
		e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
	}
	function Dp(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === "absolute" || t.position === "fixed",
			clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function Op(e) {
		return Dp(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function kp(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return Dp(t, n, e);
	}
	function Ap(e) {
		return e.documentElement.clientHeight;
	}
	function jp(e) {
		this.addEventListener("load", e), this.addEventListener("error", e);
	}
	function Mp(e, t, n, r, i, a, o, s, c) {
		var l = t.nodeType === 9 ? t : t.ownerDocument;
		try {
			var u = l.startViewTransition({
				update: function() {
					var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
					r();
					var s = [];
					if (o === "loaded" && (Ap(l), l.fonts.status === "loading" && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
						var f = c[d];
						if (!f.complete) {
							var p = f.getBoundingClientRect();
							if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
								if (u += Xm(f), u > $m) {
									s.length = o;
									break;
								}
								f = new Promise(jp.bind(f)), s.push(f);
							}
						}
					}
					if (0 < s.length) return t = Promise.race([Promise.all(s), new Promise(function(e) {
						return setTimeout(e, 500);
					})]).then(i, i), (n ? Promise.allSettled([n.finished, t]) : t).then(a, a);
					if (i(), n) return n.finished.then(a, a);
					a();
				},
				types: n
			});
			l.__reactViewTransition = u;
			var d = [];
			return u.ready.then(function() {
				for (var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0; t < e.length; t++) {
					var n = e[t], r = n.effect, i = r.pseudoElement;
					if (i != null && i.startsWith("::view-transition")) {
						d.push(n), n = r.getKeyframes();
						for (var a = i = void 0, s = !0, c = 0; c < n.length; c++) {
							var u = n[c], f = u.width;
							if (i === void 0) i = f;
							else if (i !== f) {
								s = !1;
								break;
							}
							if (f = u.height, a === void 0) a = f;
							else if (a !== f) {
								s = !1;
								break;
							}
							delete u.width, delete u.height, u.transform === "none" && delete u.transform;
						}
						s && i !== void 0 && a !== void 0 && (r.setKeyframes(n), s = getComputedStyle(r.target, r.pseudoElement), s.width !== i || s.height !== a) && (s = n[0], s.width = i, s.height = a, s = n[n.length - 1], s.width = i, s.height = a, r.setKeyframes(n));
					}
				}
				o();
			}, function(e) {
				l.__reactViewTransition === u && (l.__reactViewTransition = null);
				try {
					if (typeof e == "object" && e) switch (e.name) {
						case "InvalidStateError": (e.message === "View transition was skipped because document visibility state is hidden." || e.message === "Skipping view transition because document visibility state has become hidden." || e.message === "Skipping view transition because viewport size changed." || e.message === "Transition was aborted because of invalid state") && (e = null);
					}
					e !== null && c(e);
				} finally {
					r(), i(), o();
				}
			}), u.finished.finally(function() {
				for (var e = 0; e < d.length; e++) d[e].cancel();
				l.__reactViewTransition === u && (l.__reactViewTransition = null), s();
			}), u;
		} catch {
			return r(), i(), o(), null;
		}
	}
	function Np(e, t) {
		this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
	}
	Np.prototype.animate = function(e, t) {
		return t = typeof t == "number" ? { duration: t } : T({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, Np.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, Np.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	};
	function Pp(e) {
		return {
			name: e,
			group: new Np("group", e),
			imagePair: new Np("image-pair", e),
			old: new Np("old", e),
			new: new Np("new", e)
		};
	}
	function Fp(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	Fp.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != "boolean" && (r = n.signal || null, r !== null && r.aborted))) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (Bp(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = Rp(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), m(this._fragmentFiber.child, !1, Ip, e, s, r);
			}
			this._eventListeners = a;
		}
	};
	function Ip(e, t, n, r) {
		return y(e).addEventListener(t, n, r), !1;
	}
	Fp.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = Bp(r, e, t, n), t !== -1)) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = Rp(i.optionsOrUseCapture), m(this._fragmentFiber.child, !1, Lp, e, n, i), r.splice(t, 1), a !== null && a();
		}
	};
	function Lp(e, t, n, r) {
		return y(e).removeEventListener(t, n, r), !1;
	}
	function Rp(e) {
		return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function zp(e) {
		return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
	}
	function Bp(e, t, n, r) {
		if (e.length === 0) return -1;
		r = zp(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && zp(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	Fp.prototype.dispatchEvent = function(e) {
		var t = h(this._fragmentFiber);
		if (t === null) return !0;
		t = y(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, Rp(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, Rp(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, Fp.prototype.focus = function(e) {
		m(this._fragmentFiber.child, !0, Vp, e, void 0, void 0);
	};
	function Vp(e, t) {
		return e.tag !== 6 && (e = y(e), pm(e, t));
	}
	Fp.prototype.focusLast = function(e) {
		var t = [];
		m(this._fragmentFiber.child, !0, Hp, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !Vp(t[n], e); n--);
	};
	function Hp(e, t) {
		return t.push(e), !1;
	}
	Fp.prototype.blur = function() {
		var e = h(this._fragmentFiber);
		e !== null && (e = y(e), e = lp(e).activeElement, e !== null && m(this._fragmentFiber.child, !1, Up, e, void 0, void 0));
	};
	function Up(e, t) {
		return e.tag !== 6 && (e = y(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
	}
	Fp.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), m(this._fragmentFiber.child, !1, Wp, e, void 0, void 0);
	};
	function Wp(e, t) {
		return e.tag === 6 || (e = y(e), t.observe(e)), !1;
	}
	Fp.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), m(this._fragmentFiber.child, !1, Gp, e, void 0, void 0);
			for (var n = t = 0; n < Kp.length; n++) {
				var r = Kp[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : Kp[t++] = r;
			}
			Kp.length = t;
		}
	};
	function Gp(e, t) {
		return e.tag === 6 || (e = y(e), t.unobserve(e)), !1;
	}
	var Kp = [], qp = !1;
	function Jp(e, t, n) {
		Kp.push({
			fragmentInstance: e,
			observer: t,
			instance: n
		}), qp || (qp = !0, mm(function() {
			qp = !1;
			var e = Kp;
			Kp = [];
			for (var t = 0; t < e.length; t++) {
				var n = e[t];
				n.observer.unobserve(n.instance);
			}
		}));
	}
	Fp.prototype.getClientRects = function() {
		var e = [];
		return m(this._fragmentFiber.child, !1, Yp, e, void 0, void 0), e;
	};
	function Yp(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = y(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	Fp.prototype.getRootNode = function(e) {
		var t = h(this._fragmentFiber);
		return t === null ? this : y(t).getRootNode(e);
	}, Fp.prototype.compareDocumentPosition = function(e) {
		var t = h(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		m(this._fragmentFiber.child, !1, Hp, n, void 0, void 0);
		var r = y(t);
		if (n.length === 0) {
			if (n = r, g(this._fragmentFiber)) {
				e: {
					for (t = this._fragmentFiber.return; t !== null;) {
						if (t.tag === 4) {
							t = t.stateNode.containerInfo;
							break e;
						}
						if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
						t = t.return;
					}
					t = null;
				}
				t != null && (n = t);
			}
			t = this._fragmentFiber;
			var i = r = n.compareDocumentPosition(e);
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = _(t)[1], n === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = y(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = y(n[0]), i = y(n[n.length - 1]);
		var a = g(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Xp(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	};
	function Xp(e, t, n, r, i) {
		var a = At(i);
		if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
			if (n = !!a) e: {
				for (; a !== null;) {
					if (a.tag === 7 && (a === t || a.alternate === t)) {
						n = !0;
						break e;
					}
					a = a.return;
				}
				n = !1;
			}
			return n;
		}
		if (e & Node.DOCUMENT_POSITION_CONTAINS) {
			if (a === null) return a = i.ownerDocument, i === a || i === a.documentElement || i === a.body;
			e: {
				for (a = t, t = h(t); a !== null;) {
					if (!(a.tag !== 5 && a.tag !== 3 && a.tag !== 27 || a !== t && a.alternate !== t)) {
						a = !0;
						break e;
					}
					a = a.return;
				}
				a = !1;
			}
			return a;
		}
		return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && (t = ee(n, a, w), t === null ? t = !1 : (m(t, !0, S, a, n), a = b, b = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && (t = ee(r, a, w), t === null ? t = !1 : (m(t, !0, C, a, r), a = b, x = b = null, t = a !== null)), t) : !1;
	}
	function Zp(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	Fp.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(o(566));
		var t = [];
		m(this._fragmentFiber.child, !1, Hp, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = _(this._fragmentFiber);
			if (r = n ? r[1] || r[0] || h(this._fragmentFiber) : r[0] || r[1], r === null) return;
			if (r.tag === 6) {
				e = y(r), Zp(e, n);
				return;
			}
			if (r = y(r), r.nodeType !== 9) {
				if (r.nodeType === 11) {
					n = "host" in r ? r.host : null, n !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var i = t[r];
			i.tag === 6 ? (i = y(i), Zp(i, n)) : y(i).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function Qp(e, t) {
		return e = y(e), $p(e, t), !1;
	}
	function $p(e, t) {
		e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
	}
	function em(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, Rp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < Kp.length; i++) {
				var a = Kp[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (Kp[r++] = a);
			}
			Kp.length = r, n.observe(e);
		}), $p(e, t));
	}
	function tm(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, Rp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			typeof n.rootMargin == "string" ? Jp(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function nm(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					nm(n), kt(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function rm(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[Dt]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if (e = lm(e.nextSibling), e === null) break;
		}
		return null;
	}
	function im(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = lm(e.nextSibling), e === null)) return null;
		return e;
	}
	function am(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = lm(e.nextSibling), e === null)) return null;
		return e;
	}
	function om(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function sm(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function cm(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function lm(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var um = null;
	function dm(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return lm(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function fm(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function pm(e, t) {
		function n() {
			r = !0;
		}
		if (e.ownerDocument.activeElement === e) return !0;
		var r = !1;
		try {
			e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
		} finally {
			e.ownerDocument.removeEventListener("focus", n, !0);
		}
		return r;
	}
	function mm(e) {
		yp(function() {
			yp(function(t) {
				return e(t);
			});
		});
	}
	function hm(e, t, n) {
		switch (t = lp(n), e) {
			case "html":
				if (e = t.documentElement, !e) throw Error(o(452));
				return e;
			case "head":
				if (e = t.head, !e) throw Error(o(453));
				return e;
			case "body":
				if (e = t.body, !e) throw Error(o(454));
				return e;
			default: throw Error(o(451));
		}
	}
	function gm(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && $(e, t, r, null, rp, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === gn && (e.onclick = null), kt(e);
	}
	function _m(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		kt(e);
	}
	var vm = /* @__PURE__ */ new Map(), ym = /* @__PURE__ */ new Set();
	function bm(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var xm = I.d;
	I.d = {
		f: Sm,
		r: Cm,
		D: Em,
		C: Dm,
		L: Om,
		m: km,
		X: jm,
		S: Am,
		M: Mm
	};
	function Sm() {
		var e = xm.f(), t = zd();
		return e || t;
	}
	function Cm(e) {
		var t = jt(e);
		t !== null && t.tag === 5 && t.type === "form" ? tc(t) : xm.r(e);
	}
	var wm = typeof document > "u" ? null : document;
	function Tm(e, t, n) {
		var r = wm;
		if (r && typeof t == "string" && t) {
			var i = en(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), ym.has(i) || (ym.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), np(t, "link", e), Pt(t), r.head.appendChild(t)));
		}
	}
	function Em(e) {
		xm.D(e), Tm("dns-prefetch", e, null);
	}
	function Dm(e, t) {
		xm.C(e, t), Tm("preconnect", e, t);
	}
	function Om(e, t, n) {
		xm.L(e, t, n);
		var r = wm;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + en(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + en(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + en(n.imageSizes) + "\"]")) : i += "[href=\"" + en(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = Pm(e);
					break;
				case "script": a = Rm(e);
			}
			if (!(vm.has(a) || (e = T({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), vm.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(Fm(a)) || t === "script" && r.querySelector(zm(a))))) {
				var o = r.createElement("link");
				np(o, "link", e), t === "style" && (o[Ot] = !0, o.onload = o.onerror = function() {
					Ft(o);
				}), Pt(o), r.head.appendChild(o);
			}
		}
	}
	function km(e, t) {
		xm.m(e, t);
		var n = wm;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + en(r) + "\"][href=\"" + en(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = Rm(e);
			}
			if (!vm.has(a) && (e = T({
				rel: "modulepreload",
				href: e
			}, t), vm.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(zm(a))) return;
				}
				r = n.createElement("link"), np(r, "link", e), Pt(r), n.head.appendChild(r);
			}
		}
	}
	function Am(e, t, n) {
		xm.S(e, t, n);
		var r = wm;
		if (r && e) {
			var i = Nt(r).hoistableStyles, a = Pm(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(Fm(a))) s.loading = 5;
				else {
					e = T({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = vm.get(a)) && Hm(e, n);
					var c = o = r.createElement("link");
					Pt(c), np(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Vm(o, t, r);
				}
				o = {
					type: "stylesheet",
					instance: o,
					count: 1,
					state: s
				}, i.set(a, o);
			}
		}
	}
	function jm(e, t) {
		xm.X(e, t);
		var n = wm;
		if (n && e) {
			var r = Nt(n).hoistableScripts, i = Rm(e), a = r.get(i);
			a || (a = n.querySelector(zm(i)), a || (e = T({
				src: e,
				async: !0
			}, t), (t = vm.get(i)) && Um(e, t), a = n.createElement("script"), Pt(a), np(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Mm(e, t) {
		xm.M(e, t);
		var n = wm;
		if (n && e) {
			var r = Nt(n).hoistableScripts, i = Rm(e), a = r.get(i);
			a || (a = n.querySelector(zm(i)), a || (e = T({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = vm.get(i)) && Um(e, t), a = n.createElement("script"), Pt(a), np(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Nm(e, t, n, r) {
		var i = (i = xe.current) ? bm(i) : null;
		if (!i) throw Error(o(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Pm(n.href), t = Nt(i).hoistableStyles, r = t.get(n), r || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = Pm(n.href);
					var a = Nt(i).hoistableStyles, s = a.get(e);
					if (s || (i = i.ownerDocument || i, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, a.set(e, s), (a = i.querySelector(Fm(e))) ? a._p || (s.instance = a, s.state.loading = 5) : (a = vm.get(e), a || (a = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, vm.set(e, a)), Lm(i, e, a, s.state))), t && r === null) throw Error(o(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(o(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Rm(n), t = Nt(i).hoistableScripts, r = t.get(n), r || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(o(444, e));
		}
	}
	function Pm(e) {
		return "href=\"" + en(e) + "\"";
	}
	function Fm(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function Im(e) {
		return T({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function Lm(e, t, n, r) {
		if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
			if (!0 !== t[Ot]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[Ot] = !0, t.onload = t.onerror = Ft.bind(null, t), np(t, "link", n), Pt(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function Rm(e) {
		return "[src=\"" + en(e) + "\"]";
	}
	function zm(e) {
		return "script[async]" + e;
	}
	function Bm(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + en(n.href) + "\"]");
				if (r) return t.instance = r, Pt(r), r;
				var i = T({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), Pt(r), np(r, "style", i), Vm(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				i = Pm(n.href);
				var a = e.querySelector(Fm(i));
				if (a) return t.state.loading |= 4, t.instance = a, Pt(a), a;
				r = Im(n), (i = vm.get(i)) && Hm(r, i), a = (e.ownerDocument || e).createElement("link"), Pt(a);
				var s = a;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), np(a, "link", r), t.state.loading |= 4, Vm(a, n.precedence, e), t.instance = a;
			case "script": return a = Rm(n.src), (i = e.querySelector(zm(a))) ? (t.instance = i, Pt(i), i) : (r = n, (i = vm.get(a)) && (r = T({}, n), Um(r, i)), e = e.ownerDocument || e, i = e.createElement("script"), Pt(i), np(i, "link", r), e.head.appendChild(i), t.instance = i);
			case "void": return null;
			default: throw Error(o(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Vm(r, n.precedence, e));
		return t.instance;
	}
	function Vm(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function Hm(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function Um(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Wm = null;
	function Gm(e, t, n) {
		if (Wm === null) {
			var r = /* @__PURE__ */ new Map(), i = Wm = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Wm, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[Dt] || a[bt] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function Km(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function qm(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				return t.rel !== "stylesheet" || (e = t.disabled, typeof t.precedence == "string" && e == null);
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function Jm(e, t) {
		return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
	}
	function Ym(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function Xm(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
	}
	function Zm(e, t) {
		typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Xm(t), e.suspenseyImages.push(t)), e = rh.bind(e), t.decode().then(e, e));
	}
	function Qm(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = Pm(r.href), a = t.querySelector(Fm(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = nh.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, Pt(a);
					return;
				}
				a = t.ownerDocument || t, r = Im(r), (i = vm.get(i)) && Hm(r, i), a = a.createElement("link"), Pt(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), np(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = nh.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var $m = 0;
	function eh(e, t) {
		return e.stylesheets && e.count === 0 && ah(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && ah(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && $m === 0 && ($m = 62500 * op());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ah(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > $m ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function th(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) ah(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function nh() {
		this.count--, th(this);
	}
	function rh() {
		this.imgCount--, th(this);
	}
	var ih = null;
	function ah(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, ih = /* @__PURE__ */ new Map(), t.forEach(oh, e), ih = null, nh.call(e));
	}
	function oh(e, t) {
		if (!(t.state.loading & 4)) {
			var n = ih.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), ih.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = nh.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var sh = {
		$$typeof: O,
		Provider: null,
		Consumer: null,
		_currentValue: he,
		_currentValue2: he,
		_threadCount: 0
	};
	function ch(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = lt(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = lt(0), this.hiddenUpdates = lt(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function lh(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new ch(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = Ai(3, null, null, t), e.current = a, a.stateNode = e, t = Aa(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, po(a), e;
	}
	function uh(e) {
		return e ? (e = Oi, e) : Oi;
	}
	function dh(e, t, n, r, i, a) {
		i = uh(i), r.context === null ? r.context = i : r.pendingContext = i, r = ho(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = go(e, r, t), n !== null && (Pd(n, e, t), _o(n, e, t));
	}
	function fh(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function ph(e, t) {
		fh(e, t), (e = e.alternate) && fh(e, t);
	}
	function mh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Ti(e, 67108864);
			t !== null && Pd(t, e, 67108864), ph(e, 67108864);
		}
	}
	function hh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = jd();
			t = ht(t);
			var n = Ti(e, t);
			n !== null && Pd(n, e, t), ph(e, t);
		}
	}
	var gh = !0;
	function _h(e, t, n, r) {
		var i = F.T;
		F.T = null;
		var a = I.p;
		try {
			I.p = 2, yh(e, t, n, r);
		} finally {
			I.p = a, F.T = i;
		}
	}
	function vh(e, t, n, r) {
		var i = F.T;
		F.T = null;
		var a = I.p;
		try {
			I.p = 8, yh(e, t, n, r);
		} finally {
			I.p = a, F.T = i;
		}
	}
	function yh(e, t, n, r) {
		if (gh) {
			var i = bh(r);
			if (i === null) Kf(e, t, r, xh, n), Mh(e, r);
			else if (Ph(i, e, t, n, r)) r.stopPropagation();
			else if (Mh(e, r), t & 4 && -1 < jh.indexOf(e)) {
				for (; i !== null;) {
					var a = jt(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = rt(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - Xe(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									Ef(a), !(K & 6) && (gd = ze() + 500, Df(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = Ti(a, 2), s !== null && Pd(s, a, 2), zd(), ph(a, 2);
					}
					if (a = bh(r), a === null && Kf(e, t, r, xh, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Kf(e, t, r, null, n);
		}
	}
	function bh(e) {
		return e = vn(e), Sh(e);
	}
	var xh = null;
	function Sh(e) {
		if (xh = null, e = At(e), e !== null) {
			var t = c(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = l(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = u(t), e !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return xh = e, null;
	}
	function Ch(e) {
		switch (e) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "fullscreenerror":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "resize":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (Be()) {
				case Ve: return 2;
				case He: return 8;
				case Ue:
				case We: return 32;
				case Ke: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var wh = !1, Th = null, Eh = null, Dh = null, Oh = /* @__PURE__ */ new Map(), kh = /* @__PURE__ */ new Map(), Ah = [], jh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function Mh(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				Th = null;
				break;
			case "dragenter":
			case "dragleave":
				Eh = null;
				break;
			case "mouseover":
			case "mouseout":
				Dh = null;
				break;
			case "pointerover":
			case "pointerout":
				Oh.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": kh.delete(t.pointerId);
		}
	}
	function Nh(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = jt(t), t !== null && mh(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Ph(e, t, n, r, i) {
		switch (t) {
			case "focusin": return Th = Nh(Th, e, t, n, r, i), !0;
			case "dragenter": return Eh = Nh(Eh, e, t, n, r, i), !0;
			case "mouseover": return Dh = Nh(Dh, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return Oh.set(a, Nh(Oh.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, kh.set(a, Nh(kh.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Fh(e) {
		var t = At(e.target);
		if (t !== null) {
			var n = c(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = l(n), t !== null) {
						e.blockedOn = t, vt(e.priority, function() {
							hh(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = u(n), t !== null) {
						e.blockedOn = t, vt(e.priority, function() {
							hh(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function Ih(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = bh(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				_n = r, n.target.dispatchEvent(r), _n = null;
			} else return t = jt(n), t !== null && mh(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function Lh(e, t, n) {
		Ih(e) && n.delete(t);
	}
	function Rh() {
		wh = !1, Th !== null && Ih(Th) && (Th = null), Eh !== null && Ih(Eh) && (Eh = null), Dh !== null && Ih(Dh) && (Dh = null), Oh.forEach(Lh), kh.forEach(Lh);
	}
	function zh(e, n) {
		e.blockedOn === n && (e.blockedOn = null, wh || (wh = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, Rh)));
	}
	var Bh = null;
	function Vh(e) {
		Bh !== e && (Bh = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			Bh === e && (Bh = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (Sh(r || n) === null) continue;
					break;
				}
				var a = jt(n);
				a !== null && (e.splice(t, 3), t -= 3, $s(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Hh(e) {
		function t(t) {
			return zh(t, e);
		}
		Th !== null && zh(Th, e), Eh !== null && zh(Eh, e), Dh !== null && zh(Dh, e), Oh.forEach(t), kh.forEach(t);
		for (var n = 0; n < Ah.length; n++) {
			var r = Ah[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < Ah.length && (n = Ah[0], n.blockedOn === null);) Fh(n), n.blockedOn === null && Ah.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[xt] || null;
			if (typeof a == "function") o || Vh(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[xt] || null) s = o.formAction;
					else if (Sh(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Vh(n);
			}
		}
	}
	function Uh() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function Wh(e) {
		this._internalRoot = e;
	}
	Gh.prototype.render = Wh.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(o(409));
		dh(t.current, jd(), e, t, null, null);
	}, Gh.prototype.unmount = Wh.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			dh(e.current, 2, null, e, null, null), zd(), t[St] = null;
		}
	};
	function Gh(e) {
		this._internalRoot = e;
	}
	Gh.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = _t();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < Ah.length && t !== 0 && t < Ah[n].priority; n++);
			Ah.splice(n, 0, e), n === 0 && Fh(e);
		}
	};
	var Kh = r.version;
	if (Kh !== "19.3.1") throw Error(o(527, Kh, "19.3.1"));
	I.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
		return e = f(t), e = e === null ? null : p(e), e = e === null ? null : e.stateNode, e;
	};
	var qh = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: F,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var Jh = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!Jh.isDisabled && Jh.supportsFiber) try {
			B = Jh.inject(qh), Je = Jh;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!s(e)) throw Error(o(299));
		var n = !1, r = "", i = Sc, a = Cc, c = wc;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (a = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = lh(e, 1, !1, null, null, n, r, null, i, a, c, Uh), e[St] = t.current, Wf(e), new Wh(t);
	};
})), qe = (/* @__PURE__ */ t(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = Ke();
})))(), z = /* @__PURE__ */ e(n(), 1), B = r(), Je = 80, Ye = Je * 1.35 / 120, Xe = .12, Ze = .35, Qe = 100, $e = 80;
function et(e, t, n) {
	let r = getComputedStyle(e).borderTopLeftRadius;
	return r.endsWith("%") ? Math.min(t, n) * parseFloat(r) / 100 : parseFloat(r) || 0;
}
var tt = /* @__PURE__ */ new WeakMap();
function nt(e, t, n, r, i, a, o, s) {
	let c = tt.get(t);
	c || tt.set(t, c = /* @__PURE__ */ new Map());
	let l = c.get(n);
	if (!l) {
		let e = t.cloneNode(!0);
		e.removeAttribute("class"), e.setAttribute("xmlns", "http://www.w3.org/2000/svg"), e.setAttribute("width", String(a)), e.setAttribute("height", String(o)), e.style.color = n, l = new Image(), l.onload = s, l.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(e))}`, c.set(n, l);
	}
	l.complete && l.naturalWidth && e.drawImage(l, r, i, a, o);
}
var rt = (e) => !!e && e !== "transparent" && !/rgba\(.*,\s*0\)$/.test(e) && !/\/\s*0\)$/.test(e);
function it(e, t, n, r, i, a) {
	let o = n.getBoundingClientRect(), s;
	try {
		s = Intl.getCanonicalLocales(document.documentElement.lang)[0];
	} catch {}
	let c = (n) => {
		if (n instanceof HTMLCanvasElement || n.hasAttribute("data-glass-highlight")) return;
		let l = getComputedStyle(n);
		if (l.display === "none" || l.visibility === "hidden") return;
		let u = n.getBoundingClientRect(), d = u.left - o.left, f = u.top - o.top;
		if (n instanceof SVGSVGElement) {
			if (u.width < 1 || u.height < 1) return;
			nt(e, n, i(l.color), d, f, u.width, u.height, a), nt(t, n, r, d, f, u.width, u.height, a);
		} else {
			if (l.display !== "contents" && u.width > 1 && u.height > 1) {
				let t = Math.min(parseFloat(l.borderTopLeftRadius) || 0, u.width / 2, u.height / 2);
				rt(l.backgroundColor) && (e.beginPath(), e.roundRect(d, f, u.width, u.height, t), e.fillStyle = l.backgroundColor, e.fill());
				let n = parseFloat(l.borderTopWidth) || 0;
				n > 0 && l.borderTopStyle !== "none" && rt(l.borderTopColor) && (e.beginPath(), e.roundRect(d + n / 2, f + n / 2, u.width - n, u.height - n, Math.max(0, t - n / 2)), e.lineWidth = n, e.strokeStyle = l.borderTopColor, e.stroke());
			}
			for (let a of n.childNodes) if (a instanceof Element) c(a);
			else if (a.nodeType === Node.TEXT_NODE && a.textContent?.trim()) {
				let n = document.createRange();
				n.selectNodeContents(a);
				let c = n.getBoundingClientRect();
				if (c.width < 1) continue;
				let u = a.textContent.trim(), d = l.textTransform === "uppercase" ? u.toLocaleUpperCase(s) : l.textTransform === "lowercase" ? u.toLocaleLowerCase(s) : u;
				for (let [n, a] of [[e, i(l.color)], [t, r]]) {
					n.font = `${l.fontStyle} ${l.fontWeight} ${l.fontSize} ${l.fontFamily}`, n.letterSpacing = l.letterSpacing === "normal" ? "0px" : l.letterSpacing, n.textAlign = "left", n.textBaseline = "alphabetic";
					let e = n.measureText(d);
					n.fillStyle = a, n.fillText(d, c.left - o.left, c.top - o.top + (c.height - e.fontBoundingBoxAscent - e.fontBoundingBoxDescent) / 2 + e.fontBoundingBoxAscent);
				}
			}
		}
	};
	c(n);
}
function at({ value: e, disabled: t = !1 }) {
	let n = (0, z.useRef)(null), r = (0, z.useRef)(null);
	return (0, z.useEffect)(() => {
		let e = n.current, i = e?.parentElement, a = e?.getContext("2d"), s = t ? null : m();
		if (!e || !i || !a || !s) return;
		let c = window.matchMedia("(prefers-reduced-motion: reduce)"), l = null, u = !1, d = !1, v = -1, y = !1, b = null, x = null, S = !1, C = !1, w = 0, ee = 0, T = null, te = [
			0,
			0,
			0
		], ne = [
			1,
			1,
			1
		], E = "white", re = [
			1,
			1,
			1
		], ie = (e) => {
			let [t, n, r] = e.map((e) => e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4);
			return .2126 * t + .7152 * n + .0722 * r;
		}, ae = (e) => {
			let t = s.resolveColor(e), n = ie([
				0,
				1,
				2
			].map((e) => _(re[e], t[e], t[3]))), r = ie(re);
			return (Math.max(n, r) + .05) / (Math.min(n, r) + .05);
		}, D = (e) => ae(E) >= ae(e) ? E : e, O = {
			x: 0,
			v: 0
		}, oe = {
			x: 0,
			v: 0
		}, se = {
			x: 0,
			v: 0
		}, ce = {
			x: 0,
			v: 0
		}, k = {
			x: 0,
			v: 0
		}, A = {
			x: 0,
			v: 0
		}, le = {
			x: 1,
			v: 0
		}, ue = (e) => {
			O.x = e.x, oe.x = e.y, se.x = e.w, ce.x = e.h, k.x = e.r ?? Math.min(e.w, e.h) / 2, O.v = oe.v = se.v = ce.v = k.v = 0;
		}, j = () => [...i.querySelectorAll("[role=\"radio\"], [role=\"tab\"]")].map((e) => {
			let t = i.getBoundingClientRect(), n = e.getBoundingClientRect();
			return {
				el: e,
				x: n.left - t.left + n.width / 2,
				y: n.top - t.top + n.height / 2,
				w: n.width,
				h: n.height
			};
		}), M = (e, t) => {
			let n = null, r = 1e400;
			for (let i of j()) {
				let a = Math.abs(i.x - e) + Math.abs(i.y - t) * 4;
				a < r && (r = a, n = i);
			}
			return n;
		}, N = () => {
			u = !1, A.x = A.v = 0, S = C = !1, le.x = 1, le.v = 0, T?.cancel(), T = null, l && ue(l), delete i.dataset.glassMoving, delete i.dataset.glassTraveling, P.dirty = !0, setTimeout(() => {
				let e = i.querySelector("[data-glass-highlight]")?.parentElement;
				!u && e && (E = getComputedStyle(e).color);
			}, 400);
		}, de = !1, fe = () => {
			!u && l && (ue(l), u = !0);
		}, P = {
			canvas: e,
			ctx: a,
			dirty: !1,
			visible: !1,
			step: (e, t) => {
				if (!u || !l) return !1;
				if (t) return N(), !1;
				let n = l;
				if (b !== null) {
					let e = j(), t = M(b, x ?? oe.x);
					if (t && e.length) {
						let r = e.map((e) => e.x);
						n = {
							x: h(b, Math.min(...r), Math.max(...r)),
							y: t.y,
							w: t.w,
							h: t.h,
							r: l.r
						};
					}
				} else S && (n = {
					x: O.x,
					y: oe.x,
					w: se.x,
					h: ce.x,
					r: l.r
				});
				let r = b === null ? g.slide : g.drag, a = p(O, n.x, r, e), o = p(oe, n.y, r, e), c = p(se, n.w, r, e), f = p(ce, n.h, r, e), m = n.r !== null && p(k, n.r, r, e), _ = b === null && Math.hypot(O.x - n.x, oe.x - n.y) > l.w * .06;
				!de || _ || d || S || C || s.light(P, { brief: !0 }), de = _;
				let v = d || _ || S;
				!v || C ? delete i.dataset.glassTraveling : "glassMoving" in i.dataset && (i.dataset.glassTraveling = "");
				let y = p(A, +!!v, g.press, e), w = p(le, +!C, g.press, e);
				if (C && le.x < .02) return N(), !1;
				let ee = a || o || c || f || y || m || w;
				return ee || d || S || s.lit(P) || N(), ee;
			},
			lens: () => {
				if (!u || !l) return null;
				let t = h(le.x, 0, 1.15);
				if (t < .02) return null;
				let n = h(A.x, -.12, 1.15), r = h(A.x), a = 1 - r, c = Math.max(l.h, ce.x), d = Math.round(c * .3 + 6), f = Math.round(c * 1.1 + 8), p = i.getBoundingClientRect(), m = ce.x / Je * t, g = 1 + Ze * n, v = se.x / 2 * (1 + Xe * n) * t, y = ce.x / 2 * g * t, b = _(Je * .42, 62 * Ye, r), x = l.r === null, S = x ? 999 : Math.min(k.x * g * t, v, y);
				return {
					left: -16,
					top: -d,
					width: i.offsetWidth + 32,
					height: i.offsetHeight + d + f,
					unit: m,
					cx: 16 + O.x,
					cy: d + oe.x,
					hx: v,
					hy: y,
					radius: S,
					bodyX: 0,
					bevel: x ? b : Math.min(b, S / m * 1.2),
					band: x ? void 0 : b * .35,
					shadow: .12 * _(.55, 1, r),
					shadowSoftness: 34 * Ye * _(.6, 1, r),
					shadowOffset: 22 * Ye * _(.5, 1, r),
					strength: r,
					color: te,
					surface: ne,
					edgeClear: 0,
					refraction: {
						paint: (e, t) => {
							e.translate(16, d), t.translate(16, d), it(e, t, i, E, D, () => {
								P.dirty = !0, s.wake();
							});
						},
						refract: _(6, 37, r) * Ye * _(.06, 1, r),
						magnify: .12 * r,
						dispersion: .12 * r,
						blurCenter: _(.35, 4, a),
						blurEdge: _(2.2, 4, a),
						frost: a
					},
					cursorLight: !0,
					pointerLight: !0,
					reflection: {
						height: c,
						paint: (t, n) => {
							o(t, document.body, {
								left: p.left - 16,
								top: p.top - d,
								width: i.offsetWidth + 32,
								height: i.offsetHeight + d + f
							}, n, {
								skip: (t) => t === e || t.hasAttribute("data-glass-skip"),
								onStale: () => {
									P.dirty = !0, s.wake();
								}
							});
						}
					},
					screenX: p.left + O.x,
					screenY: p.top + oe.x
				};
			},
			drawn: () => {
				!u || "glassMoving" in i.dataset || (i.dataset.glassMoving = "", i.dataset.glassTraveling = "");
			},
			lost: () => {
				clearTimeout(w), clearTimeout(ee), d = !1, v = -1, b = x = null, N();
			}
		}, pe = () => {
			let e = i.querySelector("[data-glass-highlight]"), t = e?.parentElement;
			if (!e || !t) return null;
			let n = i.getBoundingClientRect(), r = t.getBoundingClientRect();
			if (r.width < 2 || r.height < 2) return null;
			let a = s.resolveColor(getComputedStyle(e).backgroundColor);
			te = [
				a[0],
				a[1],
				a[2]
			];
			let o = s.resolveColor(f(i.parentElement));
			ne = [
				o[0],
				o[1],
				o[2]
			];
			let c = s.resolveColor(getComputedStyle(i).backgroundColor);
			re = [
				_(o[0], c[0], c[3]),
				_(o[1], c[1], c[3]),
				_(o[2], c[2], c[3])
			];
			let l = getComputedStyle(t);
			u || (E = l.color);
			let d = et(e, r.width, r.height);
			(l.overflowX !== "visible" || l.overflowY !== "visible") && (d = Math.max(d, et(t, r.width, r.height)));
			let p = r.width, m = r.height;
			return {
				x: r.left - n.left + p / 2,
				y: r.top - n.top + m / 2,
				w: p,
				h: m,
				r: d >= Math.min(p, m) / 2 - .5 ? null : d
			};
		}, me = (e) => {
			let t = E, n = l, r = pe();
			r && n && Math.abs(r.x - n.x) < .5 && Math.abs(r.y - n.y) < .5 && Math.abs(r.w - n.w) < .5 && Math.abs(r.h - n.h) < .5 && r.r === n.r || (S && (S = C = !1, clearTimeout(ee), T?.cancel(), T = null), !e || y || !r || !n || !P.visible || c.matches ? (l = r, u && !d && N()) : (E = t, fe(), l = r, s.wake()));
		};
		r.current = me, me(!1);
		let F = 0, I = 0, he = !1, ge = (e) => e.clientX - i.getBoundingClientRect().left, _e = () => {
			if (w = 0, !d || u || !l || !P.visible) return;
			let e = b ?? F, t = M(e, I);
			if (!t) return;
			let n = j().map((e) => e.x);
			ue({
				x: h(e, Math.min(...n), Math.max(...n)),
				y: t.y,
				w: t.w,
				h: t.h,
				r: l.r
			}), le.x = le.v = 0, A.x = 1, A.v = 0, S = u = !0, b = e, x = I;
			let r = i.querySelector("[data-glass-highlight]");
			T = r?.animate([{ opacity: getComputedStyle(r).opacity }, { opacity: 0 }], {
				duration: 140,
				easing: "ease-out",
				fill: "both"
			}) ?? null, s.wake();
		}, ve = () => {
			ee = 0, S && !d && (C = !0, T?.reverse(), s.wake());
		}, L = (e) => {
			if (e.pointerId !== v) return;
			let t = ge(e);
			!he && Math.abs(t - F) < 4 || (he = !0, b = t, w && (clearTimeout(w), _e()), s.wake());
		}, R = (e) => {
			if (e.pointerId === v) {
				if (v = -1, removeEventListener("pointermove", L), removeEventListener("pointerup", R), removeEventListener("pointercancel", R), clearTimeout(w), w = 0, d = !1, he && b !== null && e.type === "pointerup") {
					let e = M(b, x ?? oe.x);
					e && !e.el.querySelector("[data-glass-highlight]") ? (e.el.dispatchEvent(new MouseEvent("mousedown", {
						bubbles: !0,
						cancelable: !0,
						button: 0
					})), e.el.click()) : S = !1;
				}
				S && (e.type === "pointercancel" ? ve() : ee = window.setTimeout(ve, $e)), b = x = null, s.wake();
			}
		}, ye = (e) => {
			if (y = !1, e.button !== 0 || v !== -1 || c.matches || !l || !P.visible) return;
			let t = e.target instanceof Element ? e.target.closest("[role=\"radio\"], [role=\"tab\"]") : null;
			t && (clearTimeout(w), clearTimeout(ee), C && N(), d = !0, v = e.pointerId, he = !1, F = ge(e), I = e.clientY - i.getBoundingClientRect().top, !u && !t.querySelector("[data-glass-highlight]") && !t.matches(":disabled, [aria-disabled=\"true\"], [data-disabled]") ? w = window.setTimeout(_e, Qe) : fe(), addEventListener("pointermove", L), addEventListener("pointerup", R), addEventListener("pointercancel", R), s.wake());
		}, be = () => {
			y = !0;
		};
		i.addEventListener("pointerdown", ye), i.addEventListener("keydown", be, { capture: !0 });
		let xe = i.style.touchAction;
		i.style.touchAction = "pan-y";
		let Se = new IntersectionObserver(([e]) => {
			P.visible = e.isIntersecting;
		});
		Se.observe(i);
		let Ce = new ResizeObserver(() => {
			u || me(!1);
		});
		return Ce.observe(i), s.add(P), () => {
			s.remove(P), a.clearRect(0, 0, e.width, e.height), Se.disconnect(), Ce.disconnect(), i.removeEventListener("pointerdown", ye), i.removeEventListener("keydown", be, { capture: !0 }), removeEventListener("pointermove", L), removeEventListener("pointerup", R), removeEventListener("pointercancel", R), clearTimeout(w), clearTimeout(ee), T?.cancel(), i.style.touchAction = xe, r.current = null, delete i.dataset.glassMoving, delete i.dataset.glassTraveling;
		};
	}, [t]), (0, z.useEffect)(() => {
		r.current?.(!0);
	}, [e]), /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsx)(c, {}), /* @__PURE__ */ (0, B.jsx)("canvas", {
		ref: n,
		"aria-hidden": !0,
		style: {
			position: "absolute",
			zIndex: 30,
			maxWidth: "none",
			pointerEvents: "none",
			width: 0,
			height: 0
		}
	})] });
}
// node_modules/@ui-sdk/core/dist/components/button/button.js
function ot(e) {
	let { store: t, options: n } = e, r = pe(), i = (n, r, i) => {
		ce(t.get()[n], r) || (t.set({ [n]: r }), P(e, n, r, {
			reason: "action",
			source: i
		}));
	};
	return T(e, () => t.get().pending), { internal: { press(e, a = (t) => n().action?.(e, t)) {
		let o = t.get();
		if (x(o) || o.pending) return e?.preventDefault();
		let s = r("action", e);
		i("error", void 0, s), ie(a, s, {
			pending: (e) => i("pending", e, s),
			done: () => {},
			failed: (e) => i("error", e, s)
		});
	} } };
}
var st = ot, ct = /* @__PURE__ */ ue({
	name: "button",
	options: {
		disabled: "boolean",
		focusableWhenDisabled: "boolean",
		type: "string",
		pendingAnnouncement: "string",
		action: "action"
	},
	state: (e) => ({
		disabled: !!e.disabled,
		formDisabled: !1,
		focusableWhenDisabled: !!e.focusableWhenDisabled,
		type: e.type ?? "button",
		element: "unknown",
		pending: !1,
		error: void 0
	}),
	sync: (e) => ({
		disabled: !!e.disabled,
		focusableWhenDisabled: !!e.focusableWhenDisabled,
		type: e.type ?? "button"
	}),
	api: (e) => st(e),
	slots: (e) => ({ root: e({
		...ae((e) => e.element),
		focus: "tab-stop",
		state: (e) => ({
			disabled: x(e),
			pending: e.pending,
			error: e.error
		}),
		attrs: (e) => ({
			...O(e.element, {
				type: e.type,
				disabled: x(e),
				focusable: e.focusableWhenDisabled
			}),
			...e.pending && !x(e) && { "aria-disabled": "true" },
			"aria-busy": e.pending ? "true" : void 0,
			"data-disabled": x(e) ? "" : void 0,
			"data-pending": e.pending ? "" : void 0
		}),
		press: ({ api: e }, t) => e.internal.press(t),
		on: {
			keydown: (e, { el: t }) => oe(e, t),
			keyup: (e, { el: t }) => D(e, t)
		},
		bind(e, { store: t }) {
			return t.set({ element: se(e) }), b(e, t);
		}
	}) })
}), lt = 0;
function ut() {
	let e = [], t = /* @__PURE__ */ new Set(), n = 0, r = () => t.forEach((e) => e());
	function i(t) {
		let n = e.filter((e) => e.id !== t);
		n.length !== e.length && (e = n, r());
	}
	return {
		mount(t, n, i) {
			let a = `${t}-${++lt}`;
			return e = [...e, {
				id: a,
				type: t,
				data: n
			}], r(), a;
		},
		unmount: i,
		entries: () => e,
		subscribe(e) {
			return t.add(e), () => {
				t.delete(e);
			};
		},
		attachHost() {
			n++;
			let e = !0;
			return () => {
				e && n--, e = !1;
			};
		},
		hasHost: () => n > 0
	};
}
var dt = globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.overlays@1")] ??= ut(), ft = 0, pt = 0;
function mt(e) {
	return !e || typeof e != "object" || Object.getPrototypeOf(e) !== Object.prototype ? !1 : !("$$typeof" in e) && !("__v_isVNode" in e);
}
var ht = /* @__PURE__ */ new WeakMap();
function gt(e) {
	let t = ht.get(e);
	if (!t) throw Error("Expected a toaster from createToaster().");
	return t;
}
function _t({ duration: e = 5e3, overlays: t = dt } = {}) {
	let n = [], r = /* @__PURE__ */ new Set(), i = 0, a = !1, o = () => r.forEach((e) => e());
	function s(e, t) {
		return {
			...mt(e) ? e : { title: e },
			...t
		};
	}
	function c(t, n) {
		let r = t.type ?? n?.type ?? "default", i = !!n && r !== n.type;
		return {
			...n,
			...t,
			id: t.id ?? n?.id ?? `toast-${++ft}`,
			type: r,
			duration: t.duration ?? (i ? void 0 : n?.duration) ?? (r === "loading" ? 1e400 : e),
			priority: t.priority ?? (i ? void 0 : n?.priority) ?? (r === "error" ? "assertive" : "polite"),
			version: (n?.version ?? 0) + 1,
			order: n?.order ?? ++pt
		};
	}
	function l(e) {
		let r = e.id ? n.find((t) => t.id === e.id) : void 0;
		if (r) return u(r.id, e), r.id;
		let s = c(e);
		return n = [s, ...n], !a && !i && (a = !0, t.mount("toaster", { toaster: f }, () => i > 0)), o(), s.id;
	}
	function u(e, t) {
		let r = n.findIndex((t) => t.id === e);
		if (r === -1) return !1;
		let i = [...n];
		return i[r] = c({
			...s(t),
			id: e
		}, n[r]), n = i, o(), !0;
	}
	function d(e, t, r) {
		let i = n.find((t) => t.id === e);
		if (!i) return !1;
		let a = k({
			reason: t,
			event: r
		}, F(t, r));
		return i.onDismiss?.(a), !a.canceled && (n = n.filter((e) => e !== i), o(), !0);
	}
	function f(e, t) {
		return l(s(e, t));
	}
	let p = (e) => (t, n) => l({
		...s(t, n),
		type: e
	}), m = {
		success: p("success"),
		error: p("error"),
		info: p("info"),
		warning: p("warning"),
		loading: p("loading"),
		promise(e, t, n) {
			let r = l({
				...s(t.loading, n),
				type: "loading"
			}), i = (e, t, n) => {
				if (t === void 0) return d(r, "imperative");
				let i = typeof t == "function" ? t(n) : t;
				u(r, {
					...s(i),
					type: e
				});
			};
			return (typeof e == "function" ? e() : e).then((e) => i("success", t.success, e), (e) => i("error", t.error, e)), r;
		},
		update: u,
		dismiss(e) {
			for (let t of e === void 0 ? n : n.filter((t) => t.id === e)) d(t.id, "imperative");
		},
		toasts: () => n,
		subscribe(e) {
			return r.add(e), () => {
				r.delete(e);
			};
		}
	};
	return Object.assign(f, m), ht.set(f, {
		close: d,
		attachRegion(e) {
			if (!e) return () => {};
			i++, o();
			let t = !0;
			return () => {
				t && (t = !1, i--, o());
			};
		},
		hasPlacedRegion: () => i > 0
	}), f;
}
var vt = globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.toast@1")] ??= _t();
// node_modules/@ui-sdk/react/dist/button.js
function yt({ disabled: e, focusableWhenDisabled: t, type: n, pendingAnnouncement: r, debug: i, onClick: a, render: o, ...s }) {
	let c = le(ct, {
		disabled: e,
		focusableWhenDisabled: t,
		type: n,
		pendingAnnouncement: r,
		debug: i
	}), l = (e) => {
		c.api.internal.press(e.nativeEvent, (t) => a?.(e, t)), e.nativeEvent.defaultPrevented && !e.isDefaultPrevented() && e.preventDefault();
	};
	return A(c, "root", {}, {
		...s,
		render: (e, t) => j("button", {
			...e,
			onClick: l
		}, o, t)
	}, "button");
}
// src/components/liquid-glass/glass-button.tsx
var bt = {
	sm: "h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",
	md: "h-10 gap-2 px-5 text-sm [&_svg]:size-4",
	lg: "h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",
	xl: "h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"
}, xt = {
	clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
	tinted: ""
};
function St({ children: e, material: t = "clear", size: n = "md", icon: r, iconPosition: i = "end", tint: a, pull: o = !0, asChild: c = !1, tempo: u, className: d = "", type: f = "button", ...p }) {
	let m = c ? `${z.Children.only(e).props.className ?? ""} ${d}` : d, h = `inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(m) ? "" : "rounded-full"} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${bt[n]} ${xt[t]}`, g = (e) => /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [
		/* @__PURE__ */ (0, B.jsx)(l, {
			material: t,
			tint: a,
			pull: o
		}),
		r && i === "start" && /* @__PURE__ */ (0, B.jsx)(s, { children: r }),
		/* @__PURE__ */ (0, B.jsx)(s, { children: e }),
		r && i === "end" && /* @__PURE__ */ (0, B.jsx)(s, { children: r })
	] });
	if (c) {
		let t = z.Children.only(e);
		return (0, z.cloneElement)(t, {
			...p,
			"data-glass-host": "",
			"data-glass-tempo": u,
			className: `${h} ${t.props.className ?? ""} ${d}`
		}, g(t.props.children));
	}
	return /* @__PURE__ */ (0, B.jsx)(yt, {
		"data-glass-host": "",
		"data-glass-tempo": u,
		type: f,
		className: `${h} ${d}`,
		...p,
		children: g(e)
	});
}
// src/components/liquid-glass/glass-slide-to-confirm.tsx
var Ct = 80, wt = {
	speed: .6,
	from: .5,
	window: 80
}, Tt = Ct * 1.35 / 120, Et = .12, Dt = .2, Ot = .12, kt = {
	omega: 17,
	zeta: .8
}, At = .2, jt = .74, Mt = .043, Nt = 1.35, Pt = .8, Ft = {
	omega: 24,
	zeta: .32
}, It = .78, Lt = 16, Rt = .75, zt = 1.15, Bt = .2, Vt = .6, Ht = "transition-[filter] duration-200 [[data-glass-traveling]_&]:[filter:drop-shadow(0_0_5px_rgb(255_255_255/0.35))]", Ut = .8, V = 6, Wt = "inset(8px 0 round 999px)", Gt = .9, Kt = 4200, qt = {
	seconds: 2,
	spread: 2,
	reach: 75
}, Jt = (e) => {
	let t = `linear-gradient(90deg,#0000,#000,#0000) center / ${2 * qt.spread * e}px 100% no-repeat`;
	return {
		mask: t,
		WebkitMask: t
	};
}, Yt = .6, Xt = {
	omega: 18,
	zeta: 1
}, Zt = {
	omega: 40,
	zeta: 1
}, Qt = {
	omega: 20,
	zeta: 1
}, $t = {
	omega: 30,
	zeta: 1
}, en = .25, tn = 4, nn = .75, rn = .09, an = .12, on = 29, sn = 18.7, cn = .99, ln = {
	omega: 13.4,
	zeta: 1
}, un = {
	omega: 22,
	zeta: .75
}, dn = {
	sm: {
		host: "h-10 text-[13px] [&_svg]:size-4",
		thumb: "size-8",
		fill: "h-12 w-8",
		label: "left-10",
		copy: "left-9 h-10"
	},
	md: {
		host: "h-12 text-sm [&_svg]:size-[18px]",
		thumb: "size-10",
		fill: "h-14 w-10",
		label: "left-12",
		copy: "left-11 h-12"
	},
	lg: {
		host: "h-14 text-[15px] [&_svg]:size-5",
		thumb: "size-12",
		fill: "h-16 w-12",
		label: "left-14",
		copy: "left-[52px] h-14"
	},
	xl: {
		host: "h-24 text-[20px] [&_svg]:size-8",
		thumb: "size-[88px]",
		fill: "h-[104px] w-[88px]",
		label: "left-24",
		copy: "left-[92px] h-24"
	}
}, fn = {
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round"
}, pn = [
	9.5,
	5.5,
	16,
	12,
	9.5,
	18.5
], mn = [
	4.5,
	12.75,
	10.5,
	18.75,
	19.5,
	5.25
], hn = (e) => {
	let t = pn.map((t, n) => +_(t, mn[n], e).toFixed(2));
	return `M${t[0]} ${t[1]}L${t[2]} ${t[3]}L${t[4]} ${t[5]}`;
}, gn = () => /* @__PURE__ */ (0, B.jsx)("svg", {
	...fn,
	strokeWidth: "2.5",
	"data-glass-spin": "",
	children: /* @__PURE__ */ (0, B.jsx)("path", { d: "M21 12a9 9 0 1 1-6.22-8.56" })
});
function _n({ children: e, onConfirm: t, onConfirmError: n, pendingLabel: r, successLabel: i, errorLabel: s, threshold: l = .9, resetAfter: u = 0, hint: d = !0, shimmer: b = !0, icon: x, size: S = "md", fillClassName: C = "bg-[#3291FF] text-white", fill: w = !0, mirror: ee = !1, disabled: T = !1, className: te = "" }) {
	let ne = dn[S], [E, re] = (0, z.useState)("idle"), [ie, ae] = (0, z.useState)(!1), [D, O] = (0, z.useState)(!1), oe = (0, z.useRef)(null), se = (0, z.useRef)(null), ce = (0, z.useRef)(null), k = (0, z.useRef)(!0), A = (0, z.useRef)(""), le = (e) => {
		re("idle"), ae(e), ce.current?.unlock();
	}, ue = async () => {
		O(!0), ae(!1), re("pending");
		try {
			await t(), k.current && re("success");
		} catch (e) {
			k.current && le(!0), n?.(e);
		}
	}, j = ie ? s ?? e : e, M = b && !ie && !T, N = (0, z.useRef)({
		run: ue,
		threshold: l,
		hint: d,
		disabled: T,
		state: E,
		fill: w,
		mirror: ee,
		shimmers: M
	});
	N.current = {
		run: ue,
		threshold: l,
		hint: d,
		disabled: T,
		state: E,
		fill: w,
		mirror: ee,
		shimmers: M
	}, (0, z.useEffect)(() => (k.current = !0, () => {
		k.current = !1;
	}), []), (0, z.useEffect)(() => ce.current?.wake(), [E, M]), (0, z.useEffect)(() => {
		if (E !== "success" || !u) return;
		let e = setTimeout(() => le(!1), u);
		return () => clearTimeout(e);
	}, [E, u]), (0, z.useEffect)(() => {
		let e = oe.current, t = se.current, n = t?.getContext("2d");
		if (!e || !t || !n) return;
		let r = (t) => e.querySelector(`[data-glass-slide="${t}"]`), i = r("track"), s = r("bed"), c = r("label"), l = r("fill"), u = r("copy"), d = r("status"), b = r("thumb"), x = r("disc"), S = r("done"), C = r("mark"), w = r("glyph"), ee = r("spinner"), T = r("check");
		if (!i || !s || !c || !l || !u || !d || !b || !x || !S || !C || !ee || !T) return;
		let te = C.querySelector("[data-glass-slide=\"ink\"]"), ne = T.querySelector("path"), E = m(), re = window.matchMedia("(prefers-reduced-motion: reduce)"), ie = 0, ae = 0, D = 0, O = 0, k = 1, A = [
			1,
			1,
			1
		], le = [
			.2,
			.57,
			1
		], ue = [
			1,
			1,
			1
		], j = "none", M = N.current.state !== "idle", de = M, fe = !1, P = 0, pe = 0, me = -1, F = [], I = 0, he = 0, ge = !1, _e = !1, ve = "", L = {
			x: 0,
			v: 0
		}, R = {
			x: 0,
			v: 0
		}, ye = 1, be = 1, xe = 0, Se = {
			x: 0,
			v: 0
		}, Ce = 8, we = 8, Te = !1, Ee = "", De = !1, Oe = !1, ke = {
			x: 0,
			v: 0
		}, Ae = {
			x: +!!M,
			v: 0
		}, je = {
			x: 0,
			v: 0
		}, Me = {
			x: 0,
			v: 0
		}, Ne = {
			x: 0,
			v: 0
		}, Pe = {
			x: 0,
			v: 0
		}, Fe = {
			x: 0,
			v: 0
		}, Ie = {
			x: 0,
			v: 0
		}, Le = N.current.state === "success", Re = "", ze = !1, Be = !1, Ve = [], He = () => {
			let e = r("band"), t = e?.firstElementChild, n = !!e && !!t && N.current.shimmers && nt.visible && !ze && !re.matches;
			if (n === Be || (Be = n, Ve.forEach((e) => e.cancel()), Ve = [], !n || !e || !t)) return;
			let i = `translateX(${qt.reach}%)`, a = `translateX(${-qt.reach}%)`, o = {
				duration: qt.seconds * 1e3,
				iterations: 1e400
			};
			Ve = [e.animate({ transform: [a, i] }, o), t.animate({ transform: [i, a] }, o)];
		}, Ue = null, We = null, Ge = "", Ke = () => void (Ge = ""), qe = (e, t) => {
			let n = Be ? r("band") : null, i = n?.firstElementChild;
			if (!n || !i) return;
			let o = i.getBoundingClientRect(), s = n.getBoundingClientRect(), u = Math.ceil(o.width), d = Math.ceil(o.height), f = (Ue ??= document.createElement("canvas")).getContext("2d"), p = (We ??= document.createElement("canvas")).getContext("2d");
			if (!f || !p || !u || !d) return;
			let m = Math.min(2, window.devicePixelRatio || 1);
			Ue.width = Math.ceil(u * m), Ue.height = Math.ceil(d * m);
			let h = getComputedStyle(i), g = `${u}|${d}|${m}|${i.textContent}|${h.color}|${h.font}|${h.letterSpacing}|${h.textTransform}|${h.direction}|${document.documentElement.lang}`;
			g !== Ge && (Ge = g, We.width = Ue.width, We.height = Ue.height, p.setTransform(m, 0, 0, m, 0, 0), a(p, i, { origin: o })), f.drawImage(We, 0, 0), f.setTransform(m, 0, 0, m, 0, 0);
			let _ = s.left + s.width / 2 - o.left, v = qt.spread * (i.textContent ?? "").length, y = f.createLinearGradient(_ - v, 0, _ + v, 0);
			if (y.addColorStop(0, "rgba(0,0,0,0)"), y.addColorStop(.5, "#000"), y.addColorStop(1, "rgba(0,0,0,0)"), f.globalCompositeOperation = "destination-in", f.fillStyle = y, f.fillRect(0, 0, u, d), e.save(), Ee !== "hidden") {
				let n = l.getBoundingClientRect().right - t.left;
				e.beginPath(), e.rect(n, -1e4, 2e4, 2e4), e.clip();
			}
			e.globalAlpha = Number(c.style.opacity || 1), e.drawImage(Ue, o.left - t.left, o.top - t.top, u, d), e.restore();
		}, z = () => {
			if (ie = e.offsetWidth, ae = e.offsetHeight, D = b.offsetWidth, O = (ae - D) / 2, k = Math.max(1, ie - ae), Ce = Math.max(0, -s.offsetTop), we = Math.max(0, O - l.offsetTop), e.style.setProperty("--glass-slide-ink", getComputedStyle(l).color), u.style.width = `${ie - ae}px`, de && j === "none" && (L.x = R.x = k), E) {
				let t = E.resolveColor(getComputedStyle(x).backgroundColor);
				A = [
					t[0],
					t[1],
					t[2]
				];
				let n = E.resolveColor(getComputedStyle(S).backgroundColor);
				le = [
					n[0],
					n[1],
					n[2]
				];
				let r = E.resolveColor(f(e.parentElement));
				ue = [
					r[0],
					r[1],
					r[2]
				];
			}
		}, B = () => {
			let t = h(L.x / k), n = h(Ae.x), r = n * k, a = D / 2, o = j === "drag" ? 0 : Math.max(0, -L.x), f = Math.min(Bt, zt * o / D), p = Math.max(L.x, -(O + a * f));
			xe = p;
			let m = Math.min(0, xe + a * f), g = Math.max(0, R.x - r - m), y = Math.max(0, xe - r - m), E = y - g, re = 12 * t, oe = h(Math.abs(L.v) / (22 * D)), se = Math.min(Lt, Rt * Math.min(O, Math.max(0, -p))), ce = Math.min(Lt, It * Math.max(0, p - k));
			ye = (1 + Dt * oe) * (1 - f) * (1 + an * Fe.x), be = (1 - Ot * oe) * (1 + Vt * f) * (1 + an * Ie.x), x.style.scale = Math.abs(ye - 1) > .004 || Math.abs(be - 1) > .004 ? `${ye.toFixed(3)} ${be.toFixed(3)}` : "";
			let A = String(+((1 - .7 * t) * (1 - v(0, 1 / 3, n))).toFixed(3)), le = Math.max(0, Se.x) * Mt * ae * (1 + Pt * oe), ue = Nt * D / 2;
			b.style.translate = `${xe.toFixed(2)}px`, i.style.left = `${(r - se).toFixed(2)}px`, i.style.right = `${(-ce).toFixed(2)}px`, l.style.translate = `${(r + m).toFixed(2)}px`, l.style.width = `${(Math.max(g, y) + D).toFixed(2)}px`;
			let M = le * Ut;
			if (E > .5 || M > .02) {
				let e = g + a, t = y + a, n = (e) => M * Math.exp(-(((e - t) / ue) ** 2)), r = Math.max(1, Math.round((e - a) / 6)), i = "", o = "";
				for (let t = 0; t <= r; t++) {
					let s = a + (e - a) * t / r, c = n(s);
					i += `L${s.toFixed(1)} ${(we - c).toFixed(2)}`, o = `L${s.toFixed(1)} ${(we + D + c).toFixed(2)}${o}`;
				}
				let s = e, c = "", u = "";
				if (E > .5) {
					let r = Math.min(At * E, jt * a), i = (e + E / 2).toFixed(1), o = (we + r).toFixed(2), l = (we + D - r).toFixed(2);
					c = `C${i} ${o} ${i} ${o} ${t.toFixed(1)} ${(we - n(t)).toFixed(2)}`, u = `C${i} ${l} ${i} ${l} ${e.toFixed(1)} ${(we + D + n(e)).toFixed(2)}`, s = t;
				}
				let d = n(a), f = n(s), p = (e) => `A${a} ${(a + e).toFixed(2)} 0 0 1 `;
				l.style.clipPath = `path('M${a} ${(we - d).toFixed(2)}${i}${c}${p(f)}${s.toFixed(1)} ${(we + D + f).toFixed(2)}${u}${o}${p(d)}${a} ${(we - d).toFixed(2)}Z')`, Te = !0;
			} else Te &&= (l.style.clipPath = Wt, !1);
			let de = Math.max(g, y) - .5, fe = N.current.fill ? _(_e ? h(ke.x) : 0, 1, h(de / V)) : 0, P = fe < .01 ? "hidden" : fe > .99 ? "" : String(+fe.toFixed(3));
			P !== Ee && (Ee = P, l.style.visibility = P === "hidden" ? "hidden" : "", l.style.opacity = P === "hidden" ? "" : P);
			let pe = ie - r + se + ce;
			if (le > .02 && pe - ae > 1) {
				let e = ae / 2, t = O + xe + D / 2 - r + se, n = (e) => le * Math.exp(-(((e - t) / ue) ** 2)), i = Math.max(2, Math.round((pe - ae) / 6)), a = "", o = "";
				for (let t = 0; t <= i; t++) {
					let r = e + (pe - ae) * t / i, s = n(r);
					a += `L${r.toFixed(1)} ${(Ce - s).toFixed(2)}`, o = `L${r.toFixed(1)} ${(Ce + ae + s).toFixed(2)}${o}`;
				}
				let c = n(e), l = n(pe - e), u = (t) => `A${e} ${(e + t).toFixed(2)} 0 0 1 `;
				s.style.clipPath = `path('M${e} ${(Ce - c).toFixed(2)}${a}${u(l)}${(pe - e).toFixed(1)} ${(Ce + ae + l).toFixed(2)}${o}${u(c)}${e} ${(Ce - c).toFixed(2)}Z')`, Oe = !0;
			} else Oe &&= (s.style.clipPath = Wt, !1);
			c.style.translate = `${re.toFixed(2)}px`, c.style.opacity = A, ze = +A < .01, u.style.translate = `${(re - r - m).toFixed(2)}px`, u.style.opacity = A, d.style.opacity = String(+v(.5, 1, n).toFixed(3));
			let me = +h(je.x).toFixed(3), F = +h(Me.x).toFixed(3), I = +h(Ne.x).toFixed(3), he = +h(Pe.x).toFixed(3), ge = `${me} ${F} ${I} ${he} ${_e}`;
			if (ge !== Re) {
				if (Re = ge, S.style.opacity = _e ? "0" : String(+Math.sqrt(F).toFixed(3)), s.style.opacity = F > 0 ? String(+(1 - F).toFixed(3)) : "", x.style.opacity = F > 0 && !_e ? String(+(1 - F).toFixed(3)) : "", C.style.opacity = String(+((1 - me) * (1 - he)).toFixed(3)), ee.style.opacity = String(me), T.style.opacity = String(+((1 - me) * he).toFixed(3)), te && ne) {
					let e = hn(I);
					te.setAttribute("d", e), ne.setAttribute("d", e);
				} else if (w) {
					let e = he > 0 && he < 1;
					w.style.scale = e ? String(+_(1, en, he).toFixed(3)) : "", w.style.filter = e ? `blur(${+(tn * he).toFixed(2)}px)` : "", T.style.scale = e ? String(+_(en, 1, he).toFixed(3)) : "", T.style.filter = e ? `blur(${+(tn * (1 - he)).toFixed(2)}px)` : "";
				}
			}
			let De = String(Math.round(t * 100));
			De !== ve && e.setAttribute("aria-valuenow", ve = De);
		}, Je = () => {
			_e && (_e = !1, ke.x = ke.v = 0, delete e.dataset.glassMoving, delete e.dataset.glassTraveling, nt.dirty = !0);
		}, Ye = () => {
			!_e && E && nt.visible && !re.matches && (z(), _e = !0);
		}, Xe = () => {
			M = !0, j = "none", e.style.cursor = "";
		}, Ze = (t, n) => {
			let r = M ? k : 0;
			j === "drag" ? r = P < 0 ? O * P / (D / 2 - P) : Math.min(P, k) : j === "keys" ? r = he * k : j === "hold" && (I = n ? 1 : Math.min(1, I + t / Gt), r = I * k, I >= 1 && Xe());
			let i = !1;
			if (n) L.x = R.x = r, L.v = R.v = Se.x = Se.v = 0, Je();
			else {
				let n = j === "drag" || j === "hold";
				j !== "none" && (De = !1);
				let a = p(L, r, n ? g.drag : De ? un : g.slide, t);
				a || (De = !1);
				let o = _e && (n || Math.abs(L.x - r) > D * .06), s = _e && p(ke, +!!o, g.press, t);
				if (_e) {
					let t = M && j === "none" && !N.current.fill && ke.x > .5;
					!o && !t ? delete e.dataset.glassTraveling : "glassMoving" in e.dataset && (e.dataset.glassTraveling = "");
				}
				let c = p(R, L.x, kt, t), l = p(Se, +!!n, Ft, t);
				i = a || s || c || l;
			}
			M && !de && !fe && Math.abs(L.x - k) <= D * .06 && (de = !0, ge = !0, N.current.run());
			let a = +!!de, o = !1;
			n ? (Ae.x = a, Ae.v = 0) : o = p(Ae, a, ln, t);
			let s = !1;
			fe && Ae.x <= rn && (fe = M = !1, s = De = !0);
			let c = N.current.state, l = c === "success" && j === "none" && Ae.x > cn;
			l && !Le && !n && (Fe.v += on, Ie.v += sn, E?.light(nt, {
				on: x,
				press: !0,
				brief: !0
			})), Le = l;
			let u = +(c === "pending" && Ae.x > Yt), d = l || c !== "success" && Me.x > .5 && Ae.x > nn ? 1 : 0, f = +!!l, m = !1;
			if (n) je.x = u, Me.x = Pe.x = d, Ne.x = f, Fe.x = Ie.x = 0, je.v = Me.v = Ne.v = Pe.v = Fe.v = Ie.v = 0;
			else {
				let e = p(je, u, u ? Xt : Zt, t), n = p(Me, d, Zt, t), r = p(Ne, f, Qt, t), i = p(Pe, d, te ? Zt : $t, t), a = p(Fe, 0, g.hoverX, t), o = p(Ie, 0, g.hoverY, t);
				m = e || n || r || i || a || o;
			}
			B(), He();
			let h = Be && _e && ke.x > .05;
			return i || o || m || s || h || j === "hold" && !n;
		}, Qe = 0, $e = 0, et = (e) => {
			Qe = 0;
			let t = $e ? Math.min((e - $e) / 1e3, 1 / 30) : 1 / 60;
			$e = e, Ze(t, re.matches) ? Qe = requestAnimationFrame(et) : $e = 0;
		}, tt = () => {
			E ? E.wake() : Qe ||= requestAnimationFrame(et);
		}, nt = {
			canvas: t,
			ctx: n,
			dirty: !1,
			visible: !1,
			step: Ze,
			lens: (n) => {
				if (!_e || !E) return null;
				n && (z(), Ke());
				let r = h(ke.x, -.12, 1.15), i = h(ke.x), s = 1 - i, c = N.current.state === "idle" ? 0 : 72, l = Math.round(D * .75 + 12) + Lt + c, u = Math.round(D * .3 + 6) + c, d = Math.round(D * 1.1 + 8) + c, f = e.getBoundingClientRect(), p = O + xe + D / 2, m = E;
				return {
					left: -l,
					top: -u,
					width: ie + 2 * l,
					height: ae + u + d,
					unit: D / Ct,
					cx: l + p,
					cy: u + ae / 2,
					hx: D / 2 * (1 + Et * r) * ye,
					hy: D / 2 * (1 + Et * r) * be,
					radius: 999,
					bodyX: 0,
					bevel: _(Ct * .42, 62 * Tt, i),
					shadow: .12 * _(.55, 1, i),
					shadowSoftness: 34 * Tt * _(.6, 1, i),
					shadowOffset: 22 * Tt * _(.5, 1, i),
					strength: 1,
					color: y(A, le, h(Me.x)),
					surface: ue,
					edgeClear: 0,
					refraction: {
						paint: (n) => {
							n.translate(l, u), a(n, e, {
								origin: f,
								skip: (e) => e === t || e === b || e.dataset.glassSlide === "band",
								onStale: () => {
									nt.dirty = !0, m.wake();
								}
							}), qe(n, f);
						},
						refract: _(6, 37, i) * Tt * _(.06, 1, i),
						magnify: .12 * i,
						dispersion: .12 * i,
						blurCenter: _(.35, 4, s),
						blurEdge: _(2.2, 4, s),
						frost: s,
						part: !0
					},
					cursorLight: !0,
					pointerLight: !0,
					reflection: N.current.mirror ? {
						height: D,
						paint: (e, n) => {
							o(e, document.body, {
								left: f.left - l,
								top: f.top - u,
								width: ie + 2 * l,
								height: ae + u + d
							}, n, {
								skip: (e) => e === t || e === b || e.hasAttribute("data-glass-skip"),
								onStale: () => {
									nt.dirty = !0, m.wake();
								}
							});
						}
					} : void 0,
					screenX: f.left + p,
					screenY: f.top + ae / 2
				};
			},
			drawn: () => {
				!_e || "glassMoving" in e.dataset || (e.dataset.glassMoving = "", (j !== "none" || ke.x > .05) && (e.dataset.glassTraveling = ""));
			},
			lost: () => {
				E = null, Je(), tt();
			}
		}, rt = () => !M && !N.current.disabled && N.current.state === "idle", it = (t) => t.clientX - e.getBoundingClientRect().left, at = (e) => {
			if (j !== "drag" || e.pointerId !== me) return;
			P = it(e) - pe;
			let t = e.timeStamp;
			for (F.push({
				x: P,
				t
			}); F.length > 2 && t - F[0].t > wt.window;) F.shift();
			P >= k && Xe(), tt();
		}, ot = (t) => {
			if (j !== "drag" || t.pointerId !== me) return;
			me = -1, e.style.cursor = "";
			let n = h(P, 0, k) / k, r = F[0], i = r && t.timeStamp - r.t > 0 && t.timeStamp - r.t <= wt.window * 2 ? (P - r.x) / (t.timeStamp - r.t) : 0;
			F = [], t.type === "pointerup" && (n >= N.current.threshold || n >= wt.from && i >= wt.speed) ? Xe() : j = "none", tt();
		}, st = (t) => {
			if (t.button !== 0 || j === "drag" || !rt()) return;
			let n = it(t), r = O + L.x;
			if (!(n < r - 10 || n > r + D + 10)) {
				ge = !0, j = "drag", me = t.pointerId, pe = n - L.x, P = L.x, F = [{
					x: L.x,
					t: t.timeStamp
				}];
				try {
					e.setPointerCapture(t.pointerId);
				} catch {}
				e.style.cursor = "grabbing", Ye(), tt();
			}
		}, ct = (e) => {
			if (!rt()) return;
			let t = e.key, n = t === "ArrowRight" || t === "ArrowUp" ? .1 : t === "ArrowLeft" || t === "ArrowDown" ? -.1 : t === "PageUp" ? .25 : t === "PageDown" ? -.25 : 0, r = t === " " || t === "Enter";
			(n || r || t === "Home" || t === "End") && (e.preventDefault(), j === "drag" || r && e.repeat || (ge = !0, r ? (j = "hold", I = h(L.x / k)) : (he = t === "Home" ? 0 : t === "End" ? 1 : h((j === "keys" ? he : 0) + n), j = "keys", he >= .999 ? Xe() : he <= .001 && (j = "none")), Ye(), tt()));
		}, lt = () => {
			(j === "hold" || j === "keys") && (j = "none", tt());
		}, ut = (e) => {
			j === "hold" && (e.key === " " || e.key === "Enter") && lt();
		};
		ce.current = {
			unlock: () => {
				M && (de = !1, fe = !0, j = "none", tt());
			},
			wake: () => {
				He(), tt();
			}
		}, e.addEventListener("pointerdown", st), e.addEventListener("pointermove", at), e.addEventListener("pointerup", ot), e.addEventListener("pointercancel", ot), e.addEventListener("keydown", ct), e.addEventListener("keyup", ut), e.addEventListener("blur", lt);
		let dt = new IntersectionObserver(([e]) => {
			nt.visible = e.isIntersecting, nt.visible && (Ye(), nt.dirty = !0, tt()), He();
		});
		dt.observe(e);
		let ft = new ResizeObserver(() => {
			z(), B(), _e && (nt.dirty = !0), tt();
		});
		ft.observe(e), document.fonts?.addEventListener("loadingdone", Ke);
		let pt = setInterval(() => {
			!ge && N.current.hint && rt() && j === "none" && nt.visible && !re.matches && !document.hidden && (L.v = 8 * D, tt());
		}, Kt);
		return z(), B(), E?.add(nt), () => {
			E?.remove(nt), cancelAnimationFrame(Qe), clearInterval(pt), Ve.forEach((e) => e.cancel()), n.clearRect(0, 0, t.width, t.height), dt.disconnect(), ft.disconnect(), document.fonts?.removeEventListener("loadingdone", Ke), e.removeEventListener("pointerdown", st), e.removeEventListener("pointermove", at), e.removeEventListener("pointerup", ot), e.removeEventListener("pointercancel", ot), e.removeEventListener("keydown", ct), e.removeEventListener("keyup", ut), e.removeEventListener("blur", lt), e.style.cursor = "", delete e.dataset.glassMoving, delete e.dataset.glassTraveling, e.style.removeProperty("--glass-slide-ink"), ce.current = null;
		};
	}, []);
	let de = D ? { "data-glass-in": "" } : {}, fe = E === "pending" ? r ?? "" : E === "success" ? i ?? "" : "";
	fe && (A.current = fe);
	let P = "absolute flex items-center justify-center overflow-hidden px-2", pe = "absolute inset-0 flex items-center justify-center opacity-0";
	return /* @__PURE__ */ (0, B.jsxs)("div", {
		ref: oe,
		role: "slider",
		tabIndex: T ? -1 : 0,
		"aria-label": e,
		"aria-valuemin": 0,
		"aria-valuemax": 100,
		"aria-valuenow": E === "idle" ? 0 : 100,
		"aria-valuetext": fe || void 0,
		"aria-busy": E === "pending",
		"aria-disabled": T || E !== "idle" || void 0,
		"data-glass-host": "",
		"data-state": E,
		"data-disabled": T ? "" : void 0,
		className: `relative isolate block w-full cursor-grab touch-pan-y [-webkit-tap-highlight-color:transparent] rounded-full font-medium whitespace-nowrap text-neutral-600 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 aria-disabled:cursor-default data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:text-neutral-300 ${ne.host} ${te}`,
		children: [
			/* @__PURE__ */ (0, B.jsx)(c, {}),
			/* @__PURE__ */ (0, B.jsx)("canvas", {
				ref: se,
				"aria-hidden": !0,
				style: {
					position: "absolute",
					zIndex: 30,
					maxWidth: "none",
					pointerEvents: "none",
					width: 0,
					height: 0
				}
			}),
			/* @__PURE__ */ (0, B.jsxs)("span", {
				"aria-hidden": !0,
				"data-glass-slide": "track",
				className: "absolute inset-y-0 right-0 left-0",
				children: [
					/* @__PURE__ */ (0, B.jsx)("span", {
						"data-glass-slide": "bed",
						className: "absolute inset-x-0 -inset-y-2 rounded-full bg-black/[0.06] dark:bg-white/[0.1]",
						style: { clipPath: Wt }
					}),
					/* @__PURE__ */ (0, B.jsx)("span", {
						"data-glass-slide": "done",
						className: `absolute inset-0 rounded-full opacity-0 ${C}`
					}),
					/* @__PURE__ */ (0, B.jsx)("span", {
						"data-glass-slide": "status",
						className: "absolute top-0 right-full flex h-full items-center pr-3 text-neutral-900 opacity-0 dark:text-white",
						children: /* @__PURE__ */ (0, B.jsx)("span", {
							...de,
							children: A.current
						}, A.current)
					})
				]
			}),
			/* @__PURE__ */ (0, B.jsx)("span", {
				"aria-hidden": !0,
				"data-glass-slide": "label",
				className: `${P} inset-y-0 right-0 ${ne.label} ${ie ? "text-red-600 dark:text-red-400" : ""}`,
				children: M ? /* @__PURE__ */ (0, B.jsxs)("span", {
					className: "relative",
					children: [/* @__PURE__ */ (0, B.jsx)("span", {
						className: "motion-safe:text-neutral-400 dark:motion-safe:text-neutral-500",
						children: j
					}), /* @__PURE__ */ (0, B.jsx)("span", {
						"data-glass-slide": "band",
						className: "absolute inset-0 [transform:translateX(-75%)] text-black motion-reduce:hidden dark:text-white",
						style: Jt(j.length),
						children: /* @__PURE__ */ (0, B.jsx)("span", {
							className: "absolute inset-0 [transform:translateX(75%)]",
							children: j
						})
					})]
				}) : j
			}),
			/* @__PURE__ */ (0, B.jsx)("span", {
				"aria-hidden": !0,
				"data-glass-slide": "fill",
				className: `absolute -top-1 left-1 overflow-hidden rounded-full ${ne.fill} ${C}`,
				style: { clipPath: Wt },
				children: /* @__PURE__ */ (0, B.jsx)("span", {
					"data-glass-slide": "copy",
					className: `${P} top-1 ${ne.copy}`,
					children: j
				})
			}),
			/* @__PURE__ */ (0, B.jsxs)("span", {
				"aria-hidden": !0,
				"data-glass-slide": "thumb",
				className: `absolute top-1 left-1 z-40 flex items-center justify-center text-neutral-900 transition-colors duration-150 ${w ? "[[data-glass-traveling]_&]:text-[color:var(--glass-slide-ink)]" : "dark:[[data-glass-traveling]_&]:text-white"} [&_svg]:shrink-0 ${ne.thumb}`,
				children: [
					/* @__PURE__ */ (0, B.jsx)("span", {
						"data-glass-slide": "disc",
						className: "absolute inset-0 rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.14),0_3px_8px_rgb(0_0_0/0.12)] [[data-glass-moving]_&]:opacity-0"
					}),
					/* @__PURE__ */ (0, B.jsx)("span", {
						"data-glass-slide": "mark",
						className: `relative flex ${ee ? Ht : ""}`,
						children: /* @__PURE__ */ (0, B.jsx)("span", {
							"data-glass-slide": "glyph",
							className: "flex",
							children: x ?? /* @__PURE__ */ (0, B.jsx)("svg", {
								...fn,
								strokeWidth: "2.25",
								children: /* @__PURE__ */ (0, B.jsx)("path", {
									"data-glass-slide": "ink",
									d: hn(0)
								})
							})
						})
					}),
					/* @__PURE__ */ (0, B.jsx)("span", {
						"data-glass-slide": "spinner",
						className: pe,
						children: /* @__PURE__ */ (0, B.jsx)(gn, {})
					}),
					/* @__PURE__ */ (0, B.jsx)("span", {
						"data-glass-slide": "check",
						className: `${pe} text-[color:var(--glass-slide-ink)]`,
						children: /* @__PURE__ */ (0, B.jsx)("svg", {
							...fn,
							strokeWidth: x ? 2.5 : 2.25,
							children: /* @__PURE__ */ (0, B.jsx)("path", { d: hn(1) })
						})
					})
				]
			}),
			/* @__PURE__ */ (0, B.jsx)("span", {
				role: "status",
				className: "sr-only",
				children: fe || (ie ? s ?? "" : "")
			})
		]
	});
}
// src/components/liquid-glass/glass-card.tsx
var vn = {
	bendMode: "radial",
	borderColor: "#000000",
	borderAlpha: 0,
	borderWidth: .95,
	outlineColor: "#000000",
	outlineAlpha: 0,
	outlineWidth: .1,
	frostMix: 1,
	frostEdge: 1,
	saturation: 1.5,
	refraction: 1,
	bendDepth: .7,
	bendCurve: 12,
	dispersion: 0,
	magnify: 0,
	light: 0,
	cursorLight: !1,
	shadow: 0
}, yn = "0 16.5px 36px rgba(0, 0, 0, 0.08), 0 26.4px 55.9px rgba(0, 0, 0, 0.08)", bn = .85, xn = {
	tintColor: "#282828",
	tint: .62,
	borderColor: "#ffffff",
	borderAlpha: .45,
	outlineColor: "#000000",
	outlineAlpha: .17
}, Sn = 3, Cn = {
	clear: "border border-transparent bg-white/(--glass-card-tint) text-neutral-900 backdrop-blur-(--glass-card-blur) backdrop-saturate-150 dark:border-white/45 dark:bg-[#282828]/(--glass-card-tint-dark) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
	tinted: ""
};
function wn({ children: e, material: t = "clear", tint: n, blur: r = Sn, live: i = !1, optics: a, className: o = "", style: s, ...c }) {
	let u = /(^|\s)!?rounded-/.test(o) ? "" : "rounded-[28px]", d = {
		"--glass-card-tint": `${Math.min(1, Math.max(0, n ?? bn)) * 100}%`,
		"--glass-card-tint-dark": `${Math.min(1, Math.max(0, n ?? xn.tint)) * 100}%`,
		"--glass-card-blur": `${Math.max(0, r)}px`
	}, f = (0, z.useMemo)(() => ({
		...vn,
		...a,
		dark: {
			tintColor: xn.tintColor,
			tint: n ?? xn.tint,
			borderColor: a?.borderColor ?? xn.borderColor,
			borderAlpha: a?.borderAlpha ?? xn.borderAlpha,
			outlineColor: a?.outlineColor ?? xn.outlineColor,
			outlineAlpha: a?.outlineAlpha ?? xn.outlineAlpha,
			...a?.dark
		}
	}), [a, n]);
	return /* @__PURE__ */ (0, B.jsxs)("div", {
		"data-glass-host": "",
		className: `${u} ${Cn[t]} ${o}`,
		style: {
			...d,
			...s
		},
		...c,
		children: [
			/* @__PURE__ */ (0, B.jsx)(l, {
				material: t,
				tint: n ?? bn,
				blur: r,
				live: i,
				swell: !1,
				optics: f
			}),
			/* @__PURE__ */ (0, B.jsx)("span", {
				"aria-hidden": !0,
				className: "pointer-events-none absolute inset-0 rounded-[inherit]",
				style: {
					zIndex: -2,
					boxShadow: yn
				}
			}),
			e
		]
	});
}
// node_modules/@ui-sdk/core/dist/components/toast/swipe.js
var Tn = 8;
function En(e, t, n) {
	return e === "up" ? -n : e === "down" ? n : e === "left" ? -t : t;
}
function Dn(e) {
	return Math.sign(e) * 4 * Math.log1p(Math.abs(e) / 4);
}
function On(e, t, n, r) {
	let i = (e, t, n) => e < 0 && r.includes(t) || e > 0 && r.includes(n) ? e : Dn(e);
	return n === "x" ? {
		x: i(e, "left", "right"),
		y: 0
	} : {
		x: 0,
		y: i(t, "up", "down")
	};
}
function kn({ x: e, y: t, velocityX: n, velocityY: r, directions: i, threshold: a = 40, flick: o = .3 }) {
	for (let s of i) {
		let i = En(s, e, t), c = En(s, n, r);
		if (i >= a || i > Tn && c >= o) return s;
	}
	return null;
}
function An(e, t, n) {
	if (Math.hypot(e, t) < Tn) return;
	let r = Math.abs(e) > Math.abs(t) ? "x" : "y";
	return (r === "x" ? n.some((e) => e === "left" || e === "right") : n.some((e) => e === "up" || e === "down")) ? r : null;
}
function jn(e, t, n, r, i) {
	let a = {
		x: n.clientX,
		y: n.clientY
	}, o = [{
		x: a.x,
		y: a.y,
		time: n.timeStamp
	}], s = "x";
	e.startOnMove(t, n, {
		pick(e) {
			let t = An(e.clientX - a.x, e.clientY - a.y, r);
			if (t !== void 0) return t !== null && (s = t, i.onStart(s), !0);
		},
		onMove: ({ x: e, y: t, event: n }) => {
			o.push({
				x: e,
				y: t,
				time: n.timeStamp
			}), o.length > 2 && o.shift(), i.onMove(On(e - a.x, t - a.y, s, r));
		},
		onEnd: (e, t) => {
			let [n, c] = o, l = c ? Math.max(1, c.time - n.time) : 1e400, u = e.clientX - a.x, d = e.clientY - a.y, f = t ? null : kn({
				x: s === "x" ? u : 0,
				y: s === "y" ? d : 0,
				velocityX: c ? (c.x - n.x) / l : 0,
				velocityY: c ? (c.y - n.y) / l : 0,
				directions: r
			});
			i.onEnd(f, e);
		}
	});
}
// node_modules/@ui-sdk/core/dist/components/toast/toast-dom.js
var Mn = "@layer ui-sdk {\n:where([data-slot=\"toast-region\"]) { position: fixed; z-index: 2147483000; display: flex; flex-direction: column; max-width: 100vw }\n:where([data-slot=\"toast-region\"][data-side=\"bottom\"]) { bottom: calc(var(--keyboard-inset, 0px) + env(safe-area-inset-bottom, 0px)) }\n:where([data-slot=\"toast-region\"][data-side=\"top\"]) { top: env(safe-area-inset-top, 0px) }\n:where([data-slot=\"toast-region\"][data-align=\"start\"]) { inset-inline-start: env(safe-area-inset-left, 0px) }\n:where([data-slot=\"toast-region\"][data-align=\"end\"]) { inset-inline-end: env(safe-area-inset-right, 0px) }\n:where([data-slot=\"toast-region\"][data-align=\"center\"]) { left: 50%; translate: -50% 0 }\n:where([data-slot=\"toast-list\"]) { margin: 0; padding: 0; list-style: none }\n}";
function Nn(e) {
	_e(e, "ui-sdk-toast-defaults", Mn);
}
function Pn(e, t, n) {
	let r = [e === "top" ? "up" : "down"];
	return t === "end" && r.push(n ? "left" : "right"), t === "start" && r.push(n ? "right" : "left"), r;
}
function Fn(e, t) {
	let n = 0, r = 0, i = /* @__PURE__ */ new Map();
	for (let a of e) {
		if (a.leaving) continue;
		i.set(a.id, {
			index: a.index,
			offset: n
		});
		let e = t.get(a.id) ?? 0;
		n += e, r += e;
	}
	let a = e.find((e) => !e.leaving);
	return {
		layout: i,
		total: r,
		front: a ? t.get(a.id) : 0
	};
}
function In(e) {
	let { style: t } = e, n = t.getPropertyValue("height"), r = t.getPropertyPriority("height");
	t.setProperty("height", "auto", "important");
	let i = getComputedStyle(e), a = parseFloat(i.height);
	if (i.boxSizing !== "border-box") for (let e of ["Top", "Bottom"]) a += parseFloat(i[`padding${e}`]) + parseFloat(i[`border${e}Width`]);
	return t.setProperty("height", n, r), getComputedStyle(e).height, a;
}
function Ln(e, t, n) {
	Number.isNaN(n) ? e.style.removeProperty(t) : e.style.setProperty(t, `${n}px`);
}
function Rn(e, t, n) {
	let r = e.indexOf(t), i = e.filter((e) => e !== t);
	return i.length ? i[Math.min(Math.max(r, 0), i.length - 1)] : n;
}
function zn(e) {
	let t = e.target?.ownerDocument;
	if (!t) return !1;
	let { clientX: n, clientY: r } = e, i = t.caretPositionFromPoint?.(n, r), a = i ? i.offsetNode : t.caretRangeFromPoint?.(n, r)?.startContainer;
	if (a?.nodeType !== Node.TEXT_NODE) return !1;
	for (let e = a.parentElement; e; e = e.parentElement) {
		let { userSelect: t, webkitUserSelect: n } = getComputedStyle(e), r = t || n;
		if (r === "none") return !1;
		if (r && r !== "auto") break;
	}
	let o = t.createRange();
	return o.selectNodeContents(a), Array.from(o.getClientRects()).some((e) => n >= e.left && n <= e.right && r >= e.top && r <= e.bottom);
}
function Bn(e, t) {
	let n = e.ownerDocument, r = n.defaultView ?? window, i = () => t.away("page-hide", n.visibilityState === "hidden"), a = [
		ve(e, "pointerenter", (e) => e.pointerType !== "touch" && t.hover(!0)),
		ve(e, "pointerleave", (e) => e.pointerType !== "touch" && t.hover(!1)),
		ve(e, "focusin", (n) => {
			let r = n.relatedTarget;
			t.focus(!0, r && !e.contains(r) ? r : void 0);
		}),
		ve(e, "focusout", (r) => {
			let i = r.relatedTarget;
			i ? !e.contains(i) && t.focus(!1) : queueMicrotask(() => (!n.hasFocus() || !e.contains(n.activeElement)) && t.focus(!1));
		}),
		ve(r, "blur", () => setTimeout(() => n.activeElement?.tagName !== "IFRAME" && t.away("window-blur", !0))),
		ve(r, "focus", () => t.away("window-blur", !1))
	];
	return n.addEventListener("visibilitychange", i), n.visibilityState === "hidden" && t.away("page-hide", !0), () => {
		a.forEach((e) => e()), n.removeEventListener("visibilitychange", i);
	};
}
// node_modules/@ui-sdk/core/dist/components/toast/toast-timers.js
function Vn(e, t = () => Date.now()) {
	let n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set(), i = [];
	function a(e) {
		e.startedAt !== void 0 && (clearTimeout(e.timer), e.remaining -= t() - e.startedAt, e.startedAt = void 0, e.timer = void 0);
	}
	function o(r, i) {
		i.startedAt === void 0 && Number.isFinite(i.remaining) && (i.startedAt = t(), i.timer = setTimeout(() => {
			i.startedAt = void 0, i.timer = void 0, i.remaining = 0, e(r) === !1 && n.get(r) === i && (i.remaining = i.duration, s());
		}, Math.max(0, i.remaining)));
	}
	function s() {
		let e = new Set(i.map((e) => e.id));
		for (let [t, r] of n) e.has(t) || a(r);
		for (let e of i) {
			let t = n.get(e.id);
			t && t.version === e.version || (t && a(t), t = {
				version: e.version,
				duration: e.duration,
				remaining: e.duration
			}, n.set(e.id, t)), r.size || e.held ? a(t) : o(e.id, t);
		}
	}
	return {
		update(e, t) {
			i = e;
			for (let [e, r] of n) t.has(e) || (a(r), n.delete(e));
			s();
		},
		pause(e) {
			r.has(e) || (r.add(e), s());
		},
		resume(e) {
			r.delete(e) && s();
		},
		isPaused: () => r.size > 0,
		remaining(e) {
			let r = n.get(e);
			if (r) return r.startedAt === void 0 ? r.remaining : r.remaining - (t() - r.startedAt);
		},
		destroy() {
			for (let e of n.values()) a(e);
			n.clear();
		}
	};
}
// node_modules/@ui-sdk/core/dist/components/toast/toast-api.js
var Hn = (e, t) => e.find((e) => e.toast.id === t), Un = (e) => e.alwaysExpanded || e.hovered || e.focused, Wn = (e) => e.some((e) => !e.leaving), Gn = (e) => ({
	items: [],
	toaster: e.toaster ?? vt,
	side: e.side ?? "bottom",
	align: e.align ?? "end",
	maxVisible: e.maxVisible ?? 3,
	alwaysExpanded: !!e.expanded,
	shortcut: e.shortcut === void 0 ? "F6" : e.shortcut,
	label: e.label,
	hovered: !1,
	focused: !1,
	buttons: {}
}), Kn = (e) => ({
	toaster: e.toaster ?? vt,
	side: e.side ?? "bottom",
	align: e.align ?? "end",
	maxVisible: e.maxVisible ?? 3,
	alwaysExpanded: !!e.expanded,
	shortcut: e.shortcut === void 0 ? "F6" : e.shortcut,
	label: e.label
});
function qn(e) {
	let { store: t, options: n, onDestroy: r, element: i } = e, a = be(r), o = pe(), s = () => t.get().toaster, c = n(), l = Vn((e) => b(e, "timeout")), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), f, p, m = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Map(), v = null, y = !1, b = (e, t, n) => gt(s()).close(e, t, n);
	T(e, () => {
		let { buttons: e } = t.get();
		for (let t in e) if (e[t].pending) return !0;
		return !1;
	});
	function x() {
		let { items: e, maxVisible: n } = t.get(), r = s().toasts(), i = r.slice(0, Math.max(0, n)), a = new Set(i.map((e) => e.id)), o = e.filter((e) => !a.has(e.toast.id)).map((e) => e.leaving ? e : {
			...e,
			leaving: !0
		}), c = [...i.map((e, t) => ({
			toast: e,
			index: t,
			leaving: !1
		})), ...o].sort((e, t) => t.toast.order - e.toast.order);
		t.set({ items: c }), C();
		for (let e of i) u.get(e.id) !== e.version && (u.set(e.id, e.version), d.add(e.id));
		let l = new Set(r.map((e) => e.id));
		for (let e of u.keys()) l.has(e) || u.delete(e);
		d.size && ae();
	}
	function C() {
		let e = t.get().items.filter((e) => !e.leaving);
		l.update(e.map(({ toast: e }) => ({
			id: e.id,
			version: e.version,
			duration: e.duration,
			held: g.has(e.id)
		})), new Set(s().toasts().map((e) => e.id)));
	}
	function ne(e) {
		let t = [i("title", e.id), i("description", e.id)].filter((e) => !!e && !e.hidden);
		if (t.length) return t.map((e) => Ce(e).trim()).filter(Boolean).join(". ");
		let n = i("root", e.id);
		return n ? Ce(n).trim() : [e.title, e.description].filter((e) => typeof e == "string").join(". ");
	}
	function ae() {
		let e = Date.now();
		p ??= e, clearTimeout(f), f = setTimeout(D, Math.max(0, Math.min(100, p + 400 - e)));
	}
	function D() {
		f = void 0, p = void 0;
		let e = {
			polite: [],
			assertive: []
		};
		for (let n of t.get().items) {
			if (n.leaving || !d.has(n.toast.id)) continue;
			let t = ne(n.toast);
			t && e[n.toast.priority].push(t);
		}
		d.clear();
		for (let t of ["assertive", "polite"]) e[t].length && ge(e[t].join(". "), { priority: t });
	}
	function O(e) {
		m.delete(e);
		let { items: n } = t.get();
		n.some((t) => t.leaving && t.toast.id === e) && t.set({ items: n.filter((t) => !(t.leaving && t.toast.id === e)) }), Hn(t.get().items, e) || A(e);
	}
	function oe() {
		for (let e of t.get().items) {
			let t = e.toast.id, n = m.get(t);
			if (!e.leaving) {
				n && (n(), m.delete(t));
				continue;
			}
			if (n) continue;
			let r = i("root", t);
			r ? (r.contains(w(r.ownerDocument)) && se(r), m.set(t, me(r, () => O(t)))) : (m.set(t, () => {}), queueMicrotask(() => O(t)));
		}
		ce();
	}
	function se(n) {
		let { items: r } = t.get();
		Rn(E(e, "root").filter(({ el: e, key: t }) => e === n || !Hn(r, t)?.leaving).map(({ el: e }) => e), n, v?.isConnected ? v : void 0)?.focus({ preventScroll: !0 });
	}
	function ce() {
		let e = i("region");
		if (!e) return;
		let { items: n } = t.get(), r = Fn(n.map((e) => ({
			id: e.toast.id,
			index: e.index,
			leaving: e.leaving
		})), h);
		r.front !== void 0 && Ln(e, "--toast-front-height", r.front), Ln(e, "--toast-stack-height", r.total), e.style.setProperty("--toast-count", String(r.layout.size));
		for (let [e, t] of r.layout) {
			let n = i("root", e);
			if (!n) continue;
			n.style.setProperty("--toast-index", String(t.index)), Ln(n, "--toast-offset", t.offset);
			let r = h.get(e);
			r !== void 0 && Ln(n, "--toast-height", r);
		}
	}
	function k(e, n, r) {
		let i = { ...t.get().buttons };
		r ? (i[e] = r, _.set(e, n)) : (delete i[e], _.delete(e)), t.set({ buttons: i });
	}
	function A(e) {
		let n = [..._].filter(([, t]) => t === e).map(([e]) => e);
		if (!n.length) return;
		let r = { ...t.get().buttons };
		for (let e of n) delete r[e], _.delete(e);
		t.set({ buttons: r });
	}
	function le(e, t) {
		t ? g.add(e) : g.delete(e), C();
	}
	function ue() {
		let n = i("region");
		if (!n) return !1;
		let r = w(n.ownerDocument);
		if (r && n.contains(r)) return j(), !0;
		let a = E(e, "root").find(({ key: e }) => !Hn(t.get().items, e)?.leaving);
		return a ? (v = r, y = !0, a.el.focus({ preventScroll: !0 }), !0) : !1;
	}
	function j() {
		y = !1, v?.isConnected && v.focus({ preventScroll: !0 });
	}
	let M = (e) => l.pause(e), N = (e) => l.resume(e);
	function de(e) {
		let n = e.ownerDocument;
		te(n, ["[data-slot=\"toast-region\"]"]), he(n), Nn(n);
		let r = () => {
			if (!e.isConnected) return requestAnimationFrame(r);
			try {
				e.showPopover();
			} catch {}
		};
		ee() && (e.setAttribute("popover", "manual"), r());
		let i = [
			Oe(),
			S(e),
			xe(e),
			Bn(e, {
				hover: (e) => {
					t.set({ hovered: e }), e ? M("item-hover") : N("item-hover");
				},
				focus: (e, n) => {
					e && !t.get().focused && n && (v = n), e || (y = !1), t.set({ focused: e }), e ? M("focus-in") : N("focus-in");
				},
				away: (e, t) => t ? M(e) : N(e)
			})
		], a = null, o = () => {}, s = () => {
			let n = t.get().shortcut || null;
			n !== a && (o(), a = n, o = n ? we(n, () => ue(), {
				layer: e,
				allowInInput: /^F\d+$/i.test(n),
				when: () => Wn(t.get().items),
				description: "Move focus to notifications"
			}) : () => {});
		};
		return s(), i.push(t.subscribe(s), () => o()), ce(), () => {
			i.forEach((e) => e());
			for (let e of [
				"item-hover",
				"focus-in",
				"window-blur",
				"page-hide"
			]) N(e);
			t.set({
				hovered: !1,
				focused: !1
			});
		};
	}
	function fe(e, t) {
		if (e.key !== "Tab" || !y) return;
		let n = re(t), r = e.shiftKey ? n[0] : n.at(-1);
		e.target === r && v?.isConnected && (e.preventDefault(), j());
	}
	function F(e) {
		let t = i("root", e);
		if (!t) return;
		let n = (t) => {
			let n = i(t, e);
			return n && !n.hidden ? n.id : void 0;
		};
		R(t, {
			"aria-labelledby": n("title"),
			"aria-describedby": n("description")
		}, "toast-labels");
	}
	function _e(e, n) {
		let r = [Hn(t.get().items, n)?.leaving ? () => {} : I(e)];
		F(n);
		let i = !0, a, o = !1, s = () => {
			let r = Hn(t.get().items, n);
			if (!i || o || !r || r.leaving || !e.isConnected) return;
			let a = e.getAnimations().filter((e) => "transitionProperty" in e && e.transitionProperty === "height");
			if (a.length) {
				o = !0, Promise.allSettled(a.map((e) => e.finished)).then(() => {
					o = !1, s();
				});
				return;
			}
			let c = In(e);
			h.get(n) !== c && (h.set(n, c), ce());
		}, c = new ResizeObserver((t) => {
			let n = !1;
			for (let r of t) if (r.target !== e) n = !0;
			else {
				let e = r.borderBoxSize?.[0], t = `${e?.inlineSize} ${(e?.blockSize ?? 0) - (r.contentBoxSize?.[0]?.blockSize ?? 0)}`;
				t !== a && (n = !0), a = t;
			}
			n && s();
		}), l = () => {
			for (let t of e.children) c.observe(t, { box: "border-box" });
		}, u = new MutationObserver((t) => {
			t.some((t) => t.type !== "attributes" || t.target === e) && (l(), s());
		});
		return c.observe(e), l(), u.observe(e, {
			subtree: !0,
			childList: !0,
			characterData: !0,
			attributeFilter: ["class"]
		}), s(), r.push(() => {
			i = !1, c.disconnect(), u.disconnect();
		}, ve(e, "pointerdown", (t) => L(e, n, t))), ce(), () => r.forEach((e) => e());
	}
	function L(e, n, r) {
		let i = Hn(t.get().items, n)?.toast;
		if (!a.accepts(r) || !i || i.dismissible === !1 || r.target?.closest("input, textarea, select, [contenteditable]:not([contenteditable='false'])")) return;
		let { side: o, align: s } = t.get(), c = Pn(o, s, Se(e));
		r.pointerType === "mouse" && zn(r) || jn(a, e, r, c, {
			onStart: () => {
				e.ownerDocument.getSelection()?.removeAllRanges(), e.setAttribute("data-swiping", ""), M("swipe");
			},
			onMove: ({ x: t, y: n }) => {
				e.style.setProperty("--toast-swipe-x", `${t}px`), e.style.setProperty("--toast-swipe-y", `${n}px`);
			},
			onEnd: (t, r) => {
				e.removeAttribute("data-swiping"), N("swipe"), t && b(n, "swipe", r) ? e.setAttribute("data-swipe-direction", t) : (e.style.removeProperty("--toast-swipe-x"), e.style.removeProperty("--toast-swipe-y"));
			}
		});
	}
	function ye(n, r, i, a, s, c) {
		if (t.get().buttons[n]?.pending) return;
		let l = o(s, c);
		ie((e) => i?.(c, e), l, {
			pending: (t) => {
				k(n, r, { pending: t }), le(r, t), P(e, "pending", t, {
					reason: s,
					source: l
				});
			},
			done: () => {
				t.get().buttons[n] && k(n, r, void 0), a && b(r, s, c);
			},
			failed: (t) => {
				k(n, r, {
					pending: !1,
					error: t
				}), P(e, "error", t, {
					reason: s,
					source: l
				});
			}
		});
	}
	let Te = 0, Ee = () => {};
	l.pause("detached");
	function De(e) {
		let t = e.subscribe(x), n = gt(e).attachRegion(c.placed ?? !0);
		return () => {
			t(), n();
		};
	}
	function Oe() {
		if (Te++ === 0) {
			let e = s(), n = De(e), r = t.get().maxVisible, i = t.subscribe(() => {
				let { maxVisible: i, toaster: a } = t.get();
				(a !== e || i !== r) && (a !== e && (n(), n = De(e = a)), r = i, x()), oe();
			});
			Ee = () => {
				n(), i();
			}, x(), N("detached");
		}
		let e = !0;
		return () => {
			e && (e = !1, --Te > 0 || (Ee(), M("detached")));
		};
	}
	return r(() => {
		Ee(), l.destroy(), clearTimeout(f), m.forEach((e) => e());
	}), {
		focus: ue,
		pause: M,
		resume: N,
		internal: {
			bindRegion: de,
			bindToast: _e,
			regionKeydown: fe,
			label: F,
			press: ye,
			close: b,
			toaster: s,
			connect: Oe
		}
	};
}
var Jn = qn, Yn = (e) => ({
	region: e({
		role: (e) => Wn(e.items) ? "region" : void 0,
		roles: ["region"],
		attrs: (e) => {
			let t = Wn(e.items);
			return {
				"aria-label": t ? e.label ?? "Notifications" : void 0,
				"aria-keyshortcuts": t && e.shortcut ? C(e.shortcut) : void 0,
				"data-side": e.side,
				"data-align": e.align,
				"data-expanded": Un(e) ? "" : void 0
			};
		},
		state: (e) => ({
			side: e.side,
			align: e.align,
			expanded: Un(e),
			toasts: e.items
		}),
		on: { keydown: (e, { el: t, api: n }) => t && n.internal.regionKeydown(e, t) },
		bind: (e, { api: t }) => t.internal.bindRegion(e)
	}),
	list: e({}),
	root: e({
		present: (e, { key: t }) => !!Hn(e.items, t),
		attrs: (e, { key: t }) => {
			let n = Hn(e.items, t);
			return n ? {
				tabindex: "0",
				"data-type": n.toast.type,
				"data-front": n.index === 0 ? "" : void 0,
				"data-expanded": Un(e) ? "" : void 0,
				style: n.toast.dismissible === !1 ? void 0 : "touch-action:none"
			} : {};
		},
		state: (e, { key: t }) => {
			let n = Hn(e.items, t);
			return {
				type: n?.toast.type ?? "default",
				index: n?.index ?? 0,
				front: !!n && n.index === 0,
				expanded: Un(e),
				leaving: !n || n.leaving
			};
		},
		on: { keydown: (e, { key: t, api: n }) => {
			if (e.key !== "Escape") return;
			let r = n.internal.toaster().toasts().find((e) => e.id === t);
			r && r.dismissible !== !1 && (e.preventDefault(), n.internal.close(t, "escape-key", e));
		} },
		bind: (e, { key: t, api: n }) => n.internal.bindToast(e, t)
	}),
	title: e({
		props: { id: {
			kind: "string",
			from: "root"
		} },
		attrs: (e, { id: t, key: n }) => ({ id: `${t}-${de(n)}-title` }),
		bind: (e, { key: t, api: n }) => (n.internal.label(t), () => queueMicrotask(() => n.internal.label(t)))
	}),
	description: e({
		props: { id: {
			kind: "string",
			from: "root"
		} },
		attrs: (e, { id: t, key: n }) => ({ id: `${t}-${de(n)}-description` }),
		bind: (e, { key: t, api: n }) => (n.internal.label(t), () => queueMicrotask(() => n.internal.label(t)))
	}),
	action: e({
		props: {
			id: "id",
			toast: {
				kind: "string",
				from: "root.id"
			},
			onAction: "action",
			dismiss: "boolean"
		},
		attrs: (e, { key: t }) => Xn(e.buttons[t]),
		state: (e, { key: t }) => ({
			pending: !!e.buttons[t]?.pending,
			error: e.buttons[t]?.error
		}),
		press: ({ key: e, props: t, api: n }, r) => {
			let i = n.internal.toaster().toasts().find((e) => e.id === t.toast)?.action;
			n.internal.press(e, t.toast, t.onAction ?? i?.onAction, t.dismiss ?? i?.dismiss ?? !0, "action", r);
		}
	}),
	close: e({
		props: {
			id: "id",
			toast: {
				kind: "string",
				from: "root.id"
			},
			action: "action"
		},
		attrs: (e, { key: t }) => Xn(e.buttons[t]),
		state: (e, { key: t }) => ({
			pending: !!e.buttons[t]?.pending,
			error: e.buttons[t]?.error
		}),
		press: ({ key: e, props: t, api: n }, r) => n.internal.press(e, t.toast, t.action, !0, "close-press", r)
	})
});
function Xn(e) {
	return {
		"data-pending": e?.pending ? "" : void 0,
		"aria-busy": e?.pending ? "true" : void 0,
		"aria-disabled": e?.pending ? "true" : void 0
	};
}
// node_modules/@ui-sdk/core/dist/components/toast/toast.js
function Zn(e) {
	if (e !== null) return e === "none" || e === "" ? null : e;
}
var Qn = /* @__PURE__ */ ue({
	name: "toast",
	options: {
		toaster: "value",
		side: "string",
		align: "string",
		maxVisible: "number",
		expanded: "boolean",
		shortcut: Zn,
		pendingAnnouncement: "string",
		placed: "boolean",
		label: "string"
	},
	state: Gn,
	sync: Kn,
	controlled: [],
	api: (e) => Jn(e),
	slots: (e) => Yn(e),
	agent: {
		actions: ["pause"],
		shown: (e) => Wn(e.items)
	}
}), $n = z.createContext(null);
function er(e) {
	let t = z.useContext($n);
	if (!t) throw Error(`${e} must be used inside <Toast>, in a <ToastRegion>.`);
	return t;
}
function tr(e) {
	return /* @__PURE__ */ (0, B.jsx)(nr, {
		...e,
		placed: !0
	});
}
function nr({ toaster: e, side: t, align: n, maxVisible: r, expanded: i, shortcut: a, pendingAnnouncement: o, debug: s, placed: c, container: l, children: u, "aria-label": d, ...f }) {
	let p = le(Qn, {
		toaster: e,
		side: t,
		align: n,
		maxVisible: r,
		expanded: i,
		shortcut: a,
		pendingAnnouncement: o,
		debug: s,
		placed: c,
		label: d
	}), m = (e) => /* @__PURE__ */ (0, B.jsx)("ol", {
		...N(p, "list"),
		children: e.toasts.map((e) => {
			let t = e.toast;
			return /* @__PURE__ */ (0, B.jsx)($n.Provider, {
				value: {
					region: p,
					toast: t
				},
				children: u ? u(t, e) : /* @__PURE__ */ (0, B.jsx)(rr, { toast: t })
			}, t.id);
		})
	}), h = A(p, "region", {}, {
		...f,
		children: m
	}, "section");
	return h && ne(h, l);
}
function rr({ toast: e }) {
	return /* @__PURE__ */ (0, B.jsxs)(ir, { children: [
		/* @__PURE__ */ (0, B.jsxs)("div", { children: [e.title != null && /* @__PURE__ */ (0, B.jsx)(ar, {}), e.description != null && /* @__PURE__ */ (0, B.jsx)(or, {})] }),
		e.action && /* @__PURE__ */ (0, B.jsx)(cr, {}),
		e.cancel && /* @__PURE__ */ (0, B.jsx)(ur, {
			action: e.cancel.onCancel,
			children: e.cancel.label
		})
	] });
}
function ir(e) {
	let { region: t, toast: n } = er("Toast");
	return A(t, "root", { id: n.id }, e, "li");
}
function ar({ children: e, ...t }) {
	let { toast: n } = er("ToastTitle"), r = e ?? n.title;
	return r == null ? null : /* @__PURE__ */ (0, B.jsx)(sr, {
		text: "title",
		...t,
		children: r
	});
}
function or({ children: e, ...t }) {
	let { toast: n } = er("ToastDescription"), r = e ?? n.description;
	return r == null ? null : /* @__PURE__ */ (0, B.jsx)(sr, {
		text: "description",
		...t,
		children: r
	});
}
function sr({ text: e, ...t }) {
	let { region: n, toast: r } = er("ToastTitle");
	return A(n, e, { id: r.id }, t);
}
function cr(e) {
	let { toast: t } = er("ToastAction");
	return t.action || e.onAction ? /* @__PURE__ */ (0, B.jsx)(lr, { ...e }) : null;
}
function lr({ onAction: e, dismiss: t, children: n, ...r }) {
	let { region: i, toast: a } = er("ToastAction"), o = a.action?.href, s = {
		id: z.useId(),
		toast: a.id,
		onAction: e,
		dismiss: t
	}, c = {
		...o ? { href: o } : { type: "button" },
		...r,
		children: n ?? a.action?.label
	};
	return A(i, "action", s, c, o ? "a" : "button");
}
function ur({ action: e, ...t }) {
	let { region: n, toast: r } = er("ToastClose"), i = {
		id: z.useId(),
		toast: r.id,
		action: e
	};
	return A(n, "close", i, {
		type: "button",
		...t
	}, "button");
}
var dr = vt, fr = i(), pr = .6, mr = 10.25, hr = {
	bendMode: "radial",
	borderColor: "#000000",
	borderAlpha: .08,
	borderWidth: .3,
	frostMix: .89,
	frostEdge: 1.15,
	saturation: 1.5,
	refraction: 1,
	bendDepth: .7,
	bendCurve: 12,
	dispersion: 0,
	magnify: 0,
	light: 0,
	cursorLight: !1,
	shadow: 0
}, gr = {
	tintColor: "#000000",
	borderColor: "#ffffff",
	borderAlpha: .79
}, _r = {
	x: 96,
	y: 240,
	fixedWidth: !0
}, vr = 10, yr = 44, br = 54, xr = {
	x: 40,
	top: 50,
	bottom: 40,
	rampX: 143,
	rampTop: 120,
	rampBottom: 0,
	layers: 4,
	peak: 2
};
function Sr(e, t) {
	let n = Math.max(1, Math.round(xr.layers)), r = n * (n + 1) * (2 * n + 1) / 6, i = Math.max(0, e * xr.peak);
	return Array.from({ length: n }, (e, a) => {
		let o = (e, t, r = 0) => `${(Math.max(0, e) * t / n - r).toFixed(1)}px`, s = `linear-gradient(to right, transparent ${o(xr.rampX, a, t.left)}, #000 ${o(xr.rampX, a + 1, t.left)}, #000 calc(100% - ${o(xr.rampX, a + 1, t.right)}), transparent calc(100% - ${o(xr.rampX, a, t.right)}))`, c = `linear-gradient(to bottom, transparent ${o(xr.rampTop, a)}, #000 ${o(xr.rampTop, a + 1)}, #000 calc(100% - ${o(xr.rampBottom, a + 1)}), transparent calc(100% - ${o(xr.rampBottom, a)}))`;
		return {
			blur: `blur(${(i * (a + 1) / Math.sqrt(r)).toFixed(2)}px)`,
			mask: `${s}, ${c}`
		};
	});
}
var Cr = {
	wait: .5,
	from: .8,
	mass: 1,
	stiffness: 256,
	damping: 19.2,
	haze: 40
}, wr = {
	time: .15,
	blur: 10,
	scale: 1.03
}, Tr = 48;
function Er({ mass: e, stiffness: t, damping: n }) {
	let r = Math.sqrt(Math.max(1, t) / Math.max(.05, e)), i = Math.max(.05, n / (2 * Math.sqrt(Math.max(1, t) * Math.max(.05, e)))), a = Math.min(3, Math.max(.15, Math.log(500) / (Math.min(i, 1) * r))), o = (e) => {
		if (i < 1) {
			let t = r * Math.sqrt(1 - i * i);
			return 1 - Math.exp(-i * r * e) * (Math.cos(t * e) + i * r / t * Math.sin(t * e));
		}
		return 1 - Math.exp(-r * e) * (1 + r * e);
	};
	return {
		time: a,
		easing: `linear(${Array.from({ length: 25 }, (e, t) => t === 24 ? 1 : Number(o(a * t / 24).toFixed(3))).join(",")})`
	};
}
var Dr = "border border-black/8 bg-white/(--glass-toast-tint) text-neutral-900 backdrop-blur-(--glass-toast-blur) backdrop-saturate-150 dark:border-white/8 dark:bg-black/(--glass-toast-tint) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900", Or = "absolute inset-x-0 origin-bottom z-[calc(100-var(--glass-toast-index,var(--toast-index)))] h-[calc(var(--glass-toast-open)*var(--toast-height)+(1-var(--glass-toast-open))*var(--toast-front-height))] data-[front]:h-(--toast-height) [translate:var(--toast-swipe-x,0px)_calc(var(--y)+var(--toast-swipe-y,0px))] [scale:calc(1-(1-var(--glass-toast-open))*var(--glass-toast-index,var(--toast-index))*0.05)]", kr = "top-0 [--y:calc(var(--glass-toast-open)*(var(--glass-toast-offset,var(--toast-offset))+var(--glass-toast-index,var(--toast-index))*var(--glass-toast-gap)+var(--glass-toast-head))+(1-var(--glass-toast-open))*var(--glass-toast-index,var(--toast-index))*10px)]", Ar = "bottom-0 [--glass-toast-after:max(0,var(--glass-toast-count,var(--toast-count))-1-var(--glass-toast-index,var(--toast-index)))] [--y:calc(-1*(var(--glass-toast-open)*(var(--glass-toast-stack,var(--toast-stack-height))-var(--glass-toast-offset,var(--toast-offset))-var(--toast-height,0px)+var(--glass-toast-after)*var(--glass-toast-gap))+(1-var(--glass-toast-open))*var(--glass-toast-after)*10px))]", jr = "[transition:translate_.45s_cubic-bezier(.22,1,.36,1),scale_.45s_cubic-bezier(.22,1,.36,1),height_.45s_cubic-bezier(.22,1,.36,1),opacity_.25s_ease-out] data-[arriving]:[transition:opacity_.2s_ease-out_var(--glass-toast-wait),scale_var(--glass-toast-time,.6s)_var(--glass-toast-spring,linear(0,0.094,0.303,0.54,0.752,0.914,1.02,1.076,1.094,1.089,1.07,1.048,1.027,1.011,1,0.993,0.991,0.991,0.993,0.995,1))_var(--glass-toast-wait),translate_.45s_cubic-bezier(.22,1,.36,1),height_.45s_cubic-bezier(.22,1,.36,1)] data-[starting-style]:opacity-0 data-[starting-style]:[transition:none] data-[starting-style]:data-[front]:[scale:var(--glass-toast-from,0.8)] data-[ending-style]:opacity-0 motion-safe:data-[ending-style]:[scale:calc((1-(1-var(--glass-toast-open))*var(--glass-toast-index,var(--toast-index))*0.05)*var(--glass-toast-leave-scale,1.03))] data-[ending-style]:[transition:opacity_var(--glass-toast-leave,.15s)_ease-out,scale_var(--glass-toast-leave,.15s)_ease-out,translate_.3s_cubic-bezier(.32,.72,0,1)] data-[ending-style]:data-[swipe-direction=left]:[translate:-110%_var(--y)] data-[ending-style]:data-[swipe-direction=right]:[translate:110%_var(--y)] data-[ending-style]:data-[swipe-direction=up]:[translate:0_calc(var(--y)-100%)] data-[ending-style]:data-[swipe-direction=down]:[translate:0_calc(var(--y)+100%)] data-[swiping]:[transition:none] motion-reduce:[transition-property:opacity]! motion-reduce:[transition-delay:0s]!", Mr = "inline-flex h-8 shrink-0 cursor-pointer items-center justify-center rounded-full px-3.5 text-[13px] font-semibold whitespace-nowrap outline-none transition-[background-color,scale,opacity] duration-150 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] active:scale-[0.97] motion-reduce:active:scale-100 data-[pending]:opacity-60", Nr = (0, z.createContext)(null);
function Pr() {
	let e = (0, z.useRef)(/* @__PURE__ */ new Set()), t = (0, z.useRef)(/* @__PURE__ */ new WeakMap()), n = (0, z.useRef)({
		running: !1,
		still: 0,
		release: null
	});
	return (0, z.useEffect)(() => () => n.current.release?.(), []), (r) => {
		r && e.current.add(r);
		let i = n.current;
		if (i.still = 0, i.running) return;
		let a = m();
		a && (i.running = !0, i.release = a.drive((n) => {
			let r = !1;
			for (let n of e.current) {
				if (!n.isConnected) {
					e.current.delete(n);
					continue;
				}
				let i = n.getBoundingClientRect(), a = `${i.left.toFixed(2)}|${i.top.toFixed(2)}|${i.width.toFixed(2)}|${i.height.toFixed(2)}`;
				a !== t.current.get(n) && (t.current.set(n, a), n.dispatchEvent(new Event("glass-measure")), r = !0);
			}
			return i.still = r ? 0 : i.still + n, i.running = i.still < .25, i.running;
		}));
	};
}
var Fr = /* @__PURE__ */ new Set();
function Ir(e, t) {
	(0, z.useEffect)(() => {
		let n = {
			toaster: e,
			place: t
		};
		Fr.add(n);
		let r = new Set(e.toasts().map((e) => e.id)), i = e.subscribe(() => {
			let n = e.toasts().map((e) => e.id), i = n.some((e) => !r.has(e));
			if (r = new Set(n), i) for (let n of Fr) n.place !== t && n.toaster !== e && n.toaster.toasts().length && n.toaster.dismiss();
		});
		return () => {
			i(), Fr.delete(n);
		};
	}, [e, t]);
}
function Lr({ children: e, gather: t = !0, offset: n = 16, title: r, labels: i, tint: a = pr, blur: o = mr, optics: s, className: c = "", side: l = "top", align: u = "end", expanded: d = !1, toaster: f, ...p }) {
	let m = Pr();
	Ir(f ?? dr, `${l} ${u}`);
	let [h, g] = (0, z.useState)(!1), [_, v] = (0, z.useState)(null), [y, b] = (0, z.useState)(0), [x, S] = (0, z.useState)(0), C = d || h && y > 1, w = (0, z.useRef)({
		stack: 0,
		count: 1
	});
	(0, z.useEffect)(() => {
		let e = _?.querySelector("[data-slot=\"toast-list\"]");
		if (!_ || !e) return;
		let t = () => {
			let t = e.querySelectorAll(":scope > :not([data-ending-style])").length;
			b(e.children.length), S(t);
			let n = parseFloat(_.style.getPropertyValue("--toast-stack-height"));
			t > 1 && n > 0 && Number(_.style.getPropertyValue("--toast-count")) === t && (w.current = {
				stack: n,
				count: t
			});
		};
		t();
		let n = new MutationObserver(t);
		return n.observe(e, {
			childList: !0,
			subtree: !0,
			attributes: !0,
			attributeFilter: ["data-ending-style"]
		}), n.observe(_, {
			attributes: !0,
			attributeFilter: ["style"]
		}), () => n.disconnect();
	}, [_]), (0, z.useEffect)(() => {
		y < 2 && g(!1);
	}, [y]);
	let [ee, T] = (0, z.useState)(!1);
	(0, z.useEffect)(() => {
		if (y > 1) return T(!0);
		let e = window.setTimeout(() => T(!1), 320);
		return () => clearTimeout(e);
	}, [y]);
	let te = (0, z.useMemo)(() => ({
		tint: a,
		blur: o,
		side: l,
		gather: t,
		moved: m,
		seen: v,
		optics: {
			...hr,
			...s,
			dark: {
				...gr,
				...s?.borderColor ? { borderColor: s.borderColor } : null,
				...s?.borderAlpha === void 0 ? null : { borderAlpha: s.borderAlpha },
				...s?.dark
			}
		}
	}), [
		a,
		o,
		l,
		t,
		s
	]), ne = (0, z.useRef)({
		x: 0,
		y: 0
	}), E = (e) => {
		C || y < 2 || e.target.closest("button, a, input, textarea, select") || Math.hypot(e.clientX - ne.current.x, e.clientY - ne.current.y) > 6 || g(!0);
	}, re = (e) => {
		!C && y > 1 && e.target.matches(":focus-visible") && g(!0);
	}, ie = C && y > 1, ae = ie && x > 1, D = l === "bottom" ? ae ? `calc(-1 * (var(--toast-stack-height, 0px) + (var(--toast-count, 1) - 1) * ${vr}px + 10px))` : `${-(w.current.stack + (w.current.count - 1) * vr + br - yr)}px` : void 0, O = `${Math.max(0, n)}px`, oe = {
		inset: "auto",
		[l]: l === "top" ? `calc(env(safe-area-inset-top, 0px) + ${O})` : `calc(var(--keyboard-inset, 0px) + env(safe-area-inset-bottom, 0px) + ${O})`,
		...u === "center" ? {
			left: "50%",
			translate: "-50% 0"
		} : u === "start" ? { insetInlineStart: `calc(env(safe-area-inset-left, 0px) + ${O})` } : { insetInlineEnd: `calc(env(safe-area-inset-right, 0px) + ${O})` },
		"--glass-toast-gap": `${vr}px`,
		"--glass-toast-open": +!!C,
		"--glass-toast-head": ie ? `${br}px` : "0px",
		"--glass-toast-behind": C ? "visible" : "hidden",
		"--glass-toast-tint": `${Math.min(1, Math.max(0, a)) * 100}%`,
		"--glass-toast-blur": `${Math.max(0, o)}px`
	};
	return /* @__PURE__ */ (0, B.jsxs)(Nr.Provider, {
		value: te,
		children: [/* @__PURE__ */ (0, B.jsx)(tr, {
			"data-glass-skip": "",
			"data-listed": C ? "" : void 0,
			toaster: f,
			side: l,
			align: u,
			expanded: C,
			style: oe,
			onPointerDown: (e) => ne.current = {
				x: e.clientX,
				y: e.clientY
			},
			onClick: E,
			onFocus: re,
			className: `group/toaster m-0 h-(--toast-front-height) [contain:layout] [-webkit-tap-highlight-color:transparent] [interpolate-size:numeric-only] w-[min(22.5rem,calc(100vw-2rem))] overflow-visible border-0 bg-transparent p-0 text-inherit data-[listed]:h-[calc(var(--toast-stack-height)+(var(--toast-count)-1)*var(--glass-toast-gap)+var(--glass-toast-head))] ${c}`,
			...p,
			children: e ?? ((e) => /* @__PURE__ */ (0, B.jsxs)(Vr, { children: [
				/* @__PURE__ */ (0, B.jsxs)("div", {
					className: "flex min-w-0 flex-1 flex-col gap-0.5 py-0.5",
					children: [/* @__PURE__ */ (0, B.jsx)(Ur, {}), /* @__PURE__ */ (0, B.jsx)(Wr, {})]
				}),
				e.cancel && /* @__PURE__ */ (0, B.jsx)(Kr, {
					action: e.cancel.onCancel,
					children: e.cancel.label
				}),
				/* @__PURE__ */ (0, B.jsx)(Gr, {})
			] }))
		}), _ && (y > 1 || ee) && (0, fr.createPortal)(/* @__PURE__ */ (0, B.jsx)(Br, {
			shown: ae,
			side: l,
			lift: D,
			title: r,
			less: d ? void 0 : i?.less ?? "Show less",
			clear: i?.clear ?? "Clear",
			moved: m,
			onLess: () => g(!1),
			onClear: () => (f ?? dr).dismiss()
		}), _)]
	});
}
var Rr = (0, z.createContext)(!1);
function zr({ word: e, at: t, children: n }) {
	return /* @__PURE__ */ (0, B.jsx)(u, {
		word: e,
		shown: (0, z.useContext)(Rr) === (t === "reach"),
		children: n
	});
}
function Br({ shown: e, side: t, lift: n, title: r, less: i, clear: a, moved: o, onLess: s, onClear: c }) {
	let l = (0, z.useRef)(null), u = (0, z.useContext)(Nr)?.blur ?? mr, f = Math.max(0, xr.x), [p, m] = (0, z.useState)({
		left: 0,
		right: 0
	});
	(0, z.useLayoutEffect)(() => {
		let e = l.current;
		if (!e) return;
		let t = () => {
			let t = e.getBoundingClientRect(), n = Math.max(0, Math.ceil(f - t.left)), r = Math.max(0, Math.ceil(f - (document.documentElement.clientWidth - t.right)));
			m((e) => e.left === n && e.right === r ? e : {
				left: n,
				right: r
			});
		};
		return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
	}, [f]);
	let h = Sr(u, p), [g, _] = (0, z.useState)(!1);
	(0, z.useEffect)(() => {
		let e = l.current;
		if (!e) return;
		let t = () => e.querySelectorAll("[data-glass-host]").forEach(o);
		return t(), e.addEventListener("transitionrun", t), () => e.removeEventListener("transitionrun", t);
	}, [o]), (0, z.useEffect)(() => {
		e || _(!1);
	}, [e]);
	let v = {
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: 2.5,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": !0,
		className: "pointer-events-none size-3"
	}, y = `gap-0! transition-[padding] ${d}`, b = `transition-opacity duration-300 ease-out ${e ? "opacity-100" : "opacity-0"}`;
	return /* @__PURE__ */ (0, B.jsxs)("div", {
		ref: l,
		inert: !e,
		className: `absolute inset-x-0 h-11 transition-[translate] duration-300 ease-out motion-reduce:transition-none ${t === "top" ? "top-0" : "bottom-0"} ${e ? "" : `pointer-events-none ${n ? "" : "translate-y-2"}`}`,
		style: n ? { translate: `0 calc(${n} + ${e ? 0 : 8}px)` } : void 0,
		children: [/* @__PURE__ */ (0, B.jsx)("span", {
			"aria-hidden": !0,
			className: "pointer-events-none absolute",
			style: {
				top: -xr.top,
				bottom: -xr.bottom,
				left: p.left - f,
				right: p.right - f
			},
			children: h.map((e, t) => /* @__PURE__ */ (0, B.jsx)("span", {
				className: `absolute inset-0 ${b}`,
				style: {
					backdropFilter: e.blur,
					WebkitBackdropFilter: e.blur,
					maskImage: e.mask,
					WebkitMaskImage: e.mask,
					maskComposite: "intersect",
					WebkitMaskComposite: "source-in"
				}
			}, t))
		}), /* @__PURE__ */ (0, B.jsxs)("div", {
			className: `relative flex h-full items-center gap-2 pr-1.5 pl-4 group-has-[[data-glass-toast][data-glass-tone=dark]]/toaster:text-white group-has-[[data-glass-toast][data-glass-tone=light]]/toaster:text-neutral-900 ${b}`,
			children: [/* @__PURE__ */ (0, B.jsx)("span", {
				className: "min-w-0 flex-1 truncate text-[15px] font-semibold",
				children: r
			}), /* @__PURE__ */ (0, B.jsxs)(Rr.Provider, {
				value: g,
				children: [i !== void 0 && /* @__PURE__ */ (0, B.jsx)(St, {
					size: "sm",
					tint: 1,
					pull: !1,
					"aria-label": i,
					onClick: s,
					className: `${y} ${g ? "px-2.5!" : "px-3.5!"}`,
					children: /* @__PURE__ */ (0, B.jsx)(zr, {
						word: i,
						at: "rest",
						children: /* @__PURE__ */ (0, B.jsx)("svg", {
							...v,
							children: /* @__PURE__ */ (0, B.jsx)("path", { d: t === "top" ? "M6 15l6-6 6 6" : "M6 9l6 6 6-6" })
						})
					})
				}), /* @__PURE__ */ (0, B.jsx)(St, {
					size: "sm",
					tint: 1,
					pull: !1,
					"aria-label": a,
					onClick: c,
					onPointerEnter: () => _(!0),
					onPointerLeave: () => _(!1),
					onFocus: (e) => e.target.matches(":focus-visible") && _(!0),
					onBlur: () => _(!1),
					className: `${y} ${g ? "px-3.5!" : "px-2.5!"}`,
					children: /* @__PURE__ */ (0, B.jsx)(zr, {
						word: a,
						at: "reach",
						children: /* @__PURE__ */ (0, B.jsx)("svg", {
							...v,
							children: /* @__PURE__ */ (0, B.jsx)("path", { d: "M6 6l12 12M18 6L6 18" })
						})
					})
				})]
			})]
		})]
	});
}
function Vr({ children: e, icon: t, className: n = "", ...r }) {
	let i = (0, z.useContext)(Nr);
	if (!i) throw Error("GlassToast must be used inside <GlassToaster>.");
	let a = (0, z.useRef)(null), [o, s] = (0, z.useState)(!0), { side: c, gather: u, moved: d, seen: f } = i;
	(0, z.useEffect)(() => {
		let e = a.current?.parentElement;
		if (!e) return;
		d(e);
		let t = () => d(e), n = (t) => t.buttons && d(e);
		e.addEventListener("transitionrun", t), e.addEventListener("pointerdown", t), e.addEventListener("pointermove", n);
		let r = e.closest("[data-slot=\"toast-region\"]"), i = {
			index: "",
			offset: "",
			count: "",
			stack: ""
		}, o = 0, l = () => {
			o = 0, e.hasAttribute("data-ending-style") || (i = {
				index: e.style.getPropertyValue("--toast-index"),
				offset: e.style.getPropertyValue("--toast-offset"),
				count: r?.style.getPropertyValue("--toast-count") ?? "",
				stack: r?.style.getPropertyValue("--toast-stack-height") ?? ""
			});
		}, p = new MutationObserver(() => {
			if (!e.hasAttribute("data-ending-style")) return void (o ||= requestAnimationFrame(l));
			i.index && !e.style.getPropertyValue("--glass-toast-index") && (e.style.setProperty("--glass-toast-index", i.index), e.style.setProperty("--glass-toast-offset", i.offset || "0px"), i.count && e.style.setProperty("--glass-toast-count", i.count), i.stack && e.style.setProperty("--glass-toast-stack", i.stack));
		});
		p.observe(e, {
			attributes: !0,
			attributeFilter: ["style", "data-ending-style"]
		}), r && p.observe(r, {
			attributes: !0,
			attributeFilter: ["style"]
		}), l(), r && f(r);
		let m = u && !!r && e.hasAttribute("data-front") && !e.hasAttribute("data-ending-style") && Te(), h = window.setTimeout(() => {
			if (!m || !r || !e.isConnected || e.hasAttribute("data-ending-style")) return;
			let t = r.getBoundingClientRect(), n = e.offsetHeight, i = Math.max(0, (Number(r.style.getPropertyValue("--toast-count")) || 1) - 1), a = c === "top" ? t.top + n / 2 : r.hasAttribute("data-listed") ? t.top + br + n / 2 : t.bottom - i * 10 - n / 2;
			Ee({
				x: t.left + t.width / 2,
				y: a
			}, {
				skip: (e) => e === r,
				haze: Cr.haze
			});
		}, Tr), g = m ? Tr + Math.round(De.in * Cr.wait) : 0, _ = Er(Cr);
		e.style.setProperty("--glass-toast-wait", `${g}ms`), e.style.setProperty("--glass-toast-from", String(Cr.from)), e.style.setProperty("--glass-toast-time", `${_.time.toFixed(3)}s`), e.style.setProperty("--glass-toast-spring", _.easing), e.style.setProperty("--glass-toast-leave", `${wr.time}s`), e.style.setProperty("--glass-toast-leave-blur", `${wr.blur}px`), e.style.setProperty("--glass-toast-leave-scale", String(wr.scale));
		let v = window.setTimeout(() => s(!1), g + _.time * 1e3 + 50);
		return () => {
			clearTimeout(v), clearTimeout(h), cancelAnimationFrame(o), p.disconnect(), e.removeEventListener("transitionrun", t), e.removeEventListener("pointerdown", t), e.removeEventListener("pointermove", n);
		};
	}, []);
	let p = /(^|\s)!?rounded-/.test(n) ? "" : "rounded-[22px]";
	return /* @__PURE__ */ (0, B.jsxs)(ir, {
		"data-glass-host": "",
		"data-glass-toast": "",
		"data-arriving": o ? "" : void 0,
		className: `group/toast ${c === "top" ? kr : Ar} ${Or} ${jr} ${p} ${Dr} text-sm outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] ${n}`,
		...r,
		children: [
			/* @__PURE__ */ (0, B.jsx)(l, {
				material: "clear",
				tint: i.tint,
				blur: i.blur,
				swell: !1,
				slack: _r,
				optics: i.optics
			}),
			/* @__PURE__ */ (0, B.jsx)("span", {
				"aria-hidden": !0,
				className: "pointer-events-none absolute inset-0 rounded-[inherit] shadow-[0_10px_30px_rgb(0_0_0/0.1)]",
				style: { zIndex: -2 }
			}),
			/* @__PURE__ */ (0, B.jsx)("div", {
				ref: a,
				className: "flex h-full items-center gap-3 overflow-hidden rounded-[inherit] py-3 pr-3 pl-4 transition-opacity duration-200 group-[:not([data-front])]/toast:opacity-(--glass-toast-open) group-[:not([data-front])]/toast:[transition-delay:calc((1-var(--glass-toast-open))*300ms)] motion-safe:group-data-[ending-style]/toast:[filter:blur(var(--glass-toast-leave-blur,10px))] motion-safe:group-data-[ending-style]/toast:[transition:filter_var(--glass-toast-leave,.15s)_linear(0.2,0.55,0.8,0.93,1)]",
				children: /* @__PURE__ */ (0, B.jsx)(Hr, {
					icon: t,
					children: e
				})
			}),
			/* @__PURE__ */ (0, B.jsx)(qr, {})
		]
	});
}
function Hr({ icon: e, children: t }) {
	return /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [e === void 0 ? /* @__PURE__ */ (0, B.jsx)(Jr, {}) : e, t ?? /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsxs)("div", {
		className: "flex min-w-0 flex-1 flex-col gap-0.5 py-0.5",
		children: [/* @__PURE__ */ (0, B.jsx)(Ur, {}), /* @__PURE__ */ (0, B.jsx)(Wr, {})]
	}), /* @__PURE__ */ (0, B.jsx)(Gr, {})] })] });
}
function Ur({ className: e = "", ...t }) {
	return /* @__PURE__ */ (0, B.jsx)(ar, {
		className: `leading-snug font-semibold ${e}`,
		...t
	});
}
function Wr({ className: e = "", ...t }) {
	return /* @__PURE__ */ (0, B.jsx)(or, {
		className: `leading-snug opacity-70 ${e}`,
		...t
	});
}
function Gr({ className: e = "", ...t }) {
	return /* @__PURE__ */ (0, B.jsx)(cr, {
		"data-glass-pick": "",
		className: `${Mr} bg-current/10 hover:bg-current/15 ${e}`,
		...t
	});
}
function Kr({ className: e = "", ...t }) {
	return /* @__PURE__ */ (0, B.jsx)(ur, {
		"data-glass-pick": "",
		className: `${Mr} -mx-1.5 px-2.5 opacity-70 hover:opacity-100 ${e}`,
		...t
	});
}
function qr() {
	return /* @__PURE__ */ (0, B.jsx)(ur, {
		"aria-label": "Close",
		className: "absolute -top-1.5 -left-1.5 z-[1] grid size-5.5 cursor-pointer place-items-center rounded-full bg-white text-neutral-600 opacity-0 shadow-[0_0_0_0.5px_rgb(0_0_0/0.12),0_2px_6px_rgb(0_0_0/0.12)] outline-none transition-[opacity,scale] duration-150 group-hover/toast:opacity-100 group-focus-visible/toast:opacity-100 group-has-[:focus-visible]/toast:opacity-100 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] active:scale-[0.92] motion-reduce:active:scale-100 group-[:not([data-front])]/toast:[visibility:var(--glass-toast-behind)] group-data-[ending-style]/toast:invisible! group-data-[glass-tone=dark]/toast:bg-neutral-800 group-data-[glass-tone=dark]/toast:text-neutral-300 group-data-[glass-tone=dark]/toast:shadow-[0_0_0_0.5px_rgb(255_255_255/0.2),0_2px_6px_rgb(0_0_0/0.3)] group-data-[glass-tone=dark]/toast:hover:text-white [@media(hover:none)]:opacity-100",
		children: /* @__PURE__ */ (0, B.jsx)("svg", {
			"aria-hidden": !0,
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: 2.75,
			strokeLinecap: "round",
			className: "pointer-events-none size-2.5",
			children: /* @__PURE__ */ (0, B.jsx)("path", { d: "M6 6l12 12M18 6L6 18" })
		})
	});
}
function Jr() {
	let e = "hidden size-5 shrink-0", t = {
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: 2,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": !0
	};
	return /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [
		/* @__PURE__ */ (0, B.jsxs)("svg", {
			...t,
			className: `${e} group-data-[type=success]/toast:block`,
			children: [/* @__PURE__ */ (0, B.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "9",
				opacity: "0.35"
			}), /* @__PURE__ */ (0, B.jsx)("path", {
				"data-glass-draw": "",
				d: "M8 12.5l2.75 2.75L16 9.5"
			})]
		}),
		/* @__PURE__ */ (0, B.jsxs)("svg", {
			...t,
			className: `${e} group-data-[type=info]/toast:block`,
			children: [/* @__PURE__ */ (0, B.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "9",
				opacity: "0.35"
			}), /* @__PURE__ */ (0, B.jsx)("path", { d: "M12 11v5.5M12 7.75v.01" })]
		}),
		/* @__PURE__ */ (0, B.jsxs)("svg", {
			...t,
			className: `${e} group-data-[type=warning]/toast:block`,
			children: [/* @__PURE__ */ (0, B.jsx)("path", {
				d: "M12 4.5l8.5 14.5h-17z",
				opacity: "0.35"
			}), /* @__PURE__ */ (0, B.jsx)("path", { d: "M12 10.5v3.75M12 16.9v.01" })]
		}),
		/* @__PURE__ */ (0, B.jsxs)("svg", {
			...t,
			className: `${e} group-data-[type=error]/toast:block`,
			children: [/* @__PURE__ */ (0, B.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "9",
				opacity: "0.35"
			}), /* @__PURE__ */ (0, B.jsx)("path", { d: "M9 9l6 6M15 9l-6 6" })]
		}),
		/* @__PURE__ */ (0, B.jsxs)("svg", {
			...t,
			"data-glass-spin": "",
			className: `${e} group-data-[type=loading]/toast:block`,
			children: [/* @__PURE__ */ (0, B.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "9",
				opacity: "0.2"
			}), /* @__PURE__ */ (0, B.jsx)("path", { d: "M21 12a9 9 0 0 0-9-9" })]
		})
	] });
}
// node_modules/@ui-sdk/core/dist/components/switch/switch.js
var Yr = /* @__PURE__ */ ue({
	name: "switch",
	options: {
		checked: "boolean",
		defaultChecked: "boolean",
		onCheckedChange: "callback",
		disabled: "boolean",
		readOnly: "boolean",
		required: "boolean",
		name: "string",
		value: "string",
		form: "string",
		controller: "value"
	},
	state: (e) => Ue(e),
	controlled: ["checked"],
	sync: Ie,
	api: (e) => Ne(e, fe(e)),
	slots: (e) => ({
		...Oe("switch", e, ze),
		thumb: e({
			state: ze,
			attrs: (e) => Me(e)
		})
	}),
	agent: { actions: ["setChecked"] }
}), Xr = M(Yr, {
	root: "button",
	thumb: "span"
});
function Zr() {
	return A(Yr, "input", {}, {}, "input");
}
function Qr({ disabled: e, name: t, render: n, ...r }) {
	let i = L();
	return /* @__PURE__ */ (0, B.jsx)(Xr.Root, {
		...r,
		disabled: e || i?.disabled,
		name: t ?? i?.name,
		render: ye(i, "button", n, /* @__PURE__ */ (0, B.jsx)(Zr, {}))
	});
}
Xr.Thumb;
// src/components/liquid-glass/controls/Switch.tsx
var $r = {
	w: 137,
	h: 60
}, ei = {
	w: 81,
	h: 51
}, ti = ($r.h - ei.h) / 2, ni = {
	x: 60,
	top: 50,
	bottom: 130
}, ri = {
	sm: 22,
	md: 28,
	lg: 36
}, ii = {
	speed: .11,
	window: 80
};
function ai({ checked: e = !1, onChange: t, label: n = "Notifications", description: r, theme: i, color: a, size: o = "md", labelSide: s = "right", disabled: c = !1, name: l, lensScale: u = 1.55, refraction: d = 26, knobBounce: f = .3 }) {
	let p = (0, z.useId)(), [m, h] = Le(e, t), g = ri[o] / $r.h, _ = $r.w * g, v = $r.h * g, y = $r.w - ei.w - ti * 2, b = (0, z.useRef)({
		pos: {
			x: +!!m,
			v: 0
		},
		press: {
			x: 0,
			v: 0
		},
		pressed: !1,
		dragPos: null
	}), x = (0, z.useRef)(null), S = (0, z.useRef)(!1), { canvasRef: C } = Be({
		width: ($r.w + ni.x * 2) * g,
		height: ($r.h + ni.top + ni.bottom) * g,
		unit: g,
		cursorLight: !0,
		step(e, t) {
			let n = b.current, r = n.dragPos ?? +!!m;
			if (t) return n.pos = {
				x: r,
				v: 0
			}, n.press = {
				x: +!!n.pressed,
				v: 0
			}, !1;
			let i = n.dragPos === null && Math.abs(n.pos.x - r) > .08, a = n.dragPos === null ? Ae(n.pos, r, 15, 1 - f, e) : Ae(n.pos, r, 40, 1, e), o = Ae(n.press, n.pressed || i ? 1 : 0, Pe.omega, Pe.zeta, e);
			return a || o;
		},
		draw(e, t, n) {
			let r = b.current;
			Fe(e, {
				x: ni.x * g,
				y: (ni.top + $r.h / 2) * g,
				length: _,
				height: v,
				fillEnd: (ni.x + $r.w) * g,
				track: n.track,
				accent: a ?? n.accent,
				fillOpacity: Re(r.pos.x)
			});
			let i = ei.h * u / 120, o = {
				...je(Ve, i),
				refraction: d,
				cornerRadius: 999
			};
			return {
				...ke(r.press.x, ei, {
					w: ei.w * u,
					h: ei.h * u
				}, 1, o),
				x: ni.x + ti + ei.w / 2 + r.pos.x * y,
				y: ni.top + $r.h / 2,
				stretchX: 1,
				stretchY: 1,
				shiftX: 0,
				frostCenter: "#ffffff",
				frostEdge: "#e9ebef"
			};
		}
	}), w = (e) => e.clientX - e.currentTarget.getBoundingClientRect().left, ee = (e) => {
		c || e.button !== 0 || x.current || (e.currentTarget.setPointerCapture(e.pointerId), b.current.pressed = !0, x.current = {
			id: e.pointerId,
			startX: w(e),
			startPos: +!!m,
			moved: !1,
			trail: [{
				x: w(e),
				t: e.timeStamp
			}]
		});
	}, T = (e) => {
		let t = x.current;
		if (!t || e.pointerId !== t.id) return;
		for (t.trail.push({
			x: w(e),
			t: e.timeStamp
		}); t.trail.length > 2 && e.timeStamp - t.trail[0].t > ii.window;) t.trail.shift();
		let n = w(e) - t.startX;
		!t.moved && Math.abs(n) < 3 || (t.moved = !0, b.current.dragPos = Re(t.startPos + n / (y * g)));
	}, te = (e) => {
		let t = x.current;
		if (t && e.pointerId !== t.id) return;
		x.current = null;
		let n = b.current;
		if (n.pressed = !1, !t) return;
		if (e.type === "pointercancel") {
			n.dragPos = null;
			return;
		}
		let r = t.trail[0], i = e.timeStamp - r.t, a = i > 0 && i <= ii.window * 2 ? (w(e) - r.x) / i : 0, o = t.moved ? Math.abs(a) >= ii.speed ? a > 0 : (n.dragPos ?? 0) > .5 : !m;
		n.dragPos = null, S.current = !0, h(o);
	}, ne = /* @__PURE__ */ (0, B.jsx)(Qr, {
		id: p,
		checked: m,
		onCheckedChange: (e, t) => {
			if (!S.current) return h(e);
			S.current = !1, t.cancel();
		},
		disabled: c,
		name: l,
		onPointerDown: ee,
		onPointerMove: T,
		onPointerUp: te,
		onPointerCancel: te,
		className: `relative shrink-0 cursor-pointer touch-none rounded-full disabled:cursor-not-allowed disabled:opacity-40 ${He}`,
		style: {
			width: _,
			height: v
		},
		children: /* @__PURE__ */ (0, B.jsx)("canvas", {
			ref: C,
			"aria-hidden": "true",
			className: "pointer-events-none absolute",
			style: {
				left: -ni.x * g,
				top: -ni.top * g,
				width: ($r.w + ni.x * 2) * g,
				height: ($r.h + ni.top + ni.bottom) * g
			}
		})
	});
	return n ? /* @__PURE__ */ (0, B.jsxs)("div", {
		"data-theme": i,
		className: `inline-flex items-center gap-3 ${s === "left" ? "flex-row-reverse" : ""}`,
		children: [ne, /* @__PURE__ */ (0, B.jsxs)("label", {
			htmlFor: p,
			className: "relative flex cursor-pointer flex-col select-none",
			children: [/* @__PURE__ */ (0, B.jsx)("span", {
				className: "text-[13px] font-medium text-neutral-900 dark:text-white",
				children: n
			}), r && /* @__PURE__ */ (0, B.jsx)("span", {
				className: "text-[12px] text-neutral-500",
				children: r
			})]
		})]
	}) : /* @__PURE__ */ (0, B.jsx)("span", {
		"data-theme": i,
		className: "inline-flex",
		children: ne
	});
}
// src/cam.tsx
var oi = /* @__PURE__ */ new Map(), si = (e, t) => {
	let n = oi.get(e);
	n || (n = (0, qe.createRoot)(e), oi.set(e, n)), n.render(t);
}, ci = () => {
	for (let [e, t] of oi) e.isConnected || (t.unmount(), oi.delete(e));
};
{
	let e = document.createElement("span");
	e.hidden = !0, document.body.appendChild(e), si(e, /* @__PURE__ */ (0, B.jsx)(c, {}));
}
function li() {
	let e = document.getElementById("nav");
	if (!e) return;
	e.setAttribute("data-glass-host", ""), e.classList.add("cam-nav");
	let t = e.querySelector(":scope > .cam-lens");
	t || (t = document.createElement("span"), t.className = "cam-lens", t.setAttribute("aria-hidden", "true"), e.prepend(t));
	let n = null;
	e.querySelectorAll("a[data-tab]").forEach((e) => {
		e.setAttribute("role", "tab");
		let t = e.getAttribute("aria-current") === "page";
		e.setAttribute("aria-selected", String(t));
		let r = e.querySelector(":scope > [data-glass-highlight]");
		t ? (n = e.dataset.tab || null, r || (r = document.createElement("span"), r.setAttribute("data-glass-highlight", ""), r.className = "cam-vurgu", e.prepend(r))) : r && r.remove();
	}), si(t, /* @__PURE__ */ (0, B.jsx)(at, { value: n }));
}
function ui(e) {
	if (e.closest("[data-cam-kok]") || e.dataset.act === "bitir" || bi(e)) return;
	let t = document.createElement("span");
	t.dataset.camKok = "dugme", t.style.display = "contents", e.replaceWith(t);
	let n = di(e);
	si(t, /* @__PURE__ */ (0, B.jsx)(St, {
		asChild: !0,
		material: "tinted",
		children: /* @__PURE__ */ (0, B.jsx)("button", {
			...n,
			children: /* @__PURE__ */ (0, B.jsx)("span", {
				style: { display: "contents" },
				dangerouslySetInnerHTML: { __html: e.innerHTML }
			})
		})
	}));
}
function di(e) {
	let t = {};
	for (let n of Array.from(e.attributes)) n.name === "class" ? t.className = n.value : n.name === "style" ? t.style = Object.fromEntries(n.value.split(";").map((e) => e.split(":")).filter((e) => e.length > 1).map(([e, ...t]) => [e.trim().replace(/-([a-z])/g, (e, t) => t.toUpperCase()), t.join(":").trim()])) : n.name === "tabindex" ? t.tabIndex = n.value : n.name === "disabled" ? t.disabled = !0 : t[n.name] = n.value;
	return t;
}
function fi(e) {
	if (e.closest("[data-cam-kok]")) return;
	let t = document.createElement("div");
	t.dataset.camKok = "bitir", t.className = "cam-kayd", e.replaceWith(t), si(t, /* @__PURE__ */ (0, B.jsx)(_n, {
		pendingLabel: "Bitiriliyor",
		successLabel: "Bitti",
		errorLabel: "Önce bir set",
		onConfirm: () => new Promise((e, n) => {
			let r = window.cbCam;
			!r || !r.bitir || r.bitirOlur && !r.bitirOlur() ? n(/* @__PURE__ */ Error("bitmedi")) : (e(), setTimeout(() => {
				import("./glass-sweep-DXhQJIsB.js").then(({ sweepPage: e, sweepFrom: n }) => {
					let i = !1;
					try {
						i = e({
							...n(t, "bottom"),
							work: Promise.resolve(),
							change: () => {
								r.bitir && r.bitir();
							},
							colors: [
								"#0D0F22",
								"#2E4BFF",
								"#7A8EFF",
								"#E8ECFF"
							]
						});
					} catch {
						i = !1;
					}
					i || r.bitir && r.bitir();
				}).catch(() => {
					r.bitir && r.bitir();
				});
			}, 700));
		}),
		children: "Kaydır, antrenmanı bitir"
	}));
}
function pi(e) {
	if (e.dataset.camKok) return;
	let t = e.innerHTML;
	e.dataset.camKok = "kart", e.innerHTML = "", si(e, /* @__PURE__ */ (0, B.jsx)(wn, {
		live: e.dataset.camKart === "canli",
		className: "cam-kart-ic rounded-[20px]",
		children: /* @__PURE__ */ (0, B.jsx)("span", {
			style: { display: "contents" },
			dangerouslySetInnerHTML: { __html: t }
		})
	}));
}
var mi = !1;
function hi(e, t) {
	if (!mi) {
		mi = !0;
		let e = document.createElement("div");
		e.className = "cam-toast-kok", document.body.appendChild(e), si(e, /* @__PURE__ */ (0, B.jsx)(Lr, {
			side: "bottom",
			align: "center",
			offset: 92,
			gather: !1
		}));
	}
	t ? dr(e, { action: {
		label: t.label,
		onAction: t.onAction
	} }) : dr(e);
}
var gi = /* @__PURE__ */ new Map();
function _i(e) {
	if (e.dataset.camKok) return;
	let t = e.closest("button,a,[role=button]");
	t && (t.getAttribute("aria-pressed") === "true" || t.getAttribute("aria-checked"));
	let n = t ? Object.entries(t.dataset).map(([e, t]) => e + "=" + t).join("|") : "";
	e.dataset.camKok = "anahtar", e.classList.add("cam-anahtar"), e.innerHTML = "";
	let r = n ? gi.get(n) : void 0;
	r || (r = document.createElement("span"), r.className = "cam-anahtar-kap cam-kok", n && gi.set(n, r)), e.appendChild(r);
	let i = r, a = () => si(i, /* @__PURE__ */ (0, B.jsx)(ai, {
		checked: !!t && (t.getAttribute("aria-pressed") === "true" || t.getAttribute("aria-checked") === "true"),
		onChange: () => {},
		label: "",
		size: "sm",
		color: "#2E4BFF"
	}));
	a(), t && new MutationObserver(() => {
		e.isConnected && e.contains(i) && a();
	}).observe(t, {
		attributes: !0,
		attributeFilter: ["aria-pressed", "aria-checked"]
	});
}
function vi(e) {
	if (e.dataset.camKok || e.multiple || e.closest(".cam-kok")) return;
	e.dataset.camKok = "sec", e.classList.add("cam-gizli"), e.tabIndex = -1, e.setAttribute("aria-hidden", "true");
	let t = document.createElement("span");
	t.className = "cam-sec cam-kok", e.after(t);
	let n = e.getAttribute("aria-label") || (e.labels && e.labels[0] ? (e.labels[0].textContent || "").trim() : "") || "Seç", r = () => import("./glass-select-Bi0qJO4v.js").then(({ GlassSelect: i }) => si(t, /* @__PURE__ */ (0, B.jsx)(i, {
		label: /* @__PURE__ */ (0, B.jsx)("span", {
			className: "sr-only",
			children: n
		}),
		options: Array.from(e.options).map((e) => ({
			value: e.value,
			label: (e.textContent || e.value).trim()
		})),
		value: e.value,
		onValueChange: (t) => {
			t != null && (e.value = t, e.dispatchEvent(new Event("input", { bubbles: !0 })), e.dispatchEvent(new Event("change", { bubbles: !0 })), r());
		}
	})));
	r();
}
function yi(e) {
	if (e.dataset.camKok || e.closest(".cam-kok")) return;
	e.dataset.camKok = "kutu";
	let t = document.createElement("span");
	t.className = "cam-kutu", e.before(t), t.appendChild(e);
	let n = document.createElement("span");
	n.className = "cam-kutu-ic cam-kok", n.setAttribute("aria-hidden", "true"), t.prepend(n), e.classList.add("cam-kutu-in");
	let r = () => import("./Checkbox-wiUZ86yR.js").then(({ Checkbox: t }) => si(n, /* @__PURE__ */ (0, B.jsx)(t, {
		checked: e.checked,
		onChange: () => {},
		label: "",
		size: "sm",
		color: "#2E4BFF",
		disabled: e.disabled
	})));
	e.addEventListener("change", r), r();
}
var bi = (e) => /kaydet/.test(e.dataset.act || "") && /^kaydet\b/i.test((e.textContent || "").trim());
function xi(e) {
	if (e.closest("[data-cam-kok]")) return;
	let t = document.createElement("span");
	t.dataset.camKok = "eylem", t.style.display = "contents", e.replaceWith(t);
	let n = di(e), r = (e.textContent || "Kaydet").trim(), i = /(^|\s)(ana|siyah|kobalt)(\s|$)/.test(e.className);
	import("./glass-action-button-CgTUdqFJ.js").then(({ GlassActionButton: e }) => si(t, /* @__PURE__ */ (0, B.jsx)(e, {
		...n,
		material: i ? "tinted" : "clear",
		pendingLabel: "Kaydediliyor",
		successLabel: "Kaydedildi",
		resetAfter: 1600,
		onAction: () => new Promise((e) => setTimeout(e, 420)),
		children: r
	})));
}
function Si(e) {
	if (e.dataset.camAra) return;
	e.dataset.camAra = "1", e.classList.add("cam-ara");
	let t = document.createElement("span");
	t.className = "cam-ara-arka cam-kok", t.setAttribute("aria-hidden", "true"), e.prepend(t), si(t, /* @__PURE__ */ (0, B.jsx)(wn, { className: "cam-ara-cam rounded-full" }));
}
function Ci(e) {
	if (!e.dataset.camSeg) {
		e.dataset.camSeg = "1", e.setAttribute("data-glass-host", ""), e.classList.add("cam-seg");
		let t = document.createElement("span");
		t.className = "cam-lens cam-kok", t.setAttribute("aria-hidden", "true"), e.prepend(t), new MutationObserver(() => Ci(e)).observe(e, {
			attributes: !0,
			attributeFilter: ["aria-selected", "aria-checked"],
			subtree: !0
		});
	}
	let t = e.querySelector(":scope > .cam-lens");
	if (!t) return;
	let n = null;
	e.querySelectorAll(":scope > [role=\"tab\"], :scope > [role=\"radio\"]").forEach((e, t) => {
		let r = e.getAttribute("aria-selected") === "true" || e.getAttribute("aria-checked") === "true", i = e.querySelector(":scope > [data-glass-highlight]");
		r ? (n = String(t), i || (i = document.createElement("span"), i.setAttribute("data-glass-highlight", ""), i.className = "cam-vurgu-seg", e.prepend(i))) : i && i.remove();
	}), si(t, /* @__PURE__ */ (0, B.jsx)(at, { value: n }));
}
var wi = (e, t) => [...e instanceof Element && e.matches(t) ? [e] : [], ...Array.from(e.querySelectorAll(t))];
function Ti(e) {
	if (e.dataset.camKok) return;
	let t = e.querySelector(":scope > .uc-btn"), n = e.querySelector(":scope > .uc-menu");
	if (!t || !n) return;
	let r = Array.from(n.querySelectorAll(".uc-satir"));
	if (!r.length) return;
	e.dataset.camKok = "menu", n.classList.add("cam-gizli"), n.setAttribute("aria-hidden", "true");
	let i = di(t);
	delete i["aria-expanded"], delete i["aria-haspopup"];
	let a = t.innerHTML, o = document.createElement("span");
	o.className = "cam-kok cam-uc", t.replaceWith(o), import("./glass-dropdown-menu-Cpqz9Qlh.js").then(({ GlassDropdownMenu: t, GlassDropdownMenuTrigger: n, GlassDropdownMenuContent: s, GlassDropdownMenuItem: c }) => si(o, /* @__PURE__ */ (0, B.jsxs)(t, {
		onOpenChange: (t) => {
			if (!t) {
				e.classList.remove("acik");
				let t = e.querySelector("[data-act=\"uc-ac\"]");
				t && t.setAttribute("aria-expanded", "false");
			}
		},
		children: [/* @__PURE__ */ (0, B.jsx)(n, {
			asChild: !0,
			children: /* @__PURE__ */ (0, B.jsx)("button", {
				type: "button",
				...i,
				children: /* @__PURE__ */ (0, B.jsx)("span", {
					style: { display: "contents" },
					dangerouslySetInnerHTML: { __html: a }
				})
			})
		}), /* @__PURE__ */ (0, B.jsx)(s, {
			align: "end",
			children: r.map((e, t) => /* @__PURE__ */ (0, B.jsx)(c, {
				destructive: /tehlike|sil/.test(e.className + " " + (e.dataset.act || "")),
				onSelect: () => setTimeout(() => e.click(), 0),
				children: /* @__PURE__ */ (0, B.jsx)("span", {
					className: "cam-uc-oge",
					dangerouslySetInnerHTML: { __html: e.innerHTML }
				})
			}, t))
		})]
	})));
}
function Ei(e) {
	if (e.dataset.camKok) return;
	let t = Array.from(e.children).filter((e) => e.matches("a,button"));
	if (t.length < 2 || t.length > 5) return;
	e.dataset.camKok = "grup";
	let n = t.map((e) => ({
		tag: e.tagName.toLowerCase(),
		at: di(e),
		ic: e.innerHTML
	}));
	e.innerHTML = "", import("./glass-button-group-Cvj83rOL.js").then(({ GlassButtonGroup: t, GlassButtonGroupItem: r, GlassButtonGroupSeparator: i }) => si(e, /* @__PURE__ */ (0, B.jsx)(t, {
		"aria-label": "Ekleme",
		className: "cam-grup",
		children: n.map((e, t) => [t ? /* @__PURE__ */ (0, B.jsx)(i, {}, "s" + t) : null, /* @__PURE__ */ (0, B.jsx)(r, {
			asChild: !0,
			children: e.tag === "a" ? /* @__PURE__ */ (0, B.jsx)("a", {
				...e.at,
				className: "cam-grup-oge",
				children: /* @__PURE__ */ (0, B.jsx)("span", {
					style: { display: "contents" },
					dangerouslySetInnerHTML: { __html: e.ic }
				})
			}) : /* @__PURE__ */ (0, B.jsx)("button", {
				...e.at,
				className: "cam-grup-oge",
				children: /* @__PURE__ */ (0, B.jsx)("span", {
					style: { display: "contents" },
					dangerouslySetInnerHTML: { __html: e.ic }
				})
			})
		}, t)])
	})));
}
var Di = null;
function Oi() {
	let e = Di;
	e && (Di = null, e.classList.add("cik"), setTimeout(() => {
		e.remove(), ci();
	}, 180));
}
function ki(e) {
	Oi();
	let t = e.dataset.in === "kg", n = parseFloat((e.value || e.placeholder || "0").replace(",", ".")) || (t ? 20 : 8), r = t ? n >= 40 ? 2.5 : 1.25 : 1, i = [];
	for (let e = -6; e <= 6; e++) {
		let t = Math.round((n + e * r) * 100) / 100;
		t > 0 && i.push(t);
	}
	let a = (e) => t ? String(e).replace(".", ",") : String(e), o = document.createElement("div");
	o.className = "cam-secici", o.setAttribute("role", "radiogroup"), o.setAttribute("aria-label", t ? "Kilo seç" : "Tekrar seç"), o.dataset.camSeg = "", o.innerHTML = i.map((e) => "<button type=\"button\" role=\"radio\" aria-checked=\"" + (e === n) + "\" data-v=\"" + e + "\">" + a(e) + (t ? "<small>kg</small>" : "") + "</button>").join(""), document.body.appendChild(o), Di = o;
	let s = e.getBoundingClientRect();
	o.style.top = Math.max(12, s.top - 76) + "px", Ci(o);
	let c = o.querySelector("[aria-checked=\"true\"]");
	c && (o.scrollLeft = c.offsetLeft - o.clientWidth / 2 + c.offsetWidth / 2), o.addEventListener("click", (t) => {
		let n = t.target.closest("[data-v]");
		n && (o.querySelectorAll("[role=\"radio\"]").forEach((e) => e.setAttribute("aria-checked", String(e === n))), e.value = a(+n.dataset.v), e.dispatchEvent(new Event("input", { bubbles: !0 })), setTimeout(() => {
			Oi(), e.dispatchEvent(new Event("change", { bubbles: !0 }));
		}, 420));
	});
}
{
	let e = 0, t = 0, n = null;
	document.addEventListener("pointerdown", (r) => {
		let i = r.target;
		Di && !Di.contains(i) && Oi();
		let a = i.closest && i.closest(".od-adim-in");
		a && (n = {
			x: r.clientX,
			y: r.clientY
		}, clearTimeout(e), e = window.setTimeout(() => {
			n = null, a.blur(), t = Date.now(), ki(a);
		}, 430));
	}, !0), document.addEventListener("pointermove", (t) => {
		n && Math.hypot(t.clientX - n.x, t.clientY - n.y) > 8 && (clearTimeout(e), n = null);
	}, !0), document.addEventListener("pointerup", () => {
		clearTimeout(e), n = null;
	}, !0), document.addEventListener("focusin", (e) => {
		let n = e.target;
		Di && Date.now() - t < 900 && n.matches && n.matches(".od-adim-in") && n.blur();
	}, !0), document.addEventListener("contextmenu", (e) => {
		Di && Date.now() - t < 1500 && e.preventDefault();
	}, !0), document.addEventListener("keydown", (e) => {
		Di && e.key === "Escape" && Oi();
	});
}
function Ai(e) {
	if (e.dataset.camKok) return;
	let t = document.getElementById(e.dataset.camPop || "");
	if (!t) return;
	let n = t.innerHTML, r = (e.textContent || "").trim(), i = "cam-pop-tus " + (e.dataset.camPopSinif || ""), a = document.createElement("span");
	a.className = "cam-kok cam-pop", a.dataset.camKok = "pop", e.replaceWith(a), import("./glass-popover-BZRmLa7J.js").then(({ GlassPopover: e, GlassPopoverTrigger: t, GlassPopoverContent: o }) => si(a, /* @__PURE__ */ (0, B.jsxs)(e, { children: [/* @__PURE__ */ (0, B.jsx)(t, {
		className: i,
		children: r
	}), /* @__PURE__ */ (0, B.jsx)(o, {
		over: "edge",
		side: "bottom",
		align: "end",
		children: /* @__PURE__ */ (0, B.jsx)("div", {
			className: "cam-pop-ic",
			dangerouslySetInnerHTML: { __html: n }
		})
	})] })));
}
var ji = (e, t, n = 420, r = 30, i = 420) => {
	let a = [], o = 0, s = 0, c = 1 / 240, l = Math.round(i / (1e3 / 60));
	for (let i = 0, u = 0; i <= l; i++) {
		a.push({
			height: e + (t - e) * o + "px",
			offset: i / l
		});
		let d = u + 1 / 60;
		for (; u < d;) {
			let e = -n * (o - 1) - r * s;
			s += e * c, o += s * c, u += c;
		}
	}
	return a[a.length - 1] = {
		height: t + "px",
		offset: 1
	}, a;
};
document.addEventListener("click", (e) => {
	let t = e.target.closest && e.target.closest("summary");
	if (!t) return;
	let n = t.parentElement;
	if (!n || n.tagName !== "DETAILS" || n.dataset.camAk === "kos" || matchMedia("(prefers-reduced-motion: reduce)").matches || document.body.classList.contains("az-hareket") || !n.animate) return;
	e.preventDefault(), n.dataset.camAk = "kos";
	let r = Array.from(n.children).filter((e) => e !== t), i = n.offsetHeight, a = !n.open;
	n.open = !n.open;
	let o = n.offsetHeight;
	a || (n.open = !0), n.style.overflow = "hidden";
	let s = n.animate(a ? ji(i, o) : [{ height: i + "px" }, { height: o + "px" }], a ? {
		duration: 420,
		easing: "linear"
	} : {
		duration: 240,
		easing: "cubic-bezier(.4,0,.2,1)"
	});
	r.forEach((e) => e.animate(a ? [{
		opacity: 0,
		filter: "blur(3px)",
		transform: "translateY(10px)"
	}, {
		opacity: 1,
		filter: "blur(0)",
		transform: "none"
	}] : [{ opacity: 1 }, { opacity: 0 }], a ? {
		duration: 320,
		delay: 90,
		easing: "cubic-bezier(.22,1,.36,1)",
		fill: "backwards"
	} : {
		duration: 130,
		easing: "ease-out",
		fill: "forwards"
	})), s.onfinish = s.oncancel = () => {
		a || (n.open = !1), n.style.overflow = "", r.forEach((e) => e.getAnimations().forEach((e) => e.cancel())), delete n.dataset.camAk;
	};
});
function Mi(e) {
	wi(e, "[data-cam-pop]").forEach(Ai), wi(e, ".bes-ekle, [data-cam-grup]").forEach(Ei), wi(e, ".uc-kap").forEach(Ti), wi(e, ".ara-kap").forEach(Si), wi(e, ".od-seg[role=\"tablist\"], .pr-seg[role=\"radiogroup\"], [data-cam-seg]").forEach(Ci), wi(e, "select").forEach(vi), wi(e, "input[type=\"checkbox\"]").forEach(yi), wi(e, "button[data-act*=\"kaydet\"]").filter(bi).forEach(xi), wi(e, ".anahtar").forEach(_i), wi(e, "[data-cam-kart]").forEach(pi), wi(e, "button[data-act=\"bitir\"]").forEach(fi), wi(e, "button.buyuk-btn, button.btn.ana, button.btn.siyah, button.btn.beyaz").forEach(ui);
}
function Ni() {
	window.cbCam = Object.assign(window.cbCam || {}, {
		toast: hi,
		sweep: (e, t) => {
			import("./glass-sweep-DXhQJIsB.js").then(({ sweepPage: n, sweepFrom: r }) => {
				let i = !1;
				try {
					i = n({
						...r(e, "center"),
						work: Promise.resolve(),
						change: t,
						colors: [
							"#0D0F22",
							"#2E4BFF",
							"#7A8EFF",
							"#E8ECFF"
						]
					});
				} catch {
					i = !1;
				}
				i || t();
			}).catch(() => t());
		}
	}), li(), Mi(document);
	let e = document.getElementById("nav");
	e && (new MutationObserver(li).observe(e, {
		attributes: !0,
		attributeFilter: ["aria-current"],
		subtree: !0
	}), new MutationObserver(li).observe(e, { childList: !0 }));
	let t = document.body;
	new MutationObserver((e) => {
		let t = !1;
		for (let n of e) for (let e of Array.from(n.addedNodes)) e.nodeType === 1 && !e.closest("[data-cam-kok], .cam-kok") && (Mi(e), t = !0);
		t && ci();
	}).observe(t, {
		childList: !0,
		subtree: !0
	});
}
export { Ni as basla };
