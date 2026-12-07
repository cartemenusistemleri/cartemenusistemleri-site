import { a as e, c as t, d as n, f as r, h as i, i as a, l as o, m as s, o as c, p as l, s as u, t as d, u as f } from "./engine-BrZy7Mil.js";
// \0rolldown/runtime.js
var p = Object.create, m = Object.defineProperty, h = Object.getOwnPropertyDescriptor, g = Object.getOwnPropertyNames, _ = Object.getPrototypeOf, v = Object.prototype.hasOwnProperty, y = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), b = (e, t) => {
	let n = Object.setPrototypeOf({}, null);
	for (var r in e) m(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t & 1 || m(n, Symbol.toStringTag, { value: "Module" }), t & 2 ? n : Object.preventExtensions(n);
}, x = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (let i of g(t)) !v.call(e, i) && i !== n && (r = h(t, i), m(e, i, {
		get: r && r.get && !r.configurable ? r.get : () => t[i],
		enumerable: !r || r.enumerable
	}));
	return e;
}, S = (e, t, n) => (n = e == null ? {} : p(_(e)), x(t || !e || !e.__esModule || !v.call(e, "default") ? m(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), C = /* @__PURE__ */ y(((e) => {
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
			if (n(c) !== null) m = !0, S || (S = !0, O());
			else {
				var t = n(l);
				t !== null && j(x, t.startTime - e);
			}
		}
	}
	var S = !1, C = -1, w = 5, T = -1;
	function E() {
		return g ? !0 : !(e.unstable_now() - T < w);
	}
	function D() {
		if (g = !1, S) {
			var t = e.unstable_now();
			T = t;
			var i = !0;
			try {
				e: {
					m = !1, h && (h = !1, v(C), C = -1), p = !0;
					var a = f;
					try {
						t: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && E());) {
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
								u !== null && j(x, u.startTime - t), i = !1;
							}
						}
						break e;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? O() : S = !1;
			}
		}
	}
	var O;
	if (typeof y == "function") O = function() {
		y(D);
	};
	else if (typeof MessageChannel < "u") {
		var k = new MessageChannel(), A = k.port2;
		k.port1.onmessage = D, O = function() {
			A.postMessage(null);
		};
	} else O = function() {
		_(D, 0);
	};
	function j(t, n) {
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
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, j(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, O()))), r;
	}, e.unstable_shouldYield = E, e.unstable_wrapCallback = function(e) {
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
})), w = /* @__PURE__ */ y(((e, t) => {
	t.exports = C();
})), T = /* @__PURE__ */ y(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.for("react.view_transition"), m = Symbol.iterator;
	function h(e) {
		return typeof e != "object" || !e ? null : (e = m && e[m] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var g = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, _ = Object.assign, v = {};
	function y(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	y.prototype.isReactComponent = {}, y.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, y.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function b() {}
	b.prototype = y.prototype;
	function x(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	var S = x.prototype = new b();
	S.constructor = x, _(S, y.prototype), S.isPureReactComponent = !0;
	var C = Array.isArray;
	function w() {}
	var T = {
		H: null,
		A: null,
		T: null,
		S: null
	}, E = Object.prototype.hasOwnProperty;
	function D(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function O(e, t) {
		return D(e.type, t, e.props);
	}
	function k(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function A(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var j = /\/+/g;
	function ee(e, t) {
		return typeof e == "object" && e && e.key != null ? A("" + e.key) : t.toString(36);
	}
	function M(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(w, w) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function N(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, N(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + ee(e, 0) : a, C(o) ? (i = "", c != null && (i = c.replace(j, "$&/") + "/"), N(o, r, i, "", function(e) {
			return e;
		})) : o != null && (k(o) && (o = O(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(j, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (C(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + ee(a, u), c += N(a, r, i, s, o);
		else if (u = h(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + ee(a, u++), c += N(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return N(M(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function P(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return N(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function F(e) {
		if (e._status === -1) {
			var t = (0, e._result)();
			t.then(function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = n, t.status === void 0 && (t.status = "fulfilled", t.value = n));
			}, function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = n, t.status === void 0 && (t.status = "rejected", t.reason = n));
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var te = typeof reportError == "function" ? reportError : function(e) {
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
	};
	function ne(e) {
		var t = T.T, n = {};
		n.types = t === null ? null : t.types, T.T = n;
		try {
			var r = e(), i = T.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(w, te);
		} catch (e) {
			te(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), T.T = t;
		}
	}
	function I(e) {
		var t = T.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else ne(I.bind(null, e));
	}
	var L = {
		map: P,
		forEach: function(e, t, n) {
			P(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return P(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return P(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!k(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = L, e.Component = y, e.Fragment = r, e.Profiler = a, e.PureComponent = x, e.StrictMode = i, e.Suspense = l, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = T, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return T.H.useMemoCache(e);
		}
	}, e.addTransitionType = I, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = _({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !E.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return D(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) E.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return D(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = k, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: F
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = ne, e.unstable_useCacheRefresh = function() {
		return T.H.useCacheRefresh();
	}, e.use = function(e) {
		return T.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return T.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return T.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return T.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return T.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return T.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return T.H.useEffectEvent(e);
	}, e.useId = function() {
		return T.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return T.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return T.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return T.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return T.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return T.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return T.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return T.H.useRef(e);
	}, e.useState = function(e) {
		return T.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return T.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return T.H.useTransition();
	}, e.version = "19.3.1";
})), E = /* @__PURE__ */ y(((e, t) => {
	t.exports = T();
})), D = /* @__PURE__ */ y(((e) => {
	var t = E();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, a = Symbol.for("react.portal"), o = Symbol.for("react.recoverable"), s = Symbol.for("react.optimistic_key");
	function c(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: a,
			key: r == null ? null : r === s ? s : "" + r,
			children: e,
			containerInfo: t,
			implementation: n
		};
	}
	var l = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function u(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.browser = function(e) {
		return {
			$$typeof: o,
			_reason: e
		};
	}, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return c(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = l.T, n = i.p;
		try {
			if (l.T = null, i.p = 2, e) return e();
		} finally {
			l.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = u(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = u(t.as, t.crossOrigin);
					i.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0,
						fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
					});
				}
			} else t ?? i.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = u(n, t.crossOrigin);
			i.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = u(t.as, t.crossOrigin);
				i.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0,
					fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
				});
			} else i.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return l.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return l.H.useHostTransitionStatus();
	}, e.version = "19.3.1";
})), O = /* @__PURE__ */ y(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = D();
})), k = /* @__PURE__ */ y(((e) => {
	var t = w(), n = E(), r = O();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function o(e) {
		for (var t = e, n = t; n && !n.alternate;) t = n, t.flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function s(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function l(e) {
		if (o(e) !== e) throw Error(i(188));
	}
	function u(e) {
		var t = e.alternate;
		if (!t) {
			if (t = o(e), t === null) throw Error(i(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var a = n.return;
			if (a === null) break;
			var s = a.alternate;
			if (s === null) {
				if (r = a.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (a.child === s.child) {
				for (s = a.child; s;) {
					if (s === n) return l(a), e;
					if (s === r) return l(a), t;
					s = s.sibling;
				}
				throw Error(i(188));
			}
			if (n.return !== r.return) n = a, r = s;
			else {
				for (var c = !1, u = a.child; u;) {
					if (u === n) {
						c = !0, n = a, r = s;
						break;
					}
					if (u === r) {
						c = !0, r = a, n = s;
						break;
					}
					u = u.sibling;
				}
				if (!c) {
					for (u = s.child; u;) {
						if (u === n) {
							c = !0, n = s, r = a;
							break;
						}
						if (u === r) {
							c = !0, r = s, n = a;
							break;
						}
						u = u.sibling;
					}
					if (!c) throw Error(i(189));
				}
			}
			if (n.alternate !== r) throw Error(i(190));
		}
		if (n.tag !== 3) throw Error(i(188));
		return n.stateNode.current === n ? e : t;
	}
	function d(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = d(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function f(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && f(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function p(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function m(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function h(e) {
		var t = [null, null], n = p(e);
		return n === null || g(t, e, n.child, { foundSelf: !1 }), t;
	}
	function g(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && g(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function _(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(i(559));
		}
	}
	var v = null, y = null;
	function b(e, t, n) {
		return e === n || e === t && (v = e, !0);
	}
	function x(e, t, n) {
		return e === n ? (y = e, !1) : e === t && (y !== null && (v = e), !0);
	}
	function S(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function C(e, t, n) {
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
	var T = Object.assign, D = Symbol.for("react.element"), k = Symbol.for("react.transitional.element"), A = Symbol.for("react.portal"), j = Symbol.for("react.fragment"), ee = Symbol.for("react.strict_mode"), M = Symbol.for("react.profiler"), N = Symbol.for("react.consumer"), P = Symbol.for("react.context"), F = Symbol.for("react.forward_ref"), te = Symbol.for("react.suspense"), ne = Symbol.for("react.suspense_list"), I = Symbol.for("react.memo"), L = Symbol.for("react.lazy"), R = Symbol.for("react.activity"), re = Symbol.for("react.legacy_hidden"), ie = Symbol.for("react.memo_cache_sentinel"), ae = Symbol.for("react.view_transition"), oe = Symbol.for("react.recoverable"), z = Symbol.iterator;
	function se(e) {
		return typeof e != "object" || !e ? null : (e = z && e[z] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var ce = Symbol.for("react.client.reference");
	function le(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === ce ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case j: return "Fragment";
			case M: return "Profiler";
			case ee: return "StrictMode";
			case te: return "Suspense";
			case ne: return "SuspenseList";
			case R: return "Activity";
			case ae: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case A: return "Portal";
			case P: return e.displayName || "Context";
			case N: return (e._context.displayName || "Context") + ".Consumer";
			case F:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case I: return t = e.displayName || null, t === null ? le(e.type) || "Memo" : t;
			case L:
				t = e._payload, e = e._init;
				try {
					return le(e(t));
				} catch {}
		}
		return null;
	}
	var B = Array.isArray, V = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, H = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ue = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, U = [], de = -1;
	function fe(e) {
		return { current: e };
	}
	function pe(e) {
		0 > de || (e.current = U[de], U[de] = null, de--);
	}
	function W(e, t) {
		de++, U[de] = e.current, e.current = t;
	}
	var me = fe(null), he = fe(null), ge = fe(null), _e = fe(null);
	function ve(e, t) {
		switch (W(ge, t), W(he, e), W(me, null), t.nodeType) {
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
		pe(me), W(me, e);
	}
	function ye() {
		pe(me), pe(he), pe(ge);
	}
	function be(e) {
		var t = e.memoizedState;
		t !== null && (sh._currentValue = t.memoizedState, W(_e, e)), t = me.current;
		var n = dp(t, e.type);
		t !== n && (W(he, e), W(me, n));
	}
	function xe(e) {
		he.current === e && (pe(me), pe(he)), _e.current === e && (pe(_e), sh._currentValue = ue);
	}
	var Se, G;
	function Ce(e) {
		if (Se === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			Se = t && t[1] || "", G = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + Se + e + G;
	}
	var we = !1;
	function Te(e, t) {
		if (!e || we) return "";
		we = !0;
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
			we = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? Ce(n) : "";
	}
	function Ee(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return Ce(e.type);
			case 16: return Ce("Lazy");
			case 13: return e.child !== t && t !== null ? Ce("Suspense Fallback") : Ce("Suspense");
			case 19: return Ce("SuspenseList");
			case 0:
			case 15: return Te(e.type, !1);
			case 11: return Te(e.type.render, !1);
			case 1: return Te(e.type, !0);
			case 31: return Ce("Activity");
			case 30: return Ce("ViewTransition");
			default: return "";
		}
	}
	function De(e) {
		try {
			var t = "", n = null;
			do
				t += Ee(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var Oe = Object.prototype.hasOwnProperty, ke = t.unstable_scheduleCallback, Ae = t.unstable_cancelCallback, je = t.unstable_shouldYield, Me = t.unstable_requestPaint, Ne = t.unstable_now, Pe = t.unstable_getCurrentPriorityLevel, Fe = t.unstable_ImmediatePriority, Ie = t.unstable_UserBlockingPriority, Le = t.unstable_NormalPriority, Re = t.unstable_LowPriority, ze = t.unstable_IdlePriority, Be = t.log, Ve = t.unstable_setDisableYieldValue, He = null, Ue = null;
	function We(e) {
		if (typeof Be == "function" && Ve(e), Ue && typeof Ue.setStrictMode == "function") try {
			Ue.setStrictMode(He, e);
		} catch {}
	}
	var K = Math.clz32 ? Math.clz32 : qe, Ge = Math.log, Ke = Math.LN2;
	function qe(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (Ge(e) / Ke | 0) | 0;
	}
	var Je = 256, Ye = 262144, Xe = 4194304;
	function Ze(e) {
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
	function Qe(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = Ze(n))) : i = Ze(o) : i = Ze(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = Ze(n))) : i = Ze(o)) : i = Ze(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function $e(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function et(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - K(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function tt(e, t) {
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
	function q() {
		var e = Xe;
		return Xe <<= 1, !(Xe & 62914560) && (Xe = 4194304), e;
	}
	function nt(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function rt(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function it(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - K(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && at(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function at(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - K(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function ot(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - K(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function st(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : ct(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function ct(e) {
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
	function lt(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function ut() {
		var e = H.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : Ch(e.type)) : e;
	}
	function dt(e, t) {
		var n = H.p;
		try {
			return H.p = e, t();
		} finally {
			H.p = n;
		}
	}
	var ft = Math.random().toString(36).slice(2), pt = "__reactFiber$" + ft, mt = "__reactProps$" + ft, ht = "__reactContainer$" + ft, gt = "__reactEvents$" + ft, _t = "__reactListeners$" + ft, vt = "__reactHandles$" + ft, yt = "__reactResources$" + ft, bt = "__reactMarker$" + ft, xt = "__reactLoad$" + ft;
	function St(e) {
		delete e[pt], delete e[mt], delete e[_t], delete e[vt];
	}
	function Ct(e) {
		var t;
		if (t = e[pt]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[ht] || n[pt]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = fm(e); e !== null;) {
					if (n = e[pt]) return n;
					e = fm(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function wt(e) {
		if (e = e[pt] || e[ht]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function Tt(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function Et(e) {
		var t = e[yt];
		return t ||= e[yt] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function Dt(e) {
		e[bt] = !0;
	}
	function Ot(e) {
		e[xt] = void 0;
	}
	var kt = /* @__PURE__ */ new Set(), At = {};
	function jt(e, t) {
		Mt(e, t), Mt(e + "Capture", t);
	}
	function Mt(e, t) {
		for (At[e] = t, e = 0; e < t.length; e++) kt.add(t[e]);
	}
	var Nt = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Pt = {}, Ft = {};
	function It(e) {
		return Oe.call(Ft, e) ? !0 : Oe.call(Pt, e) ? !1 : Nt.test(e) ? Ft[e] = !0 : (Pt[e] = !0, !1);
	}
	var J = !1;
	function Lt() {
		var e = J;
		return J = !1, e;
	}
	function Rt(e, t, n) {
		if (It(t)) {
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
	function zt(e, t, n) {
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
	function Bt(e, t, n, r) {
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
	function Vt(e) {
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
	function Ht(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function Ut(e, t, n) {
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
	function Wt(e) {
		if (!e._valueTracker) {
			var t = Ht(e) ? "checked" : "value";
			e._valueTracker = Ut(e, t, "" + e[t]);
		}
	}
	function Gt(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = Ht(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	var Kt = /[\n"\\]/g;
	function qt(e) {
		return e.replace(Kt, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function Jt(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Vt(t)) : e.value !== "" + Vt(t) && (e.value = "" + Vt(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : Xt(e, Vt(n)) : o === "number" && e.value == t ? Xt(e, Vt(e.value)) : Xt(e, Vt(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + Vt(s) : e.removeAttribute("name");
	}
	function Yt(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				Wt(e);
				return;
			}
			n = n == null ? "" : "" + Vt(n), t = t == null ? n : "" + Vt(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), Wt(e);
	}
	function Xt(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function Zt(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + Vt(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function Qt(e, t, n) {
		t != null && (t = "" + Vt(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + Vt(n);
	}
	function $t(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (B(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = Vt(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), Wt(e);
	}
	function en(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var tn = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function nn(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || tn.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function rn(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", J = !0);
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && (nn(e, a, r), J = !0);
		} else for (var o in t) t.hasOwnProperty(o) && nn(e, o, t[o]);
	}
	function an(e) {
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
	var on = /* @__PURE__ */ new Map([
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
	]), sn = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function cn(e) {
		return sn.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function ln() {}
	var un = null;
	function dn(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var fn = null, pn = null;
	function mn(e) {
		var t = wt(e);
		if (t && (e = t.stateNode)) {
			var n = e[mt] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (Jt(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + qt("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[mt] || null;
								if (!a) throw Error(i(90));
								Jt(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && Gt(r);
					}
					break;
				case "textarea":
					Qt(e, n.value, n.defaultValue);
					break;
				case "select": t = n.value, t != null && Zt(e, !!n.multiple, t, !1);
			}
		}
	}
	var hn = !1;
	function gn(e, t, n) {
		if (hn) return e(t, n);
		hn = !0;
		try {
			return e(t);
		} finally {
			if (hn = !1, (fn !== null || pn !== null) && (Ld(), fn && (t = fn, e = pn, pn = fn = null, mn(t), e))) for (t = 0; t < e.length; t++) mn(e[t]);
		}
	}
	function _n(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[mt] || null;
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
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var vn = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, yn = !1;
	if (vn) try {
		var bn = {};
		Object.defineProperty(bn, "passive", { get: function() {
			yn = !0;
		} }), window.addEventListener("test", bn, bn), window.removeEventListener("test", bn, bn);
	} catch {
		yn = !1;
	}
	var xn = null, Sn = null, Cn = null;
	function wn() {
		if (Cn) return Cn;
		var e, t = Sn, n = t.length, r, i = "value" in xn ? xn.value : xn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return Cn = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function Tn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function En() {
		return !0;
	}
	function Dn() {
		return !1;
	}
	function On(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? En : Dn, this.isPropagationStopped = Dn, this;
		}
		return T(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = En);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = En);
			},
			persist: function() {},
			isPersistent: En
		}), t;
	}
	var kn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, An = On(kn), jn = T({}, kn, {
		view: 0,
		detail: 0
	}), Mn = On(jn), Nn, Pn, Fn, In = T({}, jn, {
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
		getModifierState: qn,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== Fn && (Fn && e.type === "mousemove" ? (Nn = e.screenX - Fn.screenX, Pn = e.screenY - Fn.screenY) : Pn = Nn = 0, Fn = e), Nn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : Pn;
		}
	}), Ln = On(In), Rn = On(T({}, In, { dataTransfer: 0 })), zn = On(T({}, jn, { relatedTarget: 0 })), Bn = On(T({}, kn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Vn = On(T({}, kn, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), Hn = On(T({}, kn, { data: 0 })), Un = {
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
	}, Wn = {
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
	}, Gn = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function Kn(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = Gn[e]) ? !!t[e] : !1;
	}
	function qn() {
		return Kn;
	}
	var Jn = On(T({}, jn, {
		key: function(e) {
			if (e.key) {
				var t = Un[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = Tn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Wn[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: qn,
		charCode: function(e) {
			return e.type === "keypress" ? Tn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? Tn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), Yn = On(T({}, In, {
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
	})), Xn = On(T({}, kn, { submitter: 0 })), Zn = On(T({}, jn, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: qn
	})), Qn = On(T({}, kn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), $n = On(T({}, In, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), er = On(T({}, kn, {
		newState: 0,
		oldState: 0,
		source: 0
	})), tr = [
		9,
		13,
		27,
		32
	], nr = vn && "CompositionEvent" in window, rr = null;
	vn && "documentMode" in document && (rr = document.documentMode);
	var ir = vn && "TextEvent" in window && !rr, ar = vn && (!nr || rr && 8 < rr && 11 >= rr), or = " ", sr = !1;
	function cr(e, t) {
		switch (e) {
			case "keyup": return tr.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function lr(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var ur = !1;
	function dr(e, t) {
		switch (e) {
			case "compositionend": return lr(t);
			case "keypress": return t.which === 32 ? (sr = !0, or) : null;
			case "textInput": return e = t.data, e === or && sr ? null : e;
			default: return null;
		}
	}
	function fr(e, t) {
		if (ur) return e === "compositionend" || !nr && cr(e, t) ? (e = wn(), Cn = Sn = xn = null, ur = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return ar && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var pr = {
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
	function mr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!pr[e.type] : t === "textarea";
	}
	function hr(e, t, n, r) {
		fn ? pn ? pn.push(r) : pn = [r] : fn = r, t = qf(t, "onChange"), 0 < t.length && (n = new An("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var gr = null, _r = null;
	function vr(e) {
		Bf(e, 0);
	}
	function yr(e) {
		if (Gt(Tt(e))) return e;
	}
	function br(e, t) {
		if (e === "change") return t;
	}
	var xr = !1;
	if (vn) {
		var Sr;
		if (vn) {
			var Cr = "oninput" in document;
			if (!Cr) {
				var wr = document.createElement("div");
				wr.setAttribute("oninput", "return;"), Cr = typeof wr.oninput == "function";
			}
			Sr = Cr;
		} else Sr = !1;
		xr = Sr && (!document.documentMode || 9 < document.documentMode);
	}
	function Tr() {
		gr && (gr.detachEvent("onpropertychange", Er), _r = gr = null);
	}
	function Er(e) {
		if (e.propertyName === "value" && yr(_r)) {
			var t = [];
			hr(t, _r, e, dn(e)), gn(vr, t);
		}
	}
	function Dr(e, t, n) {
		e === "focusin" ? (Tr(), gr = t, _r = n, gr.attachEvent("onpropertychange", Er)) : e === "focusout" && Tr();
	}
	function Or(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return yr(_r);
	}
	function kr(e, t) {
		if (e === "click") return yr(t);
	}
	function Ar(e, t) {
		if (e === "input" || e === "change") return yr(t);
	}
	function jr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var Mr = typeof Object.is == "function" ? Object.is : jr;
	function Nr(e, t) {
		if (Mr(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!Oe.call(t, i) || !Mr(e[i], t[i])) return !1;
		}
		return !0;
	}
	function Pr(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function Fr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function Ir(e, t) {
		var n = Fr(e);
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
			n = Fr(n);
		}
	}
	function Lr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Lr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function Rr(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Pr(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Pr(e.document);
		}
		return t;
	}
	function zr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var Br = vn && "documentMode" in document && 11 >= document.documentMode, Vr = null, Hr = null, Ur = null, Wr = !1;
	function Gr(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		Wr || Vr == null || Vr !== Pr(r) || (r = Vr, "selectionStart" in r && zr(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), Ur && Nr(Ur, r) || (Ur = r, r = qf(Hr, "onSelect"), 0 < r.length && (t = new An("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = Vr)));
	}
	function Kr(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var qr = {
		animationend: Kr("Animation", "AnimationEnd"),
		animationiteration: Kr("Animation", "AnimationIteration"),
		animationstart: Kr("Animation", "AnimationStart"),
		transitionrun: Kr("Transition", "TransitionRun"),
		transitionstart: Kr("Transition", "TransitionStart"),
		transitioncancel: Kr("Transition", "TransitionCancel"),
		transitionend: Kr("Transition", "TransitionEnd")
	}, Jr = {}, Yr = {};
	vn && (Yr = document.createElement("div").style, "AnimationEvent" in window || (delete qr.animationend.animation, delete qr.animationiteration.animation, delete qr.animationstart.animation), "TransitionEvent" in window || delete qr.transitionend.transition);
	function Xr(e) {
		if (Jr[e]) return Jr[e];
		if (!qr[e]) return e;
		var t = qr[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in Yr) return Jr[e] = t[n];
		return e;
	}
	var Zr = Xr("animationend"), Qr = Xr("animationiteration"), $r = Xr("animationstart"), ei = Xr("transitionrun"), ti = Xr("transitionstart"), ni = Xr("transitioncancel"), ri = Xr("transitionend"), ii = /* @__PURE__ */ new Map(), ai = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	ai.push("scrollEnd");
	function oi(e, t) {
		ii.set(e, t), jt(t, [e]);
	}
	var si = 0;
	function ci(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = vd.identifierPrefix;
		var n = si++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function li(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = Ed;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function ui(e, t) {
		return e = li(e), t = li(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var di = typeof reportError == "function" ? reportError : function(e) {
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
	}, fi = [], pi = 0, mi = 0;
	function hi() {
		for (var e = pi, t = mi = pi = 0; t < e;) {
			var n = fi[t];
			fi[t++] = null;
			var r = fi[t];
			fi[t++] = null;
			var i = fi[t];
			fi[t++] = null;
			var a = fi[t];
			if (fi[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && yi(n, i, a);
		}
	}
	function gi(e, t, n, r) {
		fi[pi++] = e, fi[pi++] = t, fi[pi++] = n, fi[pi++] = r, mi |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function _i(e, t, n, r) {
		return gi(e, t, n, r), bi(e);
	}
	function vi(e, t) {
		return gi(e, null, null, t), bi(e);
	}
	function yi(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - K(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function bi(e) {
		if (50 < Dd) throw Dd = 0, Od = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var xi = {};
	function Si(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function Ci(e, t, n, r) {
		return new Si(e, t, n, r);
	}
	function wi(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function Ti(e, t) {
		var n = e.alternate;
		return n === null ? (n = Ci(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function Ei(e, t) {
		e.flags &= 0x47f00002;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function Di(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof r == "function") wi(r) && (s = 1);
		else if (typeof r == "string") s = qm(e, n, me.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (r) {
			case R: return e = Ci(31, n, t, a), e.elementType = R, e.lanes = o, e;
			case j: return Oi(n.children, a, o, t);
			case ee:
				s = 8, a |= 24;
				break;
			case M: return e = Ci(12, n, t, a | 2), e.elementType = M, e.lanes = o, e;
			case te: return e = Ci(13, n, t, a), e.elementType = te, e.lanes = o, e;
			case ne: return e = Ci(19, n, t, a), e.elementType = ne, e.lanes = o, e;
			case re:
			case ae: return e = a | 32, e = Ci(30, n, t, e), e.elementType = ae, e.lanes = o, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case P:
						s = 10;
						break e;
					case N:
						s = 9;
						break e;
					case F:
						s = 11;
						break e;
					case I:
						s = 14;
						break e;
					case L:
						s = 16, r = null;
						break e;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = Ci(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function Oi(e, t, n, r) {
		return e = Ci(7, e, r, t), e.lanes = n, e;
	}
	function ki(e, t, n) {
		return e = Ci(6, e, null, t), e.lanes = n, e;
	}
	function Ai(e) {
		var t = Ci(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function ji(e, t, n) {
		return t = Ci(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var Mi = /* @__PURE__ */ new WeakMap();
	function Ni(e, t) {
		if (typeof e == "object" && e) {
			var n = Mi.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: De(t)
			}, Mi.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: De(t)
		};
	}
	var Pi = [], Fi = 0, Ii = null, Li = 0, Ri = [], zi = 0, Bi = null, Vi = 1, Hi = "";
	function Ui(e, t) {
		Pi[Fi++] = Li, Pi[Fi++] = Ii, Ii = e, Li = t;
	}
	function Wi(e, t, n) {
		Ri[zi++] = Vi, Ri[zi++] = Hi, Ri[zi++] = Bi, Bi = e;
		var r = Vi;
		e = Hi;
		var i = 32 - K(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - K(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, Vi = 1 << 32 - K(t) + i | n << i | r, Hi = a + e;
		} else Vi = 1 << a | n << i | r, Hi = e;
	}
	function Gi(e) {
		e.return !== null && (Ui(e, 1), Wi(e, 1, 0));
	}
	function Ki(e) {
		for (; e === Ii;) Ii = Pi[--Fi], Pi[Fi] = null, Li = Pi[--Fi], Pi[Fi] = null;
		for (; e === Bi;) Bi = Ri[--zi], Ri[zi] = null, Hi = Ri[--zi], Ri[zi] = null, Vi = Ri[--zi], Ri[zi] = null;
	}
	function qi(e, t) {
		Ri[zi++] = Vi, Ri[zi++] = Hi, Ri[zi++] = Bi, Vi = t.id, Hi = t.overflow, Bi = e;
	}
	var Ji = null, Yi = null, Y = !1, Xi = null, Zi = !1, Qi = Error(i(519));
	function $i(e) {
		throw aa(Ni(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), Qi;
	}
	function ea(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[pt] = e, t[mt] = r, n) {
			case "dialog":
				$("cancel", t), $("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				$("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < Rf.length; n++) $(Rf[n], t);
				break;
			case "source":
				$("error", t);
				break;
			case "img":
			case "image":
			case "link":
				$("error", t), $("load", t);
				break;
			case "details":
				$("toggle", t);
				break;
			case "input":
				$("invalid", t), Yt(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				$("invalid", t);
				break;
			case "textarea": $("invalid", t), $t(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || $f(t.textContent, n) ? (r.popover != null && ($("beforetoggle", t), $("toggle", t)), r.onScroll != null && $("scroll", t), r.onScrollEnd != null && $("scrollend", t), r.onClick != null && (t.onclick = ln), t = !0) : t = !1, t || $i(e, !0);
	}
	function ta(e) {
		for (Ji = e.return; Ji;) switch (Ji.tag) {
			case 5:
			case 31:
			case 13:
				Zi = !1;
				return;
			case 27:
			case 3:
				Zi = !0;
				return;
			default: Ji = Ji.return;
		}
	}
	function na(e) {
		if (e !== Ji) return !1;
		if (!Y) return ta(e), Y = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || pp(e.type, e.memoizedProps)), n = !n), n && Yi && $i(e), ta(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			Yi = dm(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			Yi = dm(e);
		} else t === 27 ? (t = Yi, Sp(e.type) ? (e = um, um = null, Yi = e) : Yi = t) : Yi = Ji ? lm(e.stateNode.nextSibling) : null;
		return !0;
	}
	function ra() {
		Yi = Ji = null, Y = !1;
	}
	function ia() {
		var e = Xi;
		return e !== null && (ud === null ? ud = e : ud.push.apply(ud, e), Xi = null), e;
	}
	function aa(e) {
		Xi === null ? Xi = [e] : Xi.push(e);
	}
	var oa = fe(null), sa = null, ca = null;
	function la(e, t, n) {
		W(oa, t._currentValue), t._currentValue = n;
	}
	function ua(e) {
		e._currentValue = oa.current, pe(oa);
	}
	function da(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function fa(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				e: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), da(o.return, n, e), r || (s = null);
						break e;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), da(s, n, e), s = null;
			} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, s = a.alternate, s !== null && (s.lanes |= n), da(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if (a = s.sibling, a !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function pa(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if (s = s.memoizedProps, s !== null) {
					var c = a.type;
					Mr(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === _e.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [sh] : e.push(sh));
			}
			a = a.return;
		}
		return e !== null && fa(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function ma(e) {
		for (e = e.firstContext; e !== null;) {
			if (!Mr(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function ha(e) {
		sa = e, ca = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function ga(e) {
		return va(sa, e);
	}
	function _a(e, t) {
		return sa === null && ha(e), va(e, t);
	}
	function va(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, ca === null) {
			if (e === null) throw Error(i(308));
			ca = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else ca = ca.next = t;
		return n;
	}
	var ya = typeof AbortController < "u" ? AbortController : function() {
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
	}, ba = t.unstable_scheduleCallback, xa = t.unstable_NormalPriority, Sa = {
		$$typeof: P,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function Ca() {
		return {
			controller: new ya(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function wa(e) {
		e.refCount--, e.refCount === 0 && ba(xa, function() {
			e.controller.abort();
		});
	}
	function Ta(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var Ea = null;
	function Da(e) {
		var t = e.transitionTypes;
		return e.transitionTypes = null, t;
	}
	var Oa = null, ka = 0, Aa = 0, ja = null;
	function Ma(e, t) {
		if (Oa === null) {
			var n = Oa = [];
			ka = 0, Aa = Nf(), ja = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return ka++, t.then(Na, Na), t;
	}
	function Na() {
		if (--ka === 0 && (Ea = null, Oa !== null)) {
			ja !== null && (ja.status = "fulfilled");
			var e = Oa;
			Oa = null, Aa = 0, ja = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function Pa(e, t) {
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
	var Fa = V.S;
	V.S = function(e, t) {
		if (pd = Ne(), typeof t == "object" && t && typeof t.then == "function" && Ma(e, t), Ea !== null) for (var n = yf; n !== null;) Ta(n, Ea), n = n.next;
		if (n = e.types, n !== null) {
			for (var r = yf; r !== null;) Ta(r, n), r = r.next;
			if (Aa !== 0) {
				r = Ea, r === null && (r = Ea = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		Fa !== null && Fa(e, t);
	};
	var Ia = fe(null);
	function La() {
		var e = Ia.current;
		return e === null ? Xu.pooledCache : e;
	}
	function Ra(e, t) {
		t === null ? W(Ia, Ia.current) : W(Ia, t.pool);
	}
	function za() {
		var e = La();
		return e === null ? null : {
			parent: Sa._currentValue,
			pool: e
		};
	}
	var Ba = Error(i(460)), Va = Error(i(474)), Ha = Error(i(542)), Ua = { then: function() {} };
	function Wa(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function Ga(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(ln, ln), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, Ya(e), e === void 0 && !("reason" in t) ? Error(i(600)) : e;
			default:
				if (typeof t.status == "string") t.then(ln, ln);
				else {
					if (e = Xu, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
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
					case "rejected": throw e = t.reason, Ya(e), e;
				}
				throw qa = t, Ba;
		}
	}
	function Ka(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (qa = e, Ba) : e;
		}
	}
	var qa = null;
	function Ja() {
		if (qa === null) throw Error(i(459));
		var e = qa;
		return qa = null, e;
	}
	function Ya(e) {
		if (e === Ba || e === Ha) throw Error(i(483));
	}
	var Xa = null, Za = 0;
	function Qa(e) {
		var t = Za;
		return Za += 1, Xa === null && (Xa = []), Ga(Xa, e, t);
	}
	function $a(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function eo(e, t) {
		throw t.$$typeof === D ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function to(e) {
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
		function a(e, t) {
			return e = Ti(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 0x8000002, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 0x8000002), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = ki(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === j ? (e = d(e, t, n.props.children, r, n.key), $a(e, n), e) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === L && Ka(i) === t.type) ? (t = a(t, n.props), $a(t, n), t.return = e, t) : (t = Di(n.type, n.key, n.props, null, e.mode, r), $a(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = ji(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = Oi(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = ki("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case k: return n = Di(t.type, t.key, t.props, null, e.mode, n), $a(n, t), n.return = e, n;
					case A: return t = ji(t, e.mode, n), t.return = e, t;
					case L: return t = Ka(t), f(e, t, n);
				}
				if (B(t) || se(t)) return t = Oi(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, Qa(t), n);
				if (t.$$typeof === P) return f(e, _a(e, t), n);
				eo(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case k: return n.key === i ? l(e, t, n, r) : null;
					case A: return n.key === i ? u(e, t, n, r) : null;
					case L: return n = Ka(n), p(e, t, n, r);
				}
				if (B(n) || se(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, Qa(n), r);
				if (n.$$typeof === P) return p(e, t, _a(e, n), r);
				eo(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case k: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case A: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case L: return r = Ka(r), m(e, t, n, r, i);
				}
				if (B(r) || se(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, Qa(r), i);
				if (r.$$typeof === P) return m(e, t, n, _a(t, r), i);
				eo(t, r);
			}
			return null;
		}
		function h(i, a, s, c) {
			for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), Y && Ui(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return Y && Ui(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && (_ = g.alternate, _ !== null && d.delete(_.key === null ? h : _.key)), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), Y && Ui(i, h), l;
		}
		function g(a, s, c, l) {
			if (c == null) throw Error(i(151));
			for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(a, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(a, h), Y && Ui(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return Y && Ui(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && (_ = v.alternate, _ !== null && h.delete(_.key === null ? g : _.key)), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), Y && Ui(a, g), u;
		}
		function _(e, r, o, c) {
			if (typeof o == "object" && o && o.type === j && o.key === null && o.props.ref === void 0 && (o = o.props.children), typeof o == "object" && o) {
				switch (o.$$typeof) {
					case k:
						e: {
							for (var l = o.key; r !== null;) {
								if (r.key === l) {
									if (l = o.type, l === j) {
										if (r.tag === 7) {
											n(e, r.sibling), c = a(r, o.props.children), $a(c, o), c.return = e, e = c;
											break e;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === L && Ka(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), $a(c, o), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							o.type === j ? (c = Oi(o.props.children, e.mode, c, o.key), $a(c, o), c.return = e, e = c) : (c = Di(o.type, o.key, o.props, null, e.mode, c), $a(c, o), c.return = e, e = c);
						}
						return s(e);
					case A:
						e: {
							for (l = o.key; r !== null;) {
								if (r.key === l) {
									if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
										n(e, r.sibling), c = a(r, o.children || []), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							c = ji(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case L: return o = Ka(o), _(e, r, o, c);
				}
				if (B(o)) return h(e, r, o, c);
				if (se(o)) {
					if (l = se(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return _(e, r, Qa(o), c);
				if (o.$$typeof === P) return _(e, r, _a(e, o), c);
				eo(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = ki(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				Za = 0;
				var i = _(e, t, n, r);
				return Xa = null, i;
			} catch (t) {
				if (t === Ba || t === Ha) throw t;
				var a = Ci(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var no = to(!0), ro = to(!1), io = !1;
	function ao(e) {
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
	function oo(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function so(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function co(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, Yu & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = bi(e), yi(e, null, n), t;
		}
		return gi(e, r, t, n), bi(e);
	}
	function lo(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, ot(e, n);
		}
	}
	function uo(e, t) {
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
	var fo = !1;
	function po() {
		if (fo) {
			var e = ja;
			if (e !== null) throw e;
		}
	}
	function mo(e, t, n, r) {
		fo = !1;
		var i = e.updateQueue;
		io = !1;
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
				if (p ? (Q & f) === f : (r & f) === f) {
					f !== 0 && f === Aa && (fo = !0), u !== null && (u = u.next = {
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
							case 2: io = !0;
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
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), id |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function ho(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function go(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) ho(n[e], t);
	}
	var _o = fe(null), vo = fe(0);
	function yo(e, t) {
		e = nd, W(vo, e), W(_o, t), nd = e | t.baseLanes;
	}
	function bo() {
		W(vo, nd), W(_o, _o.current);
	}
	function xo() {
		nd = vo.current, pe(_o), pe(vo);
	}
	var So = fe(null), Co = null;
	function wo(e) {
		var t = e.alternate;
		W(ko, ko.current & 1), W(So, e), Co === null && (t === null || _o.current !== null || t.memoizedState !== null) && (Co = e);
	}
	function To(e) {
		W(ko, ko.current), W(So, e), Co === null && (Co = e);
	}
	function Eo(e) {
		e.tag === 22 ? (W(ko, ko.current), W(So, e), Co === null && (Co = e)) : Do();
	}
	function Do() {
		W(ko, ko.current), W(So, So.current);
	}
	function Oo(e) {
		pe(So), Co === e && (Co = null), pe(ko);
	}
	var ko = fe(0);
	function Ao(e, t) {
		W(So, So.current), W(ko, t);
	}
	function jo(e) {
		pe(ko), pe(So), Co === e && (Co = null);
	}
	function Mo(e) {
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
	var No = 0, X = null, Po = null, Fo = null, Io = !1, Lo = !1, Ro = !1, zo = 0, Bo = 0, Vo = null, Ho = 0;
	function Uo() {
		throw Error(i(321));
	}
	function Wo(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!Mr(e[n], t[n])) return !1;
		return !0;
	}
	function Go(e, t, n, r, i, a) {
		return No = a, X = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, V.H = e === null || e.memoizedState === null ? cc : lc, Ro = !1, a = n(r, i), Ro = !1, Lo && (a = qo(t, n, r, i)), Ko(e), a;
	}
	function Ko(e) {
		V.H = sc;
		var t = Po !== null && Po.next !== null;
		if (No = 0, Fo = Po = X = null, Io = !1, Bo = 0, Vo = null, t) throw Error(i(300));
		e === null || Ec || (e = e.dependencies, e !== null && ma(e) && (Ec = !0));
	}
	function qo(e, t, n, r) {
		X = e;
		var a = 0;
		do {
			if (Lo && (Vo = null), Bo = 0, Lo = !1, 25 <= a) throw Error(i(301));
			if (a += 1, Fo = Po = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			V.H = uc, o = t(n, r);
		} while (Lo);
		return o;
	}
	function Jo() {
		var e = V.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? ts(t) : t, e = e.useState()[0], (Po === null ? null : Po.memoizedState) !== e && (X.flags |= 1024), t;
	}
	function Yo() {
		var e = zo !== 0;
		return zo = 0, e;
	}
	function Xo(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function Zo(e) {
		if (Io) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			Io = !1;
		}
		No = 0, Fo = Po = X = null, Lo = !1, Bo = zo = 0, Vo = null;
	}
	function Qo() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return Fo === null ? X.memoizedState = Fo = e : Fo = Fo.next = e, Fo;
	}
	function $o() {
		if (Po === null) {
			var e = X.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = Po.next;
		var t = Fo === null ? X.memoizedState : Fo.next;
		if (t !== null) Fo = t, Po = e;
		else {
			if (e === null) throw X.alternate === null ? Error(i(467)) : Error(i(310));
			Po = e, e = {
				memoizedState: Po.memoizedState,
				baseState: Po.baseState,
				baseQueue: Po.baseQueue,
				queue: Po.queue,
				next: null
			}, Fo === null ? X.memoizedState = Fo = e : Fo = Fo.next = e;
		}
		return Fo;
	}
	function es() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function ts(e) {
		var t = Bo;
		return Bo += 1, Vo === null && (Vo = []), e = Ga(Vo, e, t), t = X, (Fo === null ? t.memoizedState : Fo.next) === null && (t = t.alternate, V.H = t === null || t.memoizedState === null ? cc : lc), e;
	}
	function ns(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return ts(e);
			if (e.$$typeof === oe) return;
			if (e.$$typeof === P) return ga(e);
		}
		throw Error(i(438, String(e)));
	}
	function rs(e) {
		var t = null, n = X.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = X.alternate;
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
		}, n === null && (n = es(), X.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = ie;
		return t.index++, n;
	}
	function is(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function as(e) {
		return os($o(), Po, e);
	}
	function os(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (No & f) === f : (Q & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === Aa && (d = !0);
					else if ((No & p) === p) {
						u = u.next, p === Aa && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, X.lanes |= p, id |= p;
					f = u.action, Ro && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, X.lanes |= f, id |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !Mr(o, e.memoizedState) && (Ec = !0, d && (n = ja, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function ss(e) {
		var t = $o(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			Mr(o, t.memoizedState) || (Ec = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function cs(e, t, n) {
		var r = X, a = $o(), o = Y;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !Mr((Po || a).memoizedState, n);
		if (s && (a.memoizedState = n, Ec = !0), a = a.queue, Ns(ds.bind(null, r, a, e), [e]), e = a.getSnapshot !== t || s || Fo !== null && !!(Fo.memoizedState.tag & 1), Os(e ? 9 : 8, { destroy: void 0 }, us.bind(null, r, a, n, t), null), e) {
			if (r.flags |= 2048, Xu === null) throw Error(i(349));
			o || No & 127 || ls(r, t, n);
		}
		return n;
	}
	function ls(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = X.updateQueue, t === null ? (t = es(), X.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function us(e, t, n, r) {
		t.value = n, t.getSnapshot = r, fs(t) && ps(e);
	}
	function ds(e, t, n) {
		return n(function() {
			fs(t) && ps(e);
		});
	}
	function fs(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !Mr(e, n);
		} catch {
			return !0;
		}
	}
	function ps(e) {
		var t = vi(e, 2);
		t !== null && Md(t, e, 2);
	}
	function ms(e) {
		var t = Qo();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), Ro) {
				We(!0);
				try {
					n();
				} finally {
					We(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: is,
			lastRenderedState: e
		}, t;
	}
	function hs(e, t, n, r) {
		return e.baseState = n, os(e, Po, typeof r == "function" ? r : is);
	}
	function gs(e, t, n, r, a) {
		if (ic(e)) throw Error(i(485));
		if (e = t.action, e !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			V.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, _s(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function _s(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = V.T, o = {};
			o.types = a === null ? null : a.types, V.T = o;
			try {
				var s = n(i, r), c = V.S;
				c !== null && c(o, s), vs(e, t, s);
			} catch (n) {
				bs(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), V.T = a;
			}
		} else try {
			a = n(i, r), vs(e, t, a);
		} catch (n) {
			bs(e, t, n);
		}
	}
	function vs(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			ys(e, t, n);
		}, function(n) {
			return bs(e, t, n);
		}) : ys(e, t, n);
	}
	function ys(e, t, n) {
		t.status = "fulfilled", t.value = n, xs(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, _s(e, n)));
	}
	function bs(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, xs(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function xs(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function Ss(e, t) {
		return t;
	}
	function Cs(e, t) {
		if (Y) {
			var n = Xu.formState;
			if (n !== null) {
				e: {
					var r = X;
					if (Y) {
						if (Yi) {
							t: {
								for (var i = Yi, a = Zi; i.nodeType !== 8;) if (!a || (i = lm(i.nextSibling), i === null)) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								Yi = lm(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						$i(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = Qo(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Ss,
			lastRenderedState: t
		}, n.queue = r, n = tc.bind(null, X, r), r.dispatch = n, r = ms(!1), a = rc.bind(null, X, !1, r.queue), r = Qo(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = gs.bind(null, X, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function ws(e) {
		return Ts($o(), Po, e);
	}
	function Ts(e, t, n) {
		if (t = os(e, t, Ss)[0], e = as(is)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = ts(t);
		} catch (e) {
			throw e === Ba ? Ha : e;
		}
		else r = t;
		t = $o();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (X.flags |= 2048, Os(9, { destroy: void 0 }, Es.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Es(e, t) {
		e.action = t;
	}
	function Ds(e) {
		var t = $o(), n = Po;
		if (n !== null) return Ts(t, n, e);
		$o(), t = t.memoizedState, n = $o();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function Os(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = X.updateQueue, t === null && (t = es(), X.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function ks() {
		return $o().memoizedState;
	}
	function As(e, t, n, r) {
		var i = Qo();
		X.flags |= e, i.memoizedState = Os(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function js(e, t, n, r) {
		var i = $o();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		Po !== null && r !== null && Wo(r, Po.memoizedState.deps) ? i.memoizedState = Os(t, a, n, r) : (X.flags |= e, i.memoizedState = Os(1 | t, a, n, r));
	}
	function Ms(e, t) {
		As(8390656, 8, e, t);
	}
	function Ns(e, t) {
		js(2048, 8, e, t);
	}
	function Ps(e) {
		X.flags |= 4;
		var t = X.updateQueue;
		if (t === null) t = es(), X.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function Fs(e) {
		var t = $o().memoizedState;
		return Ps({
			ref: t,
			nextImpl: e
		}), function() {
			if (Yu & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function Is(e, t) {
		return js(4, 2, e, t);
	}
	function Ls(e, t) {
		return js(4, 4, e, t);
	}
	function Rs(e, t) {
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
	function zs(e, t, n) {
		n = n == null ? null : n.concat([e]), js(4, 4, Rs.bind(null, t, e), n);
	}
	function Bs() {}
	function Vs(e, t) {
		var n = $o();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && Wo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function Hs(e, t) {
		var n = $o();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && Wo(t, r[1])) return r[0];
		if (r = e(), Ro) {
			We(!0);
			try {
				e();
			} finally {
				We(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function Us(e, t, n) {
		return n === void 0 || No & 0x40000000 && !(Q & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = Ad(), X.lanes |= e, id |= e, n);
	}
	function Ws(e, t, n, r) {
		return Mr(n, t) ? n : _o.current === null ? !(No & 106) || No & 0x40000000 && !(Q & 261930) ? (Ec = !0, e.memoizedState = n) : (e = Ad(), X.lanes |= e, id |= e, t) : (e = Us(e, n, r), Mr(e, t) || (Ec = !0), e);
	}
	function Gs(e, t, n, r, i) {
		var a = H.p;
		H.p = a !== 0 && 8 > a ? a : 8;
		var o = V.T, s = {};
		s.types = o === null ? null : o.types, V.T = s, rc(e, !1, t, n);
		try {
			var c = i(), l = V.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? nc(e, t, Pa(c, r), kd(e)) : nc(e, t, r, kd(e));
		} catch (n) {
			nc(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, kd());
		} finally {
			H.p = a, o !== null && s.types !== null && (o.types = s.types), V.T = o;
		}
	}
	function Ks() {}
	function qs(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		Gs(e, Js(e).queue, t, ue, n === null ? Ks : function() {
			return Ys(e), n(r);
		});
	}
	function Js(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: ue,
			baseState: ue,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: is,
				lastRenderedState: ue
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
				lastRenderedReducer: is,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function Ys(e) {
		var t = Js(e);
		t.next === null && (t = e.alternate.memoizedState), nc(e, t.next.queue, {}, kd());
	}
	function Xs() {
		return ga(sh);
	}
	function Zs() {
		return $o().memoizedState;
	}
	function Qs() {
		return $o().memoizedState;
	}
	function $s(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = kd();
					e = so(n);
					var r = co(t, e, n);
					r !== null && (Md(r, t, n), lo(r, t, n)), t = { cache: Ca() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function ec(e, t, n) {
		var r = kd();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, ic(e) ? ac(t, n) : (n = _i(e, t, n, r), n !== null && (Md(n, e, r), oc(n, t, r)));
	}
	function tc(e, t, n) {
		nc(e, t, n, kd());
	}
	function nc(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (ic(e)) ac(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, Mr(s, o)) return gi(e, t, i, 0), Xu === null && hi(), !1;
			} catch {}
			if (n = _i(e, t, i, r), n !== null) return Md(n, e, r), oc(n, t, r), !0;
		}
		return !1;
	}
	function rc(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: Nf(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, ic(e)) {
			if (t) throw Error(i(479));
		} else t = _i(e, n, r, 2), t !== null && Md(t, e, 2);
	}
	function ic(e) {
		var t = e.alternate;
		return e === X || t !== null && t === X;
	}
	function ac(e, t) {
		Lo = Io = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function oc(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, ot(e, n);
		}
	}
	var sc = {
		readContext: ga,
		use: ns,
		useCallback: Uo,
		useContext: Uo,
		useEffect: Uo,
		useImperativeHandle: Uo,
		useLayoutEffect: Uo,
		useInsertionEffect: Uo,
		useMemo: Uo,
		useReducer: Uo,
		useRef: Uo,
		useState: Uo,
		useDebugValue: Uo,
		useDeferredValue: Uo,
		useTransition: Uo,
		useSyncExternalStore: Uo,
		useId: Uo,
		useHostTransitionStatus: Uo,
		useFormState: Uo,
		useActionState: Uo,
		useOptimistic: Uo,
		useMemoCache: Uo,
		useCacheRefresh: Uo,
		useEffectEvent: Uo
	}, cc = {
		readContext: ga,
		use: ns,
		useCallback: function(e, t) {
			return Qo().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: ga,
		useEffect: Ms,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), As(4194308, 4, Rs.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return As(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			As(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = Qo();
			t = t === void 0 ? null : t;
			var r = e();
			if (Ro) {
				We(!0);
				try {
					e();
				} finally {
					We(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = Qo();
			if (n !== void 0) {
				var i = n(t);
				if (Ro) {
					We(!0);
					try {
						n(t);
					} finally {
						We(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = ec.bind(null, X, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = Qo();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = ms(e);
			var t = e.queue, n = tc.bind(null, X, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: Bs,
		useDeferredValue: function(e, t) {
			return Us(Qo(), e, t);
		},
		useTransition: function() {
			var e = ms(!1);
			return e = Gs.bind(null, X, e.queue, !0, !1), Qo().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = X, a = Qo();
			if (Y) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), Xu === null) throw Error(i(349));
				Q & 127 || ls(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, Ms(ds.bind(null, r, o, e), [e]), r.flags |= 2048, Os(9, { destroy: void 0 }, us.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = Qo(), t = Xu.identifierPrefix;
			if (Y) {
				var n = Hi, r = Vi;
				n = (r & ~(1 << 32 - K(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = zo++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = Ho++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: Xs,
		useFormState: Cs,
		useActionState: Cs,
		useOptimistic: function(e) {
			var t = Qo();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = rc.bind(null, X, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: rs,
		useCacheRefresh: function() {
			return Qo().memoizedState = $s.bind(null, X);
		},
		useEffectEvent: function(e) {
			var t = Qo(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (Yu & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, lc = {
		readContext: ga,
		use: ns,
		useCallback: Vs,
		useContext: ga,
		useEffect: Ns,
		useImperativeHandle: zs,
		useInsertionEffect: Is,
		useLayoutEffect: Ls,
		useMemo: Hs,
		useReducer: as,
		useRef: ks,
		useState: function() {
			return as(is);
		},
		useDebugValue: Bs,
		useDeferredValue: function(e, t) {
			return Ws($o(), Po.memoizedState, e, t);
		},
		useTransition: function() {
			var e = as(is)[0], t = $o().memoizedState;
			return [typeof e == "boolean" ? e : ts(e), t];
		},
		useSyncExternalStore: cs,
		useId: Zs,
		useHostTransitionStatus: Xs,
		useFormState: ws,
		useActionState: ws,
		useOptimistic: function(e, t) {
			return hs($o(), Po, e, t);
		},
		useMemoCache: rs,
		useCacheRefresh: Qs,
		useEffectEvent: Fs
	}, uc = {
		readContext: ga,
		use: ns,
		useCallback: Vs,
		useContext: ga,
		useEffect: Ns,
		useImperativeHandle: zs,
		useInsertionEffect: Is,
		useLayoutEffect: Ls,
		useMemo: Hs,
		useReducer: ss,
		useRef: ks,
		useState: function() {
			return ss(is);
		},
		useDebugValue: Bs,
		useDeferredValue: function(e, t) {
			var n = $o();
			return Po === null ? Us(n, e, t) : Ws(n, Po.memoizedState, e, t);
		},
		useTransition: function() {
			var e = ss(is)[0], t = $o().memoizedState;
			return [typeof e == "boolean" ? e : ts(e), t];
		},
		useSyncExternalStore: cs,
		useId: Zs,
		useHostTransitionStatus: Xs,
		useFormState: Ds,
		useActionState: Ds,
		useOptimistic: function(e, t) {
			var n = $o();
			return Po === null ? (n.baseState = e, [e, n.queue.dispatch]) : hs(n, Po, e, t);
		},
		useMemoCache: rs,
		useCacheRefresh: Qs,
		useEffectEvent: Fs
	};
	function dc(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : T({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var fc = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = kd(), i = so(r);
			i.payload = t, n != null && (i.callback = n), t = co(e, i, r), t !== null && (Md(t, e, r), lo(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = kd(), i = so(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = co(e, i, r), t !== null && (Md(t, e, r), lo(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = kd(), r = so(n);
			r.tag = 2, t != null && (r.callback = t), t = co(e, r, n), t !== null && (Md(t, e, n), lo(t, e, n));
		}
	};
	function pc(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !Nr(n, r) || !Nr(i, a) : !0;
	}
	function mc(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && fc.enqueueReplaceState(t, t.state, null);
	}
	function hc(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = T({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function gc(e) {
		di(e);
	}
	function _c(e) {
		console.error(e);
	}
	function vc(e) {
		di(e);
	}
	function yc(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function bc(e, t, n) {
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
	function xc(e, t, n) {
		return n = so(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			yc(e, t);
		}, n;
	}
	function Sc(e) {
		return e = so(e), e.tag = 3, e;
	}
	function Cc(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				bc(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			bc(t, n, r), typeof i != "function" && (gd === null ? gd = /* @__PURE__ */ new Set([this]) : gd.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function wc(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && pa(t, n, a, !0), n = So.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return Co === null ? Wd() : n.alternate === null && rd === 0 && (rd = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === Ua ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), pf(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === Ua ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), pf(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return pf(e, r, a), Wd(), !1;
		}
		if (Y) return t = So.current, t === null ? (r !== Qi && (t = Error(i(423), { cause: r }), aa(Ni(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = Ni(r, n), a = xc(e.stateNode, r, a), uo(e, a), rd !== 4 && (rd = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== Qi && (e = Error(i(422), { cause: r }), aa(Ni(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = Ni(o, n), ld === null ? ld = [o] : ld.push(o), rd !== 4 && (rd = 2), t === null) return !0;
		r = Ni(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = xc(n.stateNode, r, e), uo(n, e), !1;
				case 1:
					if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (gd === null || !gd.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = Sc(a), Cc(a, e, n, r), uo(n, a), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var Tc = Error(i(461)), Ec = !1;
	function Dc(e, t, n, r) {
		t.child = e === null ? ro(t, null, n, r) : no(t, e.child, n, r);
	}
	function Oc(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return ha(t), r = Go(e, t, n, o, a, i), s = Yo(), e !== null && !Ec ? (Xo(e, t, i), nl(e, t, i)) : (Y && s && Gi(t), t.flags |= 1, Dc(e, t, r, i), t.child);
	}
	function kc(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !wi(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, Ac(e, t, a, r, i)) : (e = Di(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !rl(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? Nr : n, n(o, r) && e.ref === t.ref) return nl(e, t, i);
		}
		return t.flags |= 1, e = Ti(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function Ac(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (Nr(a, r) && e.ref === t.ref) {
				if (Ec = !1, t.pendingProps = r = a, rl(e, i)) e.flags & 131072 && (Ec = !0);
				else return t.lanes = e.lanes, nl(e, t, i);
			}
		}
		return Rc(e, t, n, r, i);
	}
	function jc(e, t, n, r) {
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
				return Nc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && Ra(t, a === null ? null : a.cachePool), a === null ? bo() : yo(t, a), Eo(t);
			else return r = t.lanes = 536870912, Nc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && Ra(t, null), bo(), Do()) : (Ra(t, a.cachePool), yo(t, a), Do(), t.memoizedState = null);
		return Dc(e, t, i, n), t.child;
	}
	function Mc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function Nc(e, t, n, r, i) {
		var a = La();
		return a = a === null ? null : {
			parent: Sa._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && Ra(t, null), bo(), Eo(t), e !== null && pa(e, t, r, !0), t.childLanes = i, null;
	}
	function Pc(e, t) {
		return t = qc({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function Fc(e, t, n) {
		return no(t, e.child, null, n), e = Pc(t, t.pendingProps), e.flags |= 2, Oo(t), t.memoizedState = null, e;
	}
	function Ic(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (Y) {
				if (r.mode === "hidden") return e = Pc(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, Mc(null, e);
				if (To(t), (e = Yi) ? (e = am(e, Zi), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Bi === null ? null : {
						id: Vi,
						overflow: Hi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Ai(e), n.return = t, t.child = n, Ji = t, Yi = null)) : e = null, e === null) throw $i(t);
				return t.lanes = 536870912, null;
			}
			return Pc(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (To(t), a) {
				if (t.flags & 256) t.flags &= -257, t = Fc(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (Ec || pa(e, t, n, !1), a = (n & e.childLanes) !== 0, Ec || a) {
				if (_o.current === null) {
					if (r = Xu, r !== null && (s = st(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, vi(e, s), Md(r, e, s), Tc;
					Wd();
				}
				t = Fc(e, t, n);
			} else e = o.treeContext, Yi = lm(s.nextSibling), Ji = t, Y = !0, Xi = null, Zi = !1, e !== null && qi(t, e), t = Pc(t, r), t.flags |= 0x8001000;
			return t;
		}
		return e = Ti(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function Lc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function Rc(e, t, n, r, i) {
		return ha(t), n = Go(e, t, n, r, void 0, i), r = Yo(), e !== null && !Ec ? (Xo(e, t, i), nl(e, t, i)) : (Y && r && Gi(t), t.flags |= 1, Dc(e, t, n, i), t.child);
	}
	function zc(e, t, n, r, i, a) {
		return ha(t), t.updateQueue = null, n = qo(t, r, n, i), Ko(e), r = Yo(), e !== null && !Ec ? (Xo(e, t, a), nl(e, t, a)) : (Y && r && Gi(t), t.flags |= 1, Dc(e, t, n, a), t.child);
	}
	function Bc(e, t, n, r, i) {
		if (ha(t), t.stateNode === null) {
			var a = xi, o = n.contextType;
			typeof o == "object" && o && (a = ga(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = fc, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, ao(t), o = n.contextType, a.context = typeof o == "object" && o ? ga(o) : xi, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (dc(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && fc.enqueueReplaceState(a, a.state, null), mo(t, r, a, i), po(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = hc(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = xi, typeof u == "object" && u && (o = ga(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && mc(t, a, r, o), io = !1;
			var f = t.memoizedState;
			a.state = f, mo(t, r, a, i), po(), l = t.memoizedState, s || f !== l || io ? (typeof d == "function" && (dc(t, n, d, r), l = t.memoizedState), (c = io || pc(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, oo(e, t), o = t.memoizedProps, u = hc(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = xi, typeof l == "object" && l && (c = ga(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && mc(t, a, r, c), io = !1, f = t.memoizedState, a.state = f, mo(t, r, a, i), po();
			var p = t.memoizedState;
			o !== d || f !== p || io || e !== null && e.dependencies !== null && ma(e.dependencies) ? (typeof s == "function" && (dc(t, n, s, r), p = t.memoizedState), (u = io || pc(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && ma(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, Lc(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = no(t, e.child, null, i), t.child = no(t, null, n, i)) : Dc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = nl(e, t, i), e;
	}
	function Vc(e, t, n, r) {
		return ra(), t.flags |= 256, Dc(e, t, n, r), t.child;
	}
	var Hc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function Uc(e) {
		return {
			baseLanes: e,
			cachePool: za()
		};
	}
	function Wc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= sd), e;
	}
	function Gc(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(ko.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (Y) {
				if (i ? wo(t) : Do(), (e = Yi) ? (e = am(e, Zi), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Bi === null ? null : {
						id: Vi,
						overflow: Hi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Ai(e), n.return = t, t.child = n, Ji = t, Yi = null)) : e = null, e === null) throw $i(t);
				return t.lanes = sm(e) ? 32 : 536870912, null;
			}
			return a = r.children, r = r.fallback, i ? (Do(), i = t.mode, a = qc({
				mode: "hidden",
				children: a
			}, i), r = Oi(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = Uc(n), r.childLanes = Wc(e, o, n), t.memoizedState = Hc, Mc(null, r)) : (wo(t), Kc(t, a));
		}
		var s = e.memoizedState;
		if (s !== null) {
			var c = s.dehydrated;
			if (c !== null) return Yc(e, t, a, o, r, c, s, n);
		}
		return i ? (Do(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = Ti(s, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = s.subtreeFlags & 0x47f00000, c === null ? (i = Oi(i, a, n, null), i.flags |= 2) : i = Ti(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, Mc(null, r), r = t.child, i = e.child.memoizedState, i === null ? i = Uc(n) : (a = i.cachePool, a === null ? a = za() : (s = Sa._currentValue, a = a.parent === s ? a : {
			parent: s,
			pool: s
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: a
		}), r.memoizedState = i, r.childLanes = Wc(e, o, n), t.memoizedState = Hc, Mc(e.child, r)) : (wo(t), n = e.child, e = n.sibling, n = Ti(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function Kc(e, t) {
		return t = qc({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function qc(e, t) {
		return e = Ci(22, e, null, t), e.lanes = 0, e;
	}
	function Jc(e, t, n) {
		return no(t, e.child, null, n), e = Kc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function Yc(e, t, n, r, a, o, s, c) {
		if (n) return t.flags & 256 ? (wo(t), t.flags &= -257, Jc(e, t, c)) : t.memoizedState === null ? (Do(), o = a.fallback, s = t.mode, a = qc({
			mode: "visible",
			children: a.children
		}, s), o = Oi(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, no(t, e.child, null, c), a = t.child, a.memoizedState = Uc(c), a.childLanes = Wc(e, r, c), t.memoizedState = Hc, Mc(null, a)) : (Do(), t.child = e.child, t.flags |= 128, null);
		if (wo(t), sm(o)) {
			if (r = o.nextSibling && o.nextSibling.dataset, r) var l = r.dgst;
			return r = l, r !== "" && (a = Error(i(419)), a.stack = "", a.digest = r, aa({
				value: a,
				source: null,
				stack: null
			})), Jc(e, t, c);
		}
		if (Ec || pa(e, t, c, !1), r = (c & e.childLanes) !== 0, Ec || r) {
			if (_o.current !== null) return Jc(e, t, c);
			if (r = Xu, r !== null && (a = st(r, c), a !== 0 && a !== s.retryLane)) throw s.retryLane = a, vi(e, a), Md(r, e, a), Tc;
			return om(o) || Wd(), Jc(e, t, c);
		}
		return om(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, Yi = lm(o.nextSibling), Ji = t, Y = !0, Xi = null, Zi = !1, e !== null && qi(t, e), t = Kc(t, a.children), t.flags |= 0x8001000, t);
	}
	function Xc(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), da(e.return, t, n);
	}
	function Zc(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && Mo(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function Qc(e, t, n, r, i, a) {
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
	function $c(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function el(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = ko.current;
		if (t.flags & 128) return Ao(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, Ao(t, o), i === "backwards" && e !== null ? ($c(e), Dc(e, t, r, n), $c(e)) : Dc(e, t, r, n), r = Y ? Li : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && Xc(e, n, t);
			else if (e.tag === 19) Xc(e, n, t);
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
				n = Zc(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, $c(t)), Qc(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && Mo(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				Qc(t, !0, n, null, a, r);
				break;
			case "together":
				Qc(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: n = Zc(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Qc(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function tl(e, t, n) {
		var r = t.pendingProps;
		return la(t, t.type, r.value), Dc(e, t, r.children, n), t.child;
	}
	function nl(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), id |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (pa(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = Ti(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Ti(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function rl(e, t) {
		return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && ma(e)));
	}
	function il(e, t, n) {
		switch (t.tag) {
			case 3:
				ve(t, t.stateNode.containerInfo), la(t, Sa, e.memoizedState.cache), ra();
				break;
			case 27:
			case 5:
				be(t);
				break;
			case 4:
				ve(t, t.stateNode.containerInfo);
				break;
			case 10:
				la(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, To(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) {
					if (r.dehydrated !== null) return wo(t), t.flags |= 128, null;
					r = pa(e, t, n, !1);
					var i = t.child.childLanes;
					return r || (n & i) !== 0 ? Gc(e, t, n) : (wo(t), e = nl(e, t, n), e === null ? null : e.sibling);
				}
				wo(t);
				break;
			case 19:
				if (t.flags & 128) return el(e, t, n);
				if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (pa(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return el(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Ao(t, ko.current), r) break;
				return null;
			case 22: return t.lanes = 0, jc(e, t, n, t.pendingProps);
			case 24: la(t, Sa, e.memoizedState.cache);
		}
		return nl(e, t, n);
	}
	function al(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) Ec = !0;
			else {
				if (!rl(e, n) && !(t.flags & 128)) return Ec = !1, il(e, t, n);
				Ec = !!(e.flags & 131072);
			}
		} else Ec = !1, Y && t.flags & 1048576 && Wi(t, Li, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = Ka(t.elementType), t.type = e, typeof e == "function") wi(e) ? (r = hc(e, r), t.tag = 1, t = Bc(null, t, e, r, n)) : (t.tag = 0, t = Rc(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === F) {
								t.tag = 11, t = Oc(null, t, e, r, n);
								break e;
							}
							if (a === I) {
								t.tag = 14, t = kc(null, t, e, r, n);
								break e;
							}
							if (a === P) {
								t.tag = 10, t.type = e, t = tl(null, t, n);
								break e;
							}
						}
						throw t = le(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return Rc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = hc(r, t.pendingProps), Bc(e, t, r, a, n);
			case 3:
				e: {
					if (ve(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, oo(e, t), mo(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, la(t, Sa, r), r !== o.cache && fa(t, [Sa], n, !0), po(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = Vc(e, t, r, n);
							break e;
						}
						if (r !== a) {
							a = Ni(Error(i(424)), t), aa(a), t = Vc(e, t, r, n);
							break e;
						}
						for (e = t.stateNode.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, Yi = lm(e.firstChild), Ji = t, Y = !0, Xi = null, Zi = !0, n = ro(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
					} else {
						if (ra(), r === a) {
							t = nl(e, t, n);
							break e;
						}
						Dc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return Lc(e, t), e === null ? (n = Nm(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : Y || (t.stateNode = fp(t.type, t.pendingProps, ge.current, t)) : t.memoizedState = Nm(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return be(t), e === null && Y && (r = t.stateNode = hm(t.type, t.pendingProps, ge.current), Ji = t, Zi = !0, a = Yi, Sp(t.type) ? (um = a, Yi = lm(r.firstChild)) : Yi = a), Dc(e, t, t.pendingProps.children, n), Lc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && Y && ((a = r = Yi) && (r = rm(r, t.type, t.pendingProps, Zi), r === null ? a = !1 : (t.stateNode = r, Ji = t, Yi = lm(r.firstChild), Zi = !1, a = !0)), a || $i(t)), be(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, pp(a, o) ? r = null : s !== null && pp(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = Go(e, t, Jo, null, null, n), sh._currentValue = a), Lc(e, t), Dc(e, t, r, n), t.child;
			case 6: return e === null && Y && ((e = n = Yi) && (n = im(n, t.pendingProps, Zi), n === null ? e = !1 : (t.stateNode = n, Ji = t, Yi = null, e = !0)), e || $i(t)), null;
			case 13: return Gc(e, t, n);
			case 4: return ve(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = no(t, null, r, n) : Dc(e, t, r, n), t.child;
			case 11: return Oc(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, Lc(e, t), Dc(e, t, r, n), t.child;
			case 8:
			case 12: return Dc(e, t, t.pendingProps.children, n), t.child;
			case 10: return tl(e, t, n);
			case 9: return a = t.type._context, r = t.pendingProps.children, ha(t), a = ga(a), r = r(a), t.flags |= 1, Dc(e, t, r, n), t.child;
			case 14: return kc(e, t, t.type, t.pendingProps, n);
			case 15: return Ac(e, t, t.type, t.pendingProps, n);
			case 19: return el(e, t, n);
			case 31: return Ic(e, t, n);
			case 22: return jc(e, t, n, t.pendingProps);
			case 24: return ha(t), r = ga(Sa), e === null ? (a = La(), a === null && (a = Xu, o = Ca(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, ao(t), la(t, Sa, a)) : ((e.lanes & n) !== 0 && (oo(e, t), mo(t, null, null, n), po()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, la(t, Sa, r), r !== a.cache && fa(t, [Sa], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), la(t, Sa, r))), Dc(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), r = t.pendingProps, r.name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : Y && Gi(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : Lc(e, t), Dc(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function ol(e) {
		e.flags |= 4;
	}
	function sl(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? Jm(t, r) : Jm(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (Vd()) e.flags |= 8192;
				else throw qa = Ua, Va;
			}
		} else e.flags &= -16777217;
	}
	function cl(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Ym(t)) {
			if (Vd()) e.flags |= 8192;
			else throw qa = Ua, Va;
		}
	}
	function ll(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : q(), e.lanes |= t, cd |= t);
	}
	function ul(e, t) {
		if (!Y) switch (e.tailMode) {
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
	function dl(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function fl(e, t, n) {
		var r = t.pendingProps;
		switch (Ki(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return dl(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), ua(Sa), ye(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (na(t) ? ol(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, ia())), dl(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (ol(t), o === null ? (dl(t), sl(t, a, null, r, n)) : (dl(t), cl(t, o))) : o ? o === e.memoizedState ? (dl(t), t.flags &= -16777217) : (ol(t), dl(t), cl(t, o)) : (e = e.memoizedProps, e !== r && ol(t), dl(t), sl(t, a, e, r, n)), null;
			case 27:
				if (xe(t), n = ge.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && ol(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return dl(t), t.subtreeFlags &= -33554433, null;
					}
					e = me.current, na(t) ? ea(t, e) : (e = hm(a, r, n), t.stateNode = e, ol(t));
				}
				return dl(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (xe(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && ol(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return dl(t), t.subtreeFlags &= -33554433, null;
					}
					if (o = me.current, na(t)) ea(t, o);
					else {
						var s = lp(ge.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[pt] = t, o[mt] = r;
						e: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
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
						switch (t.stateNode = o, np(o, a, r), a) {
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
						r && ol(t);
					}
				}
				return dl(t), t.subtreeFlags &= -33554433, sl(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && ol(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = ge.current, na(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = Ji, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[pt] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || $f(e.nodeValue, n)), e || $i(t, !0);
					} else e = lp(e).createTextNode(r), e[pt] = t, t.stateNode = e;
				}
				return dl(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = na(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[pt] = t;
						} else ra(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						dl(t), e = !1;
					} else n = ia(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (Oo(t), t) : (Oo(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return dl(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = na(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[pt] = t;
						} else ra(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						dl(t), a = !1;
					} else a = ia(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (Oo(t), t) : (Oo(t), null);
				}
				return Oo(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), ll(t, t.updateQueue), dl(t), null);
			case 4: return ye(), e === null && Uf(t.stateNode.containerInfo), t.flags |= 67108864, dl(t), null;
			case 10: return ua(t.type), dl(t), null;
			case 19:
				if (jo(t), r = t.memoizedState, r === null) return dl(t), null;
				if (a = !!(t.flags & 128), o = r.rendering, o === null) {
					if (a) ul(r, !1);
					else {
						if (rd !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (o = Mo(e), o !== null) {
								for (t.flags |= 128, ul(r, !1), e = o.updateQueue, t.updateQueue = e, ll(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) Ei(n, e), n = n.sibling;
								return Ao(t, ko.current & 1 | 2), Y && Ui(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && Ne() > md && (t.flags |= 128, a = !0, ul(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if (e = Mo(o), e !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, ll(t, e), ul(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !o.alternate && !Y) return dl(t), null;
						} else 2 * Ne() - r.renderingStartTime > md && n !== 536870912 && (t.flags |= 128, a = !0, ul(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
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
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Ne(), e.sibling = null, o = ko.current, o = a ? o & 1 | 2 : o & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || Y ? Ao(t, o) : (n = o, W(So, t), W(ko, n), Co === null && (Co = t)), Y && Ui(t, r.treeForkCount), e;
				}
				return dl(t), null;
			case 22:
			case 23: return Oo(t), xo(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (dl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : dl(t), n = t.updateQueue, n !== null && ll(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && pe(Ia), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), ua(Sa), dl(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, dl(t), null;
		}
		throw Error(i(156, t.tag));
	}
	function pl(e, t) {
		switch (Ki(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return ua(Sa), ye(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return xe(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (Oo(t), t.alternate === null) throw Error(i(340));
					ra();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (Oo(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					ra();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return jo(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return ye(), null;
			case 10: return ua(t.type), null;
			case 22:
			case 23: return Oo(t), xo(), e !== null && pe(Ia), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return ua(Sa), null;
			default: return null;
		}
	}
	function ml(e, t) {
		switch (Ki(t), t.tag) {
			case 3:
				ua(Sa), ye();
				break;
			case 26:
			case 27:
			case 5:
				xe(t);
				break;
			case 4:
				ye();
				break;
			case 31:
				t.memoizedState !== null && Oo(t);
				break;
			case 13:
				Oo(t);
				break;
			case 19:
				jo(t);
				break;
			case 10:
				ua(t.type);
				break;
			case 22:
			case 23:
				Oo(t), xo(), e !== null && pe(Ia);
				break;
			case 24: ua(Sa);
		}
	}
	function hl(e, t) {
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
			ff(t, t.return, e);
		}
	}
	function gl(e, t, n) {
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
								ff(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			ff(t, t.return, e);
		}
	}
	function _l(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				go(t, n);
			} catch (t) {
				ff(e, e.return, t);
			}
		}
	}
	function vl(e, t, n) {
		n.props = hc(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			ff(e, t, n);
		}
	}
	function yl(e, t) {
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
						var i = e.stateNode, a = ci(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = Pp(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new Fp(e);
							f(e.child, !1, Qp, o, void 0, void 0), e.stateNode = o;
						}
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			ff(e, t, n);
		}
	}
	function bl(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				ff(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				ff(e, t, n);
			}
			else n.current = null;
		}
	}
	function xl(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) em(e.stateNode, t[n]);
	}
	function Sl(e) {
		for (var t = e.return; t !== null && (Tl(t) && em(e.stateNode, t.stateNode), !wl(t));) t = t.return;
	}
	function Cl(e) {
		for (var t = e.return; t !== null && (Tl(t) && tm(e.stateNode, t.stateNode), !wl(t));) t = t.return;
	}
	function wl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function Tl(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function El(e) {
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
			ff(e, e.return, t);
		}
	}
	function Dl(e, t, n) {
		try {
			var r = e.stateNode;
			ip(r, e.type, n, t), r[mt] = t;
		} catch (t) {
			ff(e, e.return, t);
		}
	}
	function Ol(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Sp(e.type) || e.tag === 4;
	}
	function kl(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Ol(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Sp(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Al(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(i), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = ln)), xl(e, r), J = !0;
		else if (i !== 4 && (i === 27 && (xl(e, r), r = null, Sp(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null)) for (Al(e, t, n, r), e = e.sibling; e !== null;) Al(e, t, n, r), e = e.sibling;
	}
	function jl(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), xl(e, r), J = !0;
		else if (i !== 4 && (i === 27 && (xl(e, r), r = null, Sp(e.type) && (n = e.stateNode)), e = e.child, e !== null)) for (jl(e, t, n, r), e = e.sibling; e !== null;) jl(e, t, n, r), e = e.sibling;
	}
	function Ml(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			np(t, r, n), t[pt] = e, t[mt] = n;
		} catch (t) {
			ff(e, e.return, t);
		}
	}
	var Nl = !1, Pl = null;
	function Fl(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (Nl = !0);
	}
	var Il = null;
	function Ll() {
		var e = Il;
		return Il = null, e;
	}
	var Rl = 0;
	function zl(e, t, n, r, i) {
		return Rl = 0, Bl(e.child, t, n, r, i);
	}
	function Bl(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = Op(o);
					r.push(s), s.view && (a = !0);
				} else a || Op(o).view && (a = !0);
				Nl = !0, Tp(o, Rl === 0 ? t : t + "_" + Rl, n), Rl++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || Bl(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function Vl(e, t) {
		for (; e !== null;) e.tag === 5 ? Ep(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || Vl(e.child, t), e = e.sibling;
	}
	function Hl(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (Hl(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(i(544));
				var n = t.name;
				t = ui(t.default, t.share), t !== "none" && (zl(e, n, t, null, !1) || Vl(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function Ul(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = ci(r, n), a = ui(r.default, n.paired ? r.share : r.enter);
			a === "none" ? Hl(e) : zl(e, i, a, null, !1) ? (Hl(e), n.paired || t || jd(e, r.onEnter)) : Vl(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Ul(e, t), e = e.sibling;
		else Hl(e);
	}
	function Wl(e) {
		if (Pl !== null && Pl.size !== 0) {
			var t = Pl;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = ui(n.default, n.share);
								if (a !== "none" && (zl(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, jd(e, n.onShare)) : Vl(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					Wl(e);
				}
				e = e.sibling;
			}
		}
	}
	function Gl(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = ci(t, e.stateNode), r = Pl === null ? void 0 : Pl.get(n), i = ui(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (zl(e, n, i, null, !1) ? r === void 0 ? jd(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, Pl.delete(n), jd(e, t.onShare)) : Vl(e.child, !1)), Pl !== null && Wl(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Gl(e), e = e.sibling;
		else Pl !== null && Wl(e);
	}
	function Kl(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = ci(t, e.stateNode);
				t = ui(t.default, t.update), e.flags &= -5, t !== "none" && zl(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && Kl(e);
			e = e.sibling;
		}
	}
	function ql(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, Vl(e.child, !1));
				}
				ql(e);
			}
			e = e.sibling;
		}
	}
	function Jl(e) {
		if (e.tag === 30) e.stateNode.paired = null, Vl(e.child, !1), ql(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Jl(e), e = e.sibling;
		else ql(e);
	}
	function Yl(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? Vl(e.child, !1) : e.subtreeFlags & 33554432 && Yl(e), e = e.sibling;
	}
	function Xl(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && Rl < a.length) {
					var l = a[Rl], u = Op(c);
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
				e.flags & 4 && Tp(c, Rl === 0 ? n : n + "_" + Rl, i), s && e.flags & 4 || (Il === null && (Il = []), Il.push(c, Rl === 0 ? r : r + "_" + Rl, t.memoizedProps)), Rl++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : Xl(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function Zl(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = ci(n, r), a = ui(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(kp);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				Rl = 0, i = Xl(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || jd(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && Zl(e, t);
			e = e.sibling;
		}
	}
	var Ql = !1, $l = !1, eu = !1, tu = !1, nu = typeof WeakSet == "function" ? WeakSet : Set, ru = null, iu = !1, au = !1, ou = !1, su = !1;
	function cu(e, t, n) {
		if (e = e.containerInfo, sp = gh, e = Rr(e), zr(e)) {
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
		}, gh = !1, n = (n & 335544064) === n, ru = t, t = n ? 9270 : 1024; ru !== null;) {
			if (e = ru, n && (r = e.deletions, r !== null)) for (a = 0; a < r.length; a++) n && Gl(r[a]);
			if (e.alternate === null && e.flags & 2) n && Fl(e), lu(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && Gl(r), lu(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && Fl(e), lu(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, ru = r) : (n && Kl(e), lu(n));
			}
		}
		Pl = null;
	}
	function lu(e) {
		for (; ru !== null;) {
			var t = ru, n = e, r = t.alternate, a = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (a & 1024 && r !== null) {
						n = void 0, a = r.memoizedProps, r = r.memoizedState;
						var o = t.stateNode;
						try {
							var s = hc(t.type, a);
							n = o.getSnapshotBeforeUpdate(s, r), o.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							ff(t, t.return, e);
						}
					}
					break;
				case 3:
					if (a & 1024) {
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
					n && r !== null && (n = ci(r.memoizedProps, r.stateNode), a = t.memoizedProps, a = ui(a.default, a.update), a !== "none" && zl(r, n, a, r.memoizedState = [], !0));
					break;
				default: if (a & 1024) throw Error(i(163));
			}
			if (r = t.sibling, r !== null) {
				r.return = t.return, ru = r;
				break;
			}
			ru = t.return;
		}
	}
	function uu(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				Au(e, n), r & 4 && hl(5, n);
				break;
			case 1:
				if (Au(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						ff(n, n.return, e);
					}
					else {
						var i = hc(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							ff(n, n.return, e);
						}
					}
				}
				r & 64 && _l(n), r & 512 && yl(n, n.return);
				break;
			case 3:
				if (Au(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						go(e, t);
					} catch (e) {
						ff(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && Ml(n);
			case 26:
			case 5:
				Au(e, n), t === null && r & 4 && El(n), r & 512 && yl(n, n.return);
				break;
			case 12:
				Au(e, n);
				break;
			case 31:
				Au(e, n), r & 4 && yu(e, n);
				break;
			case 13:
				Au(e, n), r & 4 && bu(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = gf.bind(null, n), cm(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || Ql, !r) {
					var a = t !== null && t.memoizedState !== null || $l;
					t = Ql, i = $l, Ql = r, ($l = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), Mu(e, n, r)) : Au(e, n), Ql = t, $l = i;
				}
				break;
			case 30:
				Au(e, n), r & 512 && yl(n, n.return);
				break;
			case 7: r & 512 && yl(n, n.return);
			default: Au(e, n);
		}
	}
	function du(e, t) {
		for (e = e.child; e !== null;) fu(e, t), e = e.sibling;
	}
	function fu(e, t) {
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
					ff(e, e.return, t);
				}
				pu(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, J = !0;
				} catch (t) {
					ff(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? wp(s, !0) : wp(e.stateNode, !1);
				} catch (t) {
					ff(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && du(e, t);
				break;
			default: du(e, t);
		}
	}
	function pu(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			e: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						fu(n, r);
						break e;
					case 22:
						n.memoizedState === null && pu(n, r);
						break e;
					default: pu(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function mu(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, mu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && St(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var hu = null, gu = !1;
	function _u(e, t, n) {
		for (n = n.child; n !== null;) vu(e, t, n), n = n.sibling;
	}
	function vu(e, t, n) {
		if (Ue && typeof Ue.onCommitFiberUnmount == "function") try {
			Ue.onCommitFiberUnmount(He, n);
		} catch {}
		switch (n.tag) {
			case 26:
				$l || bl(n, t), _u(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !$l && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				$l || bl(n, t), Cl(n);
				var r = hu, i = gu;
				Sp(n.type) && (hu = n.stateNode, gu = !1), _u(e, t, n), gm(n.stateNode, n.type, n.memoizedProps), hu = r, gu = i;
				break;
			case 5: $l || bl(n, t), Cl(n);
			case 6:
				if (n.tag === 6 && Cl(n), r = hu, i = gu, hu = null, _u(e, t, n), hu = r, gu = i, hu !== null) {
					if (gu) try {
						(hu.nodeType === 9 ? hu.body : hu.nodeName === "HTML" ? hu.ownerDocument.body : hu).removeChild(n.stateNode), J = !0;
					} catch (e) {
						ff(n, t, e);
					}
					else try {
						hu.removeChild(n.stateNode), J = !0;
					} catch (e) {
						ff(n, t, e);
					}
				}
				break;
			case 18:
				hu !== null && (gu ? (e = hu, Cp(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Hh(e)) : Cp(hu, n.stateNode));
				break;
			case 4:
				r = hu, i = gu, hu = n.stateNode.containerInfo, gu = !0, _u(e, t, n), hu = r, gu = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				gl(2, n, t), $l || gl(4, n, t), _u(e, t, n);
				break;
			case 1:
				$l || (bl(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && vl(n, t, r)), _u(e, t, n);
				break;
			case 21:
				_u(e, t, n);
				break;
			case 22:
				$l = (r = $l) || n.memoizedState !== null, _u(e, t, n), $l = r;
				break;
			case 30:
				bl(n, t), _u(e, t, n);
				break;
			case 7:
				$l || bl(n, t), _u(e, t, n);
				break;
			default: _u(e, t, n);
		}
	}
	function yu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Hh(e);
			} catch (e) {
				ff(t, t.return, e);
			}
		}
	}
	function bu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Hh(e);
		} catch (e) {
			ff(t, t.return, e);
		}
	}
	function xu(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new nu()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new nu()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function Su(e, t) {
		var n = xu(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = _f.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function Cu(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var a = 0; a < r.length; a++) {
			var o = r[a], s = e, c = t, l = c;
			e: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (Sp(l.type)) {
							hu = l.stateNode, gu = !1;
							break e;
						}
						break;
					case 5:
						hu = l.stateNode, gu = !1;
						break e;
					case 3:
					case 4:
						hu = l.stateNode.containerInfo, gu = !0;
						break e;
				}
				l = l.return;
			}
			if (hu === null) throw Error(i(160));
			vu(s, c, o), hu = null, gu = !1, s = o.alternate, s !== null && (s.return = null), o.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) Tu(t, e, n), t = t.sibling;
	}
	var wu = null;
	function Tu(e, t, n) {
		var r = e.alternate, a = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (a & 4 && (r = e.updateQueue, r = r === null ? null : r.events, r !== null)) for (var o = 0; o < r.length; o++) {
					var s = r[o];
					s.ref.impl = s.nextImpl;
				}
				Cu(t, e, n), Eu(e), a & 4 && (gl(3, e, e.return), hl(3, e), gl(5, e, e.return));
				break;
			case 1:
				Cu(t, e, n), Eu(e), a & 512 && ($l || r === null || bl(r, r.return)), a & 64 && Ql && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
				break;
			case 26:
				if (o = wu, Cu(t, e, n), Eu(e), a & 512 && ($l || r === null || bl(r, r.return)), a & 4) {
					if (a = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (Ql) e.stateNode = fp(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									e: {
										t = e.type, n = e.memoizedProps, a = o.ownerDocument || o;
										t: switch (t) {
											case "title":
												r = a.getElementsByTagName("title")[0], (!r || r[bt] || r[pt] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = a.createElement(t), a.head.insertBefore(r, a.querySelector("head > title"))), np(r, t, n), r[pt] = e, Dt(r), t = r;
												break e;
											case "link":
												if (o = Gm("link", "href", a).get(t + (n.href || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), np(r, t, n), a.head.appendChild(r);
												break;
											case "meta":
												if (o = Gm("meta", "content", a).get(t + (n.content || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), np(r, t, n), a.head.appendChild(r);
												break;
											default: throw Error(i(468, t));
										}
										r[pt] = e, Dt(r), t = r;
									}
									e.stateNode = t;
								}
							} else Ql || Km(o, e.type, e.stateNode);
						} else e.stateNode = Bm(o, n, e.memoizedProps);
					} else a === n ? n === null && e.stateNode !== null && Dl(e, e.memoizedProps, r.memoizedProps) : (a === null ? (t = r.stateNode, t === null || $l || t.parentNode.removeChild(t)) : a.count--, n === null ? Ql || Km(o, e.type, e.stateNode) : Bm(o, n, e.memoizedProps));
				}
				break;
			case 27:
				Cu(t, e, n), Eu(e), a & 512 && ($l || r === null || bl(r, r.return)), r !== null && a & 4 && Dl(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (o = eu, eu = !1, Cu(t, e, n), eu = o, Eu(e), a & 512 && ($l || r === null || bl(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						en(t, ""), J = !0;
					} catch (t) {
						ff(e, e.return, t);
					}
				}
				a & 4 && e.stateNode != null && (t = e.memoizedProps, Dl(e, t, r === null ? t : r.memoizedProps)), a & 1024 && (tu = !0);
				break;
			case 6:
				if (Cu(t, e, n), Eu(e), a & 4) {
					if (e.stateNode === null) throw Error(i(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, J = !0;
					} catch (t) {
						ff(e, e.return, t);
					}
				}
				break;
			case 3:
				if (J = !1, Wm = null, o = wu, wu = bm(t.containerInfo), Cu(t, e, n), wu = o, Eu(e), a & 4 && r !== null && r.memoizedState.isDehydrated) try {
					Hh(t.containerInfo);
				} catch (t) {
					ff(e, e.return, t);
				}
				tu && (tu = !1, Du(e)), J = !1;
				break;
			case 4:
				a = eu, eu = Ql, r = Lt(), o = wu, wu = bm(e.stateNode.containerInfo), Cu(t, e, n), Eu(e), wu = o, J && au && (ou = !0), J = r, eu = a;
				break;
			case 12:
				Cu(t, e, n), Eu(e);
				break;
			case 31:
				Cu(t, e, n), Eu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Su(e, t)));
				break;
			case 13:
				Cu(t, e, n), Eu(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (fd = Ne()), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Su(e, t)));
				break;
			case 22:
				o = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = Ql, l = $l, u = eu;
				Ql = c || o, eu = u || o, $l = l || s, Cu(t, e, n), $l = l, eu = u, Ql = c, Eu(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || r === null || s || Ql || $l || (t = s || $l, n = Ql, r = $l, Ql = o || Ql, $l = t, ju(e, 2), Ql = n, $l = r), !o && eu || du(e, o)), a & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, Su(e, n))));
				break;
			case 19:
				Cu(t, e, n), Eu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Su(e, t)));
				break;
			case 30:
				a & 512 && ($l || r === null || bl(r, r.return)), a = Lt(), o = au, s = (n & 335544064) === n, c = e.memoizedProps, au = s && ui(c.default, c.update) !== "none", Cu(t, e, n), Eu(e), s && r !== null && J && (e.flags |= 4), au = o, J = a;
				break;
			case 21: break;
			case 7: a & 512 && ($l || r === null || bl(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: Cu(t, e, n), Eu(e);
		}
	}
	function Eu(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (Ol(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var a = e.return; a !== null;) {
					if (Tl(a)) {
						var o = a.stateNode;
						r === null ? r = [o] : r.push(o);
					}
					if (wl(a)) break;
					a = a.return;
				}
				var s = r;
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						jl(e, kl(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (en(l, ""), n.flags &= -33), jl(e, kl(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						Al(e, kl(e), u, s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				ff(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function Du(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			Du(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, gh = !0, t.reset(), gh = !1), e = e.sibling;
		}
	}
	function Ou(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) ku(t, e), t = t.sibling;
		else Zl(t, !1);
	}
	function ku(e, t) {
		var n = e.alternate;
		if (n === null) Ul(e, !1);
		else switch (e.tag) {
			case 3:
				if (su = iu = !1, Ll(), Ou(t, e), !iu && !ou) {
					if (e = Il, e !== null) for (var r = 0; r < e.length; r += 3) {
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
					})), su = !0;
				}
				Il = null;
				break;
			case 5:
				Ou(t, e);
				break;
			case 4:
				r = iu, iu = !1, Ou(t, e), iu && (ou = !0), iu = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? Ou(t, e) : Ul(e, !1));
				break;
			case 30:
				r = iu, i = Ll(), iu = !1, Ou(t, e), iu && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = ci(a, o), o = ci(n.memoizedProps, o);
				var s = ui(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, Rl = 0, t = Xl(e, n, t, o, s, a, !0), Rl !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (jd(e, e.memoizedProps.onUpdate), Il = i) : i !== null && (i.push.apply(i, Il), Il = i), iu = e.flags & 32 ? !0 : r;
				break;
			default: Ou(t, e);
		}
	}
	function Au(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) uu(e, t.alternate, t), t = t.sibling;
	}
	function ju(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					gl(4, n, n.return), ju(n, r);
					break;
				case 1:
					bl(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && vl(n, n.return, i), ju(n, r);
					break;
				case 27: r & 2 && gm(n.stateNode, n.type, n.memoizedProps);
				case 5:
					bl(n, n.return), n.tag !== 5 && n.tag !== 27 || Cl(n), ju(n, r);
					break;
				case 6:
					Cl(n);
					break;
				case 26:
					bl(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || $l || i.parentNode.removeChild(i), ju(n, r);
					break;
				case 22:
					n.memoizedState === null && ju(n, r);
					break;
				case 30:
					bl(n, n.return), ju(n, r);
					break;
				case 7: bl(n, n.return);
				default: ju(n, r);
			}
			e = e.sibling;
		}
	}
	function Mu(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Mu(i, a, n), hl(4, a);
					break;
				case 1:
					if (Mu(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						ff(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) ho(l[i], c);
						} catch (e) {
							ff(r, r.return, e);
						}
					}
					s && o & 64 && _l(a), yl(a, a.return);
					break;
				case 27: n & 2 && Ml(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || Sl(a), Mu(i, a, n), s && r === null && o & 4 && El(a), yl(a, a.return);
					break;
				case 6:
					Sl(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || Ql || Km(bm(c.ownerDocument), a.type, c), Mu(i, a, n), s && r === null && o & 4 && El(a), yl(a, a.return);
					break;
				case 12:
					Mu(i, a, n);
					break;
				case 31:
					Mu(i, a, n), s && o & 4 && yu(i, a);
					break;
				case 13:
					Mu(i, a, n), s && o & 4 && bu(i, a);
					break;
				case 22:
					a.memoizedState === null && Mu(i, a, n), yl(a, a.return);
					break;
				case 30:
					Mu(i, a, n), yl(a, a.return);
					break;
				case 7: yl(a, a.return);
				default: Mu(i, a, n);
			}
			t = t.sibling;
		}
	}
	function Nu(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && wa(n));
	}
	function Pu(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && wa(e));
	}
	function Fu(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) Iu(e, t, n, r), t = t.sibling;
		else i && Yl(t);
	}
	function Iu(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && Jl(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Fu(e, t, n, r), a & 2048 && hl(9, t);
				break;
			case 1:
				Fu(e, t, n, r);
				break;
			case 3:
				Fu(e, t, n, r), i && su && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== a && (t.refCount++, a != null && wa(a)));
				break;
			case 12:
				if (a & 2048) {
					Fu(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						ff(t, t.return, e);
					}
				} else Fu(e, t, n, r);
				break;
			case 31:
			case 13:
				Fu(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && Jl(t), o._visibility & 2 ? Fu(e, t, n, r) : (o._visibility |= 2, Lu(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))) : (i && s !== null && s.memoizedState === null && Jl(s), o._visibility & 2 ? Fu(e, t, n, r) : Ru(e, t)), a & 2048 && Nu(s, t);
				break;
			case 24:
				Fu(e, t, n, r), a & 2048 && Pu(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate, a !== null && (Vl(a.child, !0), Vl(t.child, !0))), Fu(e, t, n, r);
				break;
			default: Fu(e, t, n, r);
		}
	}
	function Lu(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Lu(a, o, s, c, i), hl(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Lu(a, o, s, c, i)) : u._visibility & 2 ? Lu(a, o, s, c, i) : Ru(a, o), i && l & 2048 && Nu(o.alternate, o);
					break;
				case 24:
					Lu(a, o, s, c, i), i && l & 2048 && Pu(o.alternate, o);
					break;
				default: Lu(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function Ru(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					Ru(n, r), i & 2048 && Nu(r.alternate, r);
					break;
				case 24:
					Ru(n, r), i & 2048 && Pu(r.alternate, r);
					break;
				default: Ru(n, r);
			}
			t = t.sibling;
		}
	}
	var zu = 8192;
	function Bu(e, t, n) {
		if (e.subtreeFlags & zu) for (e = e.child; e !== null;) Vu(e, t, n), e = e.sibling;
	}
	function Vu(e, t, n) {
		switch (e.tag) {
			case 26:
				Bu(e, t, n), e.flags & zu && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && Zm(n, e)) : Qm(n, wu, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				Bu(e, t, n), e.flags & zu && (e = e.stateNode, (t & 335544128) === t && Zm(n, e));
				break;
			case 3:
			case 4:
				var r = wu;
				wu = bm(e.stateNode.containerInfo), Bu(e, t, n), wu = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = zu, zu = 16777216, Bu(e, t, n), zu = r) : Bu(e, t, n));
				break;
			case 30:
				if ((e.flags & zu) !== 0 && (r = e.memoizedProps.name, r != null && r !== "auto")) {
					var i = e.stateNode;
					i.paired = null, Pl === null && (Pl = /* @__PURE__ */ new Map()), Pl.set(r, i);
				}
				Bu(e, t, n);
				break;
			default: Bu(e, t, n);
		}
	}
	function Hu(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Uu(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				ru = r, Ku(r, e);
			}
			Hu(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Wu(e), e = e.sibling;
	}
	function Wu(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Uu(e), e.flags & 2048 && gl(9, e, e.return);
				break;
			case 3:
			case 12:
				Uu(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Gu(e)) : Uu(e);
				break;
			default: Uu(e);
		}
	}
	function Gu(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				ru = r, Ku(r, e);
			}
			Hu(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					gl(8, t, t.return), Gu(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Gu(t));
					break;
				default: Gu(t);
			}
			e = e.sibling;
		}
	}
	function Ku(e, t) {
		for (; ru !== null;) {
			var n = ru;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					gl(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: wa(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, ru = r;
			else for (n = e; ru !== null;) {
				r = ru;
				var i = r.sibling, a = r.return;
				if (mu(r), r === n) {
					ru = null;
					break;
				}
				if (i !== null) {
					i.return = a, ru = i;
					break;
				}
				ru = a;
			}
		}
	}
	var qu = {
		getCacheForType: function(e) {
			var t = ga(Sa), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return ga(Sa).controller.signal;
		}
	}, Ju = typeof WeakMap == "function" ? WeakMap : Map, Yu = 0, Xu = null, Z = null, Q = 0, Zu = 0, Qu = null, $u = !1, ed = !1, td = !1, nd = 0, rd = 0, id = 0, ad = 0, od = 0, sd = 0, cd = 0, ld = null, ud = null, dd = !1, fd = 0, pd = 0, md = 1e400, hd = null, gd = null, _d = 0, vd = null, yd = null, bd = 0, xd = 0, Sd = null, Cd = null, wd = null, Td = null, Ed = null, Dd = 0, Od = null;
	function kd() {
		return Yu & 2 && Q !== 0 ? Q & -Q : V.T === null ? ut() : Nf();
	}
	function Ad() {
		if (sd === 0) {
			if (!(Q & 536870912) || Y) {
				var e = Ye;
				Ye <<= 1, !(Ye & 3932160) && (Ye = 262144), sd = e;
			} else sd = 536870912;
		}
		return e = So.current, e !== null && (e.flags |= 32), sd;
	}
	function jd(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = Pp(ci(e.memoizedProps, n))), Td === null && (Td = []), Td.push(t.bind(null, r));
		}
	}
	function Md(e, t, n) {
		(e === Xu && (Zu === 2 || Zu === 9) || e.cancelPendingCommit !== null) && (zd(e, 0), Id(e, Q, sd, !1)), rt(e, n), Yu & 2 && e === Xu || (e === Xu && (!(Yu & 2) && (ad |= n), rd === 4 && Id(e, Q, sd, !1)), Tf(e));
	}
	function Nd(e, t, n) {
		if (Yu & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || $e(e, t), a = r ? qd(e, t) : Gd(e, t, !0), o = r;
		do {
			if (a === 0) {
				ed && !r && Id(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !Fd(n)) a = Gd(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						e: {
							var c = e;
							a = ld;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (zd(c, s).flags |= 256), s = Gd(c, s, !1), s !== 2 && s !== 6) {
								if (td && !l) {
									c.errorRecoveryDisabledLanes |= o, ad |= o, a = 4;
									break e;
								}
								o = ud, ud = a, o !== null && (ud === null ? ud = o : ud.push.apply(ud, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					zd(e, 0), Id(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, o = a, o) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							Id(r, t, sd, !$u);
							break e;
						case 2:
							ud = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = fd + 300 - Ne(), 10 < a)) {
						if (Id(r, t, sd, !$u), Qe(r, 0, !0) !== 0) break e;
						bd = t, r.timeoutHandle = gp(Pd.bind(null, r, n, ud, hd, dd, t, sd, ad, cd, $u, o, "Throttled", -0, 0), a);
						break e;
					}
					Pd(r, n, ud, hd, dd, t, sd, ad, cd, $u, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		Tf(e);
	}
	function Pd(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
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
			unsuspend: ln
		}, Pl = null, Vu(t, a, d), h && (m = d, h = e.containerInfo, h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition, h != null && (m.count++, m.waitingForViewTransition = !0, m = nh.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? fd - Ne() : (a & 4194048) === a ? pd - Ne() : 0, m = eh(d, m), m !== null) ? (bd = a, e.cancelPendingCommit = m(ef.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), Id(e, a, o, !l)) : ef(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function Fd(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!Mr(a(), i)) return !1;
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
	function Id(e, t, n, r) {
		t = et(e, t), t &= ~od, t &= ~ad, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - K(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && at(e, n, t);
	}
	function Ld() {
		return Yu & 6 ? !0 : (Ef(0, !1), !1);
	}
	function Rd() {
		if (Z !== null) {
			if (Zu === 0) var e = Z.return;
			else e = Z, ca = sa = null, Zo(e), Xa = null, Za = 0, e = Z;
			for (; e !== null;) ml(e.alternate, e), e = e.return;
			Z = null;
		}
	}
	function zd(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, _p(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), bd = 0, Rd(), Xu = e, Z = n = Ti(e.current, null), Q = t, Zu = 0, Qu = null, $u = !1, ed = $e(e, t), td = !1, cd = sd = od = ad = id = rd = 0, ud = ld = null, dd = !1, nd = et(e, t), hi(), n;
	}
	function Bd(e, t) {
		X = null, V.H = sc, t === Ba || t === Ha ? (t = Ja(), Zu = 3) : t === Va ? (t = Ja(), Zu = 4) : Zu = t === Tc ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, Qu = t, Z === null && (rd = 1, yc(e, Ni(t, e.current)));
	}
	function Vd() {
		var e = So.current;
		return e === null ? !0 : (Q & 4194048) === Q ? Co === null : (Q & 62914560) === Q || Q & 536870912 ? e === Co : !1;
	}
	function Hd() {
		var e = V.H;
		return V.H = sc, e === null ? sc : e;
	}
	function Ud() {
		var e = V.A;
		return V.A = qu, e;
	}
	function Wd() {
		rd = 4, $u || (Q & 4194048) !== Q && So.current !== null || (ed = !0), !(id & 0x7ffffff) && !(ad & 0x7ffffff) || Xu === null || Id(Xu, Q, sd, !1);
	}
	function Gd(e, t, n) {
		var r = Yu;
		Yu |= 2;
		var i = Hd(), a = Ud();
		(Xu !== e || Q !== t) && (hd = null, zd(e, t)), t = !1;
		var o = rd;
		e: do
			try {
				if (Zu !== 0 && Z !== null) {
					var s = Z, c = Qu;
					switch (Zu) {
						case 8:
							Rd(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							So.current === null && (t = !0);
							var l = Zu;
							if (Zu = 0, Qu = null, Zd(e, s, c, l), n && ed) {
								o = 0;
								break e;
							}
							break;
						default: l = Zu, Zu = 0, Qu = null, Zd(e, s, c, l);
					}
				}
				Kd(), o = rd;
				break;
			} catch (t) {
				Bd(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, ca = sa = null, Yu = r, V.H = i, V.A = a, Z === null && (Xu = null, Q = 0, hi()), o;
	}
	function Kd() {
		for (; Z !== null;) Yd(Z);
	}
	function qd(e, t) {
		var n = Yu;
		Yu |= 2;
		var r = Hd(), a = Ud();
		Xu !== e || Q !== t ? (hd = null, md = Ne() + 500, zd(e, t)) : ed = $e(e, t);
		e: do
			try {
				if (Zu !== 0 && Z !== null) {
					t = Z;
					var o = Qu;
					t: switch (Zu) {
						case 1:
							Zu = 0, Qu = null, Zd(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (Wa(o)) {
								Zu = 0, Qu = null, Xd(t);
								break;
							}
							t = function() {
								Zu !== 2 && Zu !== 9 || Xu !== e || (Zu = 7), Tf(e);
							}, o.then(t, t);
							break e;
						case 3:
							Zu = 7;
							break e;
						case 4:
							Zu = 5;
							break e;
						case 7:
							Wa(o) ? (Zu = 0, Qu = null, Xd(t)) : (Zu = 0, Qu = null, Zd(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (Z.tag) {
								case 26: s = Z.memoizedState;
								case 5:
								case 27:
									var c = Z;
									if (s ? Ym(s) : c.stateNode.complete) {
										Zu = 0, Qu = null;
										var l = c.sibling;
										if (l !== null) Z = l;
										else {
											var u = c.return;
											u === null ? Z = null : (Z = u, Qd(u));
										}
										break t;
									}
							}
							Zu = 0, Qu = null, Zd(e, t, o, 5);
							break;
						case 6:
							Zu = 0, Qu = null, Zd(e, t, o, 6);
							break;
						case 8:
							Rd(), rd = 6;
							break e;
						default: throw Error(i(462));
					}
				}
				Jd();
				break;
			} catch (t) {
				Bd(e, t);
			}
		while (1);
		return ca = sa = null, V.H = r, V.A = a, Yu = n, Z === null ? (Xu = null, Q = 0, hi(), rd) : 0;
	}
	function Jd() {
		for (; Z !== null && !je();) Yd(Z);
	}
	function Yd(e) {
		var t = al(e.alternate, e, nd);
		e.memoizedProps = e.pendingProps, t === null ? Qd(e) : Z = t;
	}
	function Xd(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = zc(n, t, t.pendingProps, t.type, void 0, Q);
				break;
			case 11:
				t = zc(n, t, t.pendingProps, t.type.render, t.ref, Q);
				break;
			case 5:
				Zo(t);
				var r = t;
				r === Ji && (Y ? (ta(r), r.tag === 5 && r.stateNode != null && (Yi = r.stateNode)) : (ta(r), Y = !0));
			default: ml(n, t), t = Z = Ei(t, nd), t = al(n, t, nd);
		}
		e.memoizedProps = e.pendingProps, t === null ? Qd(e) : Z = t;
	}
	function Zd(e, t, n, r) {
		ca = sa = null, Zo(t), Xa = null, Za = 0;
		var i = t.return;
		try {
			if (wc(e, i, t, n, Q)) {
				rd = 1, yc(e, Ni(n, e.current)), Z = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw Z = i, t;
			rd = 1, yc(e, Ni(n, e.current)), Z = null;
			return;
		}
		t.flags & 32768 ? (Y || r === 1 ? e = !0 : ed || Q & 536870912 ? e = !1 : ($u = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = So.current, r !== null && r.tag === 13 && (r.flags |= 16384))), $d(t, e)) : Qd(t);
	}
	function Qd(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				$d(t, $u);
				return;
			}
			e = t.return;
			var n = fl(t.alternate, t, nd);
			if (n !== null) {
				Z = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				Z = t;
				return;
			}
			Z = t = e;
		} while (t !== null);
		rd === 0 && (rd = 5);
	}
	function $d(e, t) {
		do {
			var n = pl(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, Z = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				Z = e;
				return;
			}
			Z = e = n;
		} while (e !== null);
		rd = 6, Z = null;
	}
	function ef(e, t, n, r, a, o, s, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			lf();
		while (_d !== 0);
		if (Yu & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			e === Xu && (Z = Xu = null, Q = 0), yd = t, vd = e, bd = n, Sd = a, Cd = r, tf(e, t, n, s, c, l, f);
		}
	}
	function tf(e, t, n, r, i, a, o) {
		var s = t.lanes | t.childLanes;
		if (xd = s, s |= mi, it(e, n, s, r, i, a), Td = null, (n & 335544064) === n ? (Ed = Da(e), r = 10262) : (Ed = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, vf(Le, function() {
			return uf(), null;
		})) : (e.callbackNode = null, e.callbackPriority = 0), Nl = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
			r = V.T, V.T = null, i = H.p, H.p = 2, a = Yu, Yu |= 4;
			try {
				cu(e, t, n);
			} finally {
				Yu = a, H.p = i, V.T = r;
			}
		}
		_d = 1, Nl ? wd = Mp(o, e.containerInfo, Ed, af, of, rf, sf, uf, nf, null, null) : (af(), of(), sf());
	}
	function nf(e) {
		_d !== 0 && (0, vd.onRecoverableError)(e, { componentStack: null });
	}
	function rf() {
		_d === 3 && (_d = 0, ku(yd, vd), _d = 4);
	}
	function af() {
		if (_d === 1) {
			_d = 0;
			var e = vd, t = yd, n = bd, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = V.T, V.T = null;
				var i = H.p;
				H.p = 2;
				var a = Yu;
				Yu |= 4;
				try {
					au = ou = !1, Tu(t, e, n), n = cp;
					var o = Rr(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && Lr(s.ownerDocument.documentElement, s)) {
						if (c !== null && zr(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = Ir(s, h), v = Ir(s, g);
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
					Yu = a, H.p = i, V.T = r;
				}
			}
			e.current = t, _d = 2;
		}
	}
	function of() {
		if (_d === 2) {
			_d = 0;
			var e = vd, t = yd, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = V.T, V.T = null;
				var r = H.p;
				H.p = 2;
				var i = Yu;
				Yu |= 4;
				try {
					uu(e, t.alternate, t);
				} finally {
					Yu = i, H.p = r, V.T = n;
				}
			}
			_d = 3;
		}
	}
	function sf() {
		if (_d === 4 || _d === 3) {
			_d = 0;
			var e = wd;
			wd = null, Me();
			var t = vd, n = yd, r = bd, i = Cd, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? _d = 5 : (_d = 0, yd = vd = null, cf(t, t.pendingLanes)), a = t.pendingLanes, a === 0 && (gd = null), lt(r), n = n.stateNode, Ue && typeof Ue.onCommitFiberRoot == "function") try {
				Ue.onCommitFiberRoot(He, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = V.T, a = H.p, H.p = 2, V.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					V.T = n, H.p = a;
				}
			}
			if (i = Td, o = Ed, Ed = null, i !== null && (Td = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) n = (0, i[c])(o), n !== void 0 && e.finished.finally(n);
			bd & 3 && lf(), Tf(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === Od ? Dd++ : (Dd = 0, Od = t) : (Dd = 0, Od = null), Ef(0, !1);
		}
	}
	function cf(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, wa(t)));
	}
	function lf() {
		return wd !== null && (wd.skipTransition(), wd = null), af(), of(), sf(), uf();
	}
	function uf() {
		if (_d !== 5) return !1;
		var e = vd, t = xd;
		xd = 0;
		var n = lt(bd), r = V.T, a = H.p;
		try {
			H.p = 32 > n ? 32 : n, V.T = null, n = Sd, Sd = null;
			var o = vd, s = bd;
			if (_d = 0, yd = vd = null, bd = 0, Yu & 6) throw Error(i(331));
			var c = Yu;
			if (Yu |= 4, Wu(o.current), Iu(o, o.current, s, n), Yu = c, Ef(0, !1), Ue && typeof Ue.onPostCommitFiberRoot == "function") try {
				Ue.onPostCommitFiberRoot(He, o);
			} catch {}
			return !0;
		} finally {
			H.p = a, V.T = r, cf(e, t);
		}
	}
	function df(e, t, n) {
		t = Ni(n, t), t = xc(e.stateNode, t, 2), e = co(e, t, 2), e !== null && (rt(e, 2), Tf(e));
	}
	function ff(e, t, n) {
		if (e.tag === 3) df(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				df(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (gd === null || !gd.has(r))) {
					e = Ni(n, e), n = Sc(2), r = co(t, n, 2), r !== null && (Cc(n, r, t, e), rt(r, 2), Tf(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function pf(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new Ju();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (td = !0, i.add(n), e = mf.bind(null, e, t, n), t.then(e, e));
	}
	function mf(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Xu === e && (Q & n) === n && (rd === 4 || rd === 3 && (Q & 62914560) === Q && 300 > Ne() - fd ? Yu & 2 ? od |= n : zd(e, 0) : od |= n, cd === Q && (cd = 0)), Tf(e);
	}
	function hf(e, t) {
		t === 0 && (t = q()), e = vi(e, t), e !== null && (rt(e, t), Tf(e));
	}
	function gf(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), hf(e, n);
	}
	function _f(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), hf(e, n);
	}
	function vf(e, t) {
		return ke(e, t);
	}
	var yf = null, bf = null, xf = !1, Sf = !1, Cf = !1, wf = 0;
	function Tf(e) {
		e !== bf && e.next === null && (bf === null ? yf = bf = e : bf = bf.next = e), Sf = !0, xf || (xf = !0, Mf());
	}
	function Ef(e, t) {
		if (!Cf && Sf) {
			Cf = !0;
			do
				for (var n = !1, r = yf; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - K(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, jf(r, a));
						} else a = Q, a = Qe(r, r === Xu ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || $e(r, a) || (n = !0, jf(r, a));
					}
					r = r.next;
				}
			while (n);
			Cf = !1;
		}
	}
	function Df() {
		Of();
	}
	function Of() {
		Sf = xf = !1;
		var e = 0;
		wf !== 0 && hp() && (e = wf);
		for (var t = Ne(), n = null, r = yf; r !== null;) {
			var i = r.next, a = kf(r, t);
			a === 0 ? (r.next = null, n === null ? yf = i : n.next = i, i === null && (bf = n)) : (n = r, (e !== 0 || a & 3) && (Sf = !0)), r = i;
		}
		_d !== 0 && _d !== 5 || Ef(e, !1), wf !== 0 && (wf = 0);
	}
	function kf(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - K(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = tt(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = Xu, n = Q, n = Qe(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (Zu === 2 || Zu === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && Ae(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || $e(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && Ae(r), lt(n)) {
				case 2:
				case 8:
					n = Ie;
					break;
				case 32:
					n = Le;
					break;
				case 268435456:
					n = ze;
					break;
				default: n = Le;
			}
			return r = Af.bind(null, e), n = ke(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && Ae(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function Af(e, t) {
		if (_d !== 0 && _d !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (lf() && e.callbackNode !== n) return null;
		var r = Q;
		return r = Qe(e, e === Xu ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (Nd(e, r, t), kf(e, Ne()), e.callbackNode != null && e.callbackNode === n ? Af.bind(null, e) : null);
	}
	function jf(e, t) {
		if (lf()) return null;
		Nd(e, t, !0);
	}
	function Mf() {
		bp(function() {
			Yu & 6 ? ke(Fe, Df) : Of();
		});
	}
	function Nf() {
		if (wf === 0) {
			var e = Aa;
			e === 0 && (e = Je, Je <<= 1, !(Je & 261888) && (Je = 256)), wf = e;
		}
		return wf;
	}
	function Pf(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : cn(e);
	}
	function Ff(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = Pf((i[mt] || null).action), o = r.submitter;
			o && (t = (t = o[mt] || null) ? Pf(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new An("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (wf !== 0) {
								var e = new FormData(i, o);
								qs(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), qs(n, {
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
	for (var If = 0; If < ai.length; If++) {
		var Lf = ai[If];
		oi(Lf.toLowerCase(), "on" + (Lf[0].toUpperCase() + Lf.slice(1)));
	}
	oi(Zr, "onAnimationEnd"), oi(Qr, "onAnimationIteration"), oi($r, "onAnimationStart"), oi("dblclick", "onDoubleClick"), oi("focusin", "onFocus"), oi("focusout", "onBlur"), oi(ei, "onTransitionRun"), oi(ti, "onTransitionStart"), oi(ni, "onTransitionCancel"), oi(ri, "onTransitionEnd"), Mt("onMouseEnter", ["mouseout", "mouseover"]), Mt("onMouseLeave", ["mouseout", "mouseover"]), Mt("onPointerEnter", ["pointerout", "pointerover"]), Mt("onPointerLeave", ["pointerout", "pointerover"]), jt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), jt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), jt("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), jt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), jt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), jt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var Rf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), zf = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Rf));
	function Bf(e, t) {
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
						di(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						di(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function $(e, t) {
		var n = t[gt];
		n === void 0 && (n = t[gt] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (Wf(t, e, 2, !1), n.add(r));
	}
	function Vf(e, t, n) {
		var r = 0;
		t && (r |= 4), Wf(n, e, r, t);
	}
	var Hf = "_reactListening" + Math.random().toString(36).slice(2);
	function Uf(e) {
		if (!e[Hf]) {
			e[Hf] = !0, kt.forEach(function(t) {
				t !== "selectionchange" && (zf.has(t) || Vf(t, !1, e), Vf(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[Hf] || (t[Hf] = !0, Vf("selectionchange", !1, t));
		}
	}
	function Wf(e, t, n, r) {
		switch (Ch(t)) {
			case 2:
				var i = _h;
				break;
			case 8:
				i = vh;
				break;
			default: i = yh;
		}
		n = i.bind(null, t, n, e), i = void 0, !yn || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function Gf(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if (s = Ct(c), s === null) return;
					if (l = s.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = s;
						continue e;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		gn(function() {
			var r = a, i = dn(n), s = [];
			e: {
				var c = ii.get(e);
				if (c !== void 0) {
					var l = An, u = e;
					switch (e) {
						case "keypress": if (Tn(n) === 0) break e;
						case "keydown":
						case "keyup":
							l = Jn;
							break;
						case "focusin":
							u = "focus", l = zn;
							break;
						case "focusout":
							u = "blur", l = zn;
							break;
						case "beforeblur":
						case "afterblur":
							l = zn;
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
							l = Ln;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = Rn;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = Zn;
							break;
						case Zr:
						case Qr:
						case $r:
							l = Bn;
							break;
						case ri:
							l = Qn;
							break;
						case "scroll":
						case "scrollend":
							l = Mn;
							break;
						case "wheel":
							l = $n;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = Vn;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = Yn;
							break;
						case "submit":
							l = Xn;
							break;
						case "toggle":
						case "beforetoggle": l = er;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = _n(m, p), g != null && d.push(Kf(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				e: {
					if (l = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", l && n !== un && (u = n.relatedTarget || n.fromElement) && (Ct(u) || u[ht])) break e;
					(c || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, l = l ? Ct(l) : null, l !== null && (f = o(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (c = null, l = r), c !== l && (d = Ln, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = Yn, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? u : Tt(c), h = l == null ? u : Tt(l), u = new d(g, m + "leave", c, n, i), u.target = f, u.relatedTarget = h, g = null, Ct(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = c && l ? C(c, l, Jf) : null, c !== null && Yf(s, u, c, d, !1), l !== null && f !== null && Yf(s, f, l, d, !0)));
				}
				e: {
					if (c = r ? Tt(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var _ = br;
					else if (mr(c)) {
						if (xr) _ = Ar;
						else {
							_ = Or;
							var v = Dr;
						}
					} else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && an(r.elementType) && (_ = br) : _ = kr;
					if (_ &&= _(e, r)) {
						hr(s, _, n, i);
						break e;
					}
					v && v(e, c, r);
				}
				switch (v = r ? Tt(r) : window, e) {
					case "focusin":
						(mr(v) || v.contentEditable === "true") && (Vr = v, Hr = r, Ur = null);
						break;
					case "focusout":
						Ur = Hr = Vr = null;
						break;
					case "mousedown":
						Wr = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						Wr = !1, Gr(s, n, i);
						break;
					case "selectionchange": if (Br) break;
					case "keydown":
					case "keyup": Gr(s, n, i);
				}
				var y;
				if (nr) e: {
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
				else ur ? cr(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (ar && n.locale !== "ko" && (ur || b !== "onCompositionStart" ? b === "onCompositionEnd" && ur && (y = wn()) : (xn = i, Sn = "value" in xn ? xn.value : xn.textContent, ur = !0)), v = qf(r, b), 0 < v.length && (b = new Hn(b, e, null, n, i), s.push({
					event: b,
					listeners: v
				}), y ? b.data = y : (y = lr(n), y !== null && (b.data = y)))), (y = ir ? dr(e, n) : fr(e, n)) && (b = qf(r, "onBeforeInput"), 0 < b.length && (v = new Hn("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: v,
					listeners: b
				}), v.data = y)), Ff(s, e, r, n, i);
			}
			Bf(s, t);
		});
	}
	function Kf(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function qf(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = _n(e, n), i != null && r.unshift(Kf(e, i, a)), i = _n(e, t), i != null && r.push(Kf(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function Jf(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function Yf(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = _n(n, a), l != null && o.unshift(Kf(n, l, c))) : i || (l = _n(n, a), l != null && o.push(Kf(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var Xf = /\r\n?/g, Zf = /\u0000|\uFFFD/g;
	function Qf(e) {
		return (typeof e == "string" ? e : "" + e).replace(Xf, "\n").replace(Zf, "");
	}
	function $f(e, t) {
		return t = Qf(t), Qf(e) === t;
	}
	function ep(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || en(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && en(e, "" + r);
				else return;
				break;
			case "className":
				zt(e, "class", r);
				break;
			case "tabIndex":
				zt(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				zt(e, n, r);
				break;
			case "style":
				rn(e, r, o);
				return;
			case "data": if (t !== "object") {
				zt(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = cn(r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && ep(e, t, "name", a.name, a, null), ep(e, t, "formEncType", a.formEncType, a, null), ep(e, t, "formMethod", a.formMethod, a, null), ep(e, t, "formTarget", a.formTarget, a, null)) : (ep(e, t, "encType", a.encType, a, null), ep(e, t, "method", a.method, a, null), ep(e, t, "target", a.target, a, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = cn(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = ln);
				return;
			case "onScroll":
				r != null && $("scroll", e);
				return;
			case "onScrollEnd":
				r != null && $("scrollend", e);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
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
				n = cn(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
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
				$("beforetoggle", e), $("toggle", e), Rt(e, "popover", r);
				break;
			case "xlinkActuate":
				Bt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				Bt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				Bt(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				Bt(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				Bt(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				Bt(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				Bt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				Bt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				Bt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				Rt(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = on.get(n) || n, Rt(e, n, r);
			else return;
		}
		J = !0;
	}
	function tp(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				rn(e, r, o);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "children":
				if (typeof r == "string") en(e, r);
				else if (typeof r == "number" || typeof r == "bigint") en(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && $("scroll", e);
				return;
			case "onScrollEnd":
				r != null && $("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = ln);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref":
			case "innerText":
			case "textContent": return;
			default:
				if (!At.hasOwnProperty(n)) e: {
					if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), o = n.slice(2, a ? n.length - 7 : void 0), t = e[mt] || null, t = t == null ? null : t[n], typeof t == "function" && e.removeEventListener(o, t, a), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, r, a);
						break e;
					}
					J = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : Rt(e, n, r);
				}
				return;
		}
		J = !0;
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
				$("error", e), $("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: ep(e, t, o, s, n, null);
					}
				}
				a && ep(e, t, "srcSet", n.srcSet, n, null), r && ep(e, t, "src", n.src, n, null);
				return;
			case "input":
				$("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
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
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: ep(e, t, r, d, n, null);
					}
				}
				Yt(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in $("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a], c != null)) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: ep(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && Zt(e, !!r, n, !0) : Zt(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in $("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: ep(e, t, s, c, n, null);
				}
				$t(e, r, a, o);
				return;
			case "option":
				for (l in n) n.hasOwnProperty(l) && (r = n[l], r != null) && (l === "selected" ? e.selected = r && typeof r != "function" && typeof r != "symbol" : ep(e, t, l, r, n, null));
				return;
			case "dialog":
				$("beforetoggle", e), $("toggle", e), $("cancel", e), $("close", e);
				break;
			case "iframe":
			case "object":
				$("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < Rf.length; r++) $(Rf[r], e);
				break;
			case "image":
				$("error", e), $("load", e);
				break;
			case "details":
				$("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": $("error", e), $("load", e);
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
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: ep(e, t, u, r, n, null);
				}
				return;
			default: if (an(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && tp(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && ep(e, t, c, r, n, null));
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
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked":
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || ep(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							m !== f && (J = !0), o = m;
							break;
						case "name":
							m !== f && (J = !0), a = m;
							break;
						case "checked":
							m !== f && (J = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (J = !0), d = m;
							break;
						case "value":
							m !== f && (J = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (J = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && ep(e, t, p, m, r, f);
					}
				}
				Jt(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || ep(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						o !== l && (J = !0), p = o;
						break;
					case "defaultValue":
						o !== l && (J = !0), c = o;
						break;
					case "multiple": o !== l && (J = !0), s = o;
					default: o !== l && ep(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? Zt(e, !!n, n ? [] : "", !1) : Zt(e, !!n, t, !0)) : Zt(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value":
					case "children": break;
					default: ep(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						a !== o && (J = !0), p = a;
						break;
					case "defaultValue":
						a !== o && (J = !0), m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && ep(e, t, s, a, r, o);
				}
				Qt(e, p, m);
				return;
			case "option":
				for (var h in n) p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h) && (h === "selected" ? e.selected = !1 : ep(e, t, h, null, r, p));
				for (l in r) p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null) && (l === "selected" ? (p !== m && (J = !0), e.selected = p && typeof p != "function" && typeof p != "symbol") : ep(e, t, l, p, r, m));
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
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && ep(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: ep(e, t, u, p, r, m);
				}
				return;
			default: if (an(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && tp(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || tp(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && ep(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || ep(e, t, f, p, r, m);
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
		return n = lp(n).createElement(e), n[pt] = r, n[mt] = t, np(n, e, t), Dt(n), n;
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
						a[bt] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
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
				}), f(this._fragmentFiber.child, !1, Ip, e, s, r);
			}
			this._eventListeners = a;
		}
	};
	function Ip(e, t, n, r) {
		return _(e).addEventListener(t, n, r), !1;
	}
	Fp.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = Bp(r, e, t, n), t !== -1)) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = Rp(i.optionsOrUseCapture), f(this._fragmentFiber.child, !1, Lp, e, n, i), r.splice(t, 1), a !== null && a();
		}
	};
	function Lp(e, t, n, r) {
		return _(e).removeEventListener(t, n, r), !1;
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
		var t = p(this._fragmentFiber);
		if (t === null) return !0;
		t = _(t);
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
		f(this._fragmentFiber.child, !0, Vp, e, void 0, void 0);
	};
	function Vp(e, t) {
		return e.tag !== 6 && (e = _(e), pm(e, t));
	}
	Fp.prototype.focusLast = function(e) {
		var t = [];
		f(this._fragmentFiber.child, !0, Hp, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !Vp(t[n], e); n--);
	};
	function Hp(e, t) {
		return t.push(e), !1;
	}
	Fp.prototype.blur = function() {
		var e = p(this._fragmentFiber);
		e !== null && (e = _(e), e = lp(e).activeElement, e !== null && f(this._fragmentFiber.child, !1, Up, e, void 0, void 0));
	};
	function Up(e, t) {
		return e.tag !== 6 && (e = _(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
	}
	Fp.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), f(this._fragmentFiber.child, !1, Wp, e, void 0, void 0);
	};
	function Wp(e, t) {
		return e.tag === 6 || (e = _(e), t.observe(e)), !1;
	}
	Fp.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), f(this._fragmentFiber.child, !1, Gp, e, void 0, void 0);
			for (var n = t = 0; n < Kp.length; n++) {
				var r = Kp[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : Kp[t++] = r;
			}
			Kp.length = t;
		}
	};
	function Gp(e, t) {
		return e.tag === 6 || (e = _(e), t.unobserve(e)), !1;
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
		return f(this._fragmentFiber.child, !1, Yp, e, void 0, void 0), e;
	};
	function Yp(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = _(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	Fp.prototype.getRootNode = function(e) {
		var t = p(this._fragmentFiber);
		return t === null ? this : _(t).getRootNode(e);
	}, Fp.prototype.compareDocumentPosition = function(e) {
		var t = p(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		f(this._fragmentFiber.child, !1, Hp, n, void 0, void 0);
		var r = _(t);
		if (n.length === 0) {
			if (n = r, m(this._fragmentFiber)) {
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
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = h(t)[1], n === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = _(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = _(n[0]), i = _(n[n.length - 1]);
		var a = m(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Xp(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	};
	function Xp(e, t, n, r, i) {
		var a = Ct(i);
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
				for (a = t, t = p(t); a !== null;) {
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
		return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && (t = C(n, a, S), t === null ? t = !1 : (f(t, !0, b, a, n), a = v, v = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && (t = C(r, a, S), t === null ? t = !1 : (f(t, !0, x, a, r), a = v, y = v = null, t = a !== null)), t) : !1;
	}
	function Zp(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	Fp.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(i(566));
		var t = [];
		f(this._fragmentFiber.child, !1, Hp, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = h(this._fragmentFiber);
			if (r = n ? r[1] || r[0] || p(this._fragmentFiber) : r[0] || r[1], r === null) return;
			if (r.tag === 6) {
				e = _(r), Zp(e, n);
				return;
			}
			if (r = _(r), r.nodeType !== 9) {
				if (r.nodeType === 11) {
					n = "host" in r ? r.host : null, n !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var a = t[r];
			a.tag === 6 ? (a = _(a), Zp(a, n)) : _(a).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function Qp(e, t) {
		return e = _(e), $p(e, t), !1;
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
					nm(n), St(n);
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
			} else if (!e[bt]) switch (t) {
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
				if (e = t.documentElement, !e) throw Error(i(452));
				return e;
			case "head":
				if (e = t.head, !e) throw Error(i(453));
				return e;
			case "body":
				if (e = t.body, !e) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function gm(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && ep(e, t, r, null, rp, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === ln && (e.onclick = null), St(e);
	}
	function _m(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		St(e);
	}
	var vm = /* @__PURE__ */ new Map(), ym = /* @__PURE__ */ new Set();
	function bm(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var xm = H.d;
	H.d = {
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
		var e = xm.f(), t = Ld();
		return e || t;
	}
	function Cm(e) {
		var t = wt(e);
		t !== null && t.tag === 5 && t.type === "form" ? Ys(t) : xm.r(e);
	}
	var wm = typeof document > "u" ? null : document;
	function Tm(e, t, n) {
		var r = wm;
		if (r && typeof t == "string" && t) {
			var i = qt(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), ym.has(i) || (ym.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), np(t, "link", e), Dt(t), r.head.appendChild(t)));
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
			var i = "link[rel=\"preload\"][as=\"" + qt(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + qt(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + qt(n.imageSizes) + "\"]")) : i += "[href=\"" + qt(e) + "\"]";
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
				np(o, "link", e), t === "style" && (o[xt] = !0, o.onload = o.onerror = function() {
					Ot(o);
				}), Dt(o), r.head.appendChild(o);
			}
		}
	}
	function km(e, t) {
		xm.m(e, t);
		var n = wm;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + qt(r) + "\"][href=\"" + qt(e) + "\"]", a = i;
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
				r = n.createElement("link"), np(r, "link", e), Dt(r), n.head.appendChild(r);
			}
		}
	}
	function Am(e, t, n) {
		xm.S(e, t, n);
		var r = wm;
		if (r && e) {
			var i = Et(r).hoistableStyles, a = Pm(e);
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
					Dt(c), np(c, "link", e), c._p = new Promise(function(e, t) {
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
			var r = Et(n).hoistableScripts, i = Rm(e), a = r.get(i);
			a || (a = n.querySelector(zm(i)), a || (e = T({
				src: e,
				async: !0
			}, t), (t = vm.get(i)) && Um(e, t), a = n.createElement("script"), Dt(a), np(a, "link", e), n.head.appendChild(a)), a = {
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
			var r = Et(n).hoistableScripts, i = Rm(e), a = r.get(i);
			a || (a = n.querySelector(zm(i)), a || (e = T({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = vm.get(i)) && Um(e, t), a = n.createElement("script"), Dt(a), np(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Nm(e, t, n, r) {
		var a = (a = ge.current) ? bm(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Pm(n.href), t = Et(a).hoistableStyles, r = t.get(n), r || (r = {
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
					var o = Et(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(Fm(e))) ? o._p || (s.instance = o, s.state.loading = 5) : (o = vm.get(e), o || (o = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, vm.set(e, o)), Lm(a, e, o, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Rm(n), t = Et(a).hoistableScripts, r = t.get(n), r || (r = {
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
			default: throw Error(i(444, e));
		}
	}
	function Pm(e) {
		return "href=\"" + qt(e) + "\"";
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
			if (!0 !== t[xt]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[xt] = !0, t.onload = t.onerror = Ot.bind(null, t), np(t, "link", n), Dt(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function Rm(e) {
		return "[src=\"" + qt(e) + "\"]";
	}
	function zm(e) {
		return "script[async]" + e;
	}
	function Bm(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + qt(n.href) + "\"]");
				if (r) return t.instance = r, Dt(r), r;
				var a = T({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), Dt(r), np(r, "style", a), Vm(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = Pm(n.href);
				var o = e.querySelector(Fm(a));
				if (o) return t.state.loading |= 4, t.instance = o, Dt(o), o;
				r = Im(n), (a = vm.get(a)) && Hm(r, a), o = (e.ownerDocument || e).createElement("link"), Dt(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), np(o, "link", r), t.state.loading |= 4, Vm(o, n.precedence, e), t.instance = o;
			case "script": return o = Rm(n.src), (a = e.querySelector(zm(o))) ? (t.instance = a, Dt(a), a) : (r = n, (a = vm.get(o)) && (r = T({}, n), Um(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), Dt(a), np(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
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
			if (!(a[bt] || a[pt] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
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
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = nh.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, Dt(a);
					return;
				}
				a = t.ownerDocument || t, r = Im(r), (i = vm.get(i)) && Hm(r, i), a = a.createElement("link"), Dt(a);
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
		$$typeof: P,
		Provider: null,
		Consumer: null,
		_currentValue: ue,
		_currentValue2: ue,
		_threadCount: 0
	};
	function ch(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = nt(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = nt(0), this.hiddenUpdates = nt(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function lh(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new ch(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = Ci(3, null, null, t), e.current = a, a.stateNode = e, t = Ca(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, ao(a), e;
	}
	function uh(e) {
		return e ? (e = xi, e) : xi;
	}
	function dh(e, t, n, r, i, a) {
		i = uh(i), r.context === null ? r.context = i : r.pendingContext = i, r = so(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = co(e, r, t), n !== null && (Md(n, e, t), lo(n, e, t));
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
			var t = vi(e, 67108864);
			t !== null && Md(t, e, 67108864), ph(e, 67108864);
		}
	}
	function hh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = kd();
			t = ct(t);
			var n = vi(e, t);
			n !== null && Md(n, e, t), ph(e, t);
		}
	}
	var gh = !0;
	function _h(e, t, n, r) {
		var i = V.T;
		V.T = null;
		var a = H.p;
		try {
			H.p = 2, yh(e, t, n, r);
		} finally {
			H.p = a, V.T = i;
		}
	}
	function vh(e, t, n, r) {
		var i = V.T;
		V.T = null;
		var a = H.p;
		try {
			H.p = 8, yh(e, t, n, r);
		} finally {
			H.p = a, V.T = i;
		}
	}
	function yh(e, t, n, r) {
		if (gh) {
			var i = bh(r);
			if (i === null) Gf(e, t, r, xh, n), Mh(e, r);
			else if (Ph(i, e, t, n, r)) r.stopPropagation();
			else if (Mh(e, r), t & 4 && -1 < jh.indexOf(e)) {
				for (; i !== null;) {
					var a = wt(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = Ze(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - K(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									Tf(a), !(Yu & 6) && (md = Ne() + 500, Ef(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = vi(a, 2), s !== null && Md(s, a, 2), Ld(), ph(a, 2);
					}
					if (a = bh(r), a === null && Gf(e, t, r, xh, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Gf(e, t, r, null, n);
		}
	}
	function bh(e) {
		return e = dn(e), Sh(e);
	}
	var xh = null;
	function Sh(e) {
		if (xh = null, e = Ct(e), e !== null) {
			var t = o(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = s(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = c(t), e !== null) return e;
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
			case "message": switch (Pe()) {
				case Fe: return 2;
				case Ie: return 8;
				case Le:
				case Re: return 32;
				case ze: return 268435456;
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
		}, t !== null && (t = wt(t), t !== null && mh(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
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
		var t = Ct(e.target);
		if (t !== null) {
			var n = o(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = s(n), t !== null) {
						e.blockedOn = t, dt(e.priority, function() {
							hh(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = c(n), t !== null) {
						e.blockedOn = t, dt(e.priority, function() {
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
				un = r, n.target.dispatchEvent(r), un = null;
			} else return t = wt(n), t !== null && mh(t), e.blockedOn = n, !1;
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
				var a = wt(n);
				a !== null && (e.splice(t, 3), t -= 3, qs(a, {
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
			var i = n[r], a = n[r + 1], o = i[mt] || null;
			if (typeof a == "function") o || Vh(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[mt] || null) s = o.formAction;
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
		if (t === null) throw Error(i(409));
		dh(t.current, kd(), e, t, null, null);
	}, Gh.prototype.unmount = Wh.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			dh(e.current, 2, null, e, null, null), Ld(), t[ht] = null;
		}
	};
	function Gh(e) {
		this._internalRoot = e;
	}
	Gh.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = ut();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < Ah.length && t !== 0 && t < Ah[n].priority; n++);
			Ah.splice(n, 0, e), n === 0 && Fh(e);
		}
	};
	var Kh = n.version;
	if (Kh !== "19.3.1") throw Error(i(527, Kh, "19.3.1"));
	H.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = u(t), e = e === null ? null : d(e), e = e === null ? null : e.stateNode, e;
	};
	var qh = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: V,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var Jh = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!Jh.isDisabled && Jh.supportsFiber) try {
			He = Jh.inject(qh), Ue = Jh;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!a(e)) throw Error(i(299));
		var n = !1, r = "", o = gc, s = _c, c = vc;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = lh(e, 1, !1, null, null, n, r, null, o, s, c, Uh), e[ht] = t.current, Uf(e), new Wh(t);
	};
})), A = /* @__PURE__ */ y(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = k();
})), j = /* @__PURE__ */ S(E(), 1), ee = A(), M = (e) => !!e && e !== "transparent" && !/rgba\(.*,\s*0\)$/.test(e) && !/\/\s*0\)$/.test(e);
function N(e, t) {
	let n = [], r = 0, i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a];
		o === "(" ? r++ : o === ")" ? r-- : o === t && r === 0 && (n.push(e.slice(i, a)), i = a + 1);
	}
	return n.push(e.slice(i)), n.map((e) => e.trim()).filter(Boolean);
}
var P = (e, t) => e.endsWith("%") ? t * parseFloat(e) / 100 : parseFloat(e) || 0;
function F(e, t) {
	if (!e) return t / 2;
	let n = /^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);
	return n ? t * Number(n[1]) / 100 + (n[2] === "-" ? -1 : 1) * Number(n[3]) : /^-?[\d.]/.test(e) ? P(e, t) : e === "left" || e === "top" ? 0 : e === "right" || e === "bottom" ? t : t / 2;
}
function te(e, t, n) {
	let [r, i, a, o] = N(e, " ");
	return o ? [r === "right" ? t - F(i, t) : F(i, t), a === "bottom" ? n - F(o, n) : F(o, n)] : ((r === "top" || r === "bottom" || i === "left" || i === "right") && ([r, i] = [i, r]), [F(r, t), F(i, n)]);
}
var ne = /* @__PURE__ */ new WeakMap();
function I(e, t = "") {
	let n = ne.get(e);
	if (n && n.key === t) return n.ok;
	let r = !1;
	try {
		let t = document.createElement("canvas");
		t.width = t.height = 1;
		let n = t.getContext("2d", { willReadFrequently: !0 });
		n && (n.drawImage(e, 0, 0, 1, 1), n.getImageData(0, 0, 1, 1), r = !0);
	} catch {}
	return ne.set(e, {
		key: t,
		ok: r
	}), r;
}
var L = /* @__PURE__ */ new WeakMap();
function R(e, t) {
	if (e.complete) return e.naturalWidth > 0;
	if (!t) return !1;
	let n = L.get(e);
	if (!n) {
		let t = n = /* @__PURE__ */ new Set();
		L.set(e, t), e.addEventListener("load", () => {
			L.delete(e), t.forEach((e) => e());
		}, { once: !0 });
	}
	return n.add(t), !1;
}
var re = (e) => {
	try {
		let t = new URL(e, location.href);
		return t.protocol === "data:" || t.protocol === "blob:" || t.origin === location.origin;
	} catch {
		return !1;
	}
}, ie = /* @__PURE__ */ new Map();
function ae(e) {
	let t = ie.get(e);
	return t || (ie.size > 200 && ie.clear(), t = new Image(), re(e) || (t.crossOrigin = "anonymous"), t.decoding = "async", t.src = e, ie.set(e, t)), t;
}
function oe(e, t, n, r, i, a, o) {
	let s = o.objectFit, c = i.w, l = i.h;
	if (s !== "fill") {
		let e = Math.min(i.w / n, i.h / r), t = s === "cover" ? Math.max(i.w / n, i.h / r) : s === "none" ? 1 : s === "scale-down" ? Math.min(1, e) : e;
		c = n * t, l = r * t;
	}
	let [u, d] = te(o.objectPosition, i.w - c, i.h - l), f = a > 0 || c > i.w + .5 || l > i.h + .5;
	f && (e.save(), e.beginPath(), e.roundRect(i.x, i.y, i.w, i.h, a), e.clip()), e.drawImage(t, i.x + u, i.y + d, c, l), f && e.restore();
}
var z = /* @__PURE__ */ new WeakMap(), se = !1;
function ce(e, t, n, r, i, a) {
	if (se) return;
	let o = `${n}|${a}|${Math.round(r.w)}x${Math.round(r.h)}`, s = z.get(t);
	if (!s || s.key !== o) {
		let e = t.cloneNode(!0), i = [t, ...t.querySelectorAll("*")], a = [e, ...e.querySelectorAll("*")];
		i.forEach((e, t) => {
			let n = getComputedStyle(e), r = a[t];
			r.removeAttribute("class"), r.style.fill = n.fill, r.style.stroke = n.stroke, r.style.animation = "none";
		}), e.setAttribute("xmlns", "http://www.w3.org/2000/svg"), e.setAttribute("width", String(r.w)), e.setAttribute("height", String(r.h)), e.style.color = n;
		let c = new Image();
		c.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(e))}`, s = {
			key: o,
			image: c
		}, z.set(t, s);
	}
	R(s.image, i) && (I(s.image) ? e.drawImage(s.image, r.x, r.y, r.w, r.h) : se = !0);
}
function le(e, t) {
	let n = [];
	for (let r of e) {
		let e = N(r, " "), i = [];
		for (; e.length && /^-?[\d.]+(%|px)$/.test(e[e.length - 1]);) i.unshift(e.pop());
		if (!e.length) continue;
		let a = e.join(" ").replace(/currentcolor/gi, t);
		i.length || n.push({
			color: a,
			at: null,
			px: !1
		});
		for (let e of i) n.push({
			color: a,
			at: parseFloat(e),
			px: e.endsWith("px")
		});
	}
	return n.length > 1 ? n : null;
}
function B(e, t) {
	let n = /^url\((['"]?)(.*)\1\)$/.exec(e);
	if (n) return {
		kind: "url",
		src: n[2]
	};
	let r = /^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);
	if (!r) return null;
	let i = !!r[1], a = N(r[3], ","), o = a[0] ?? "", s = o.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i, "").trim(), c = s === "" && o !== "";
	if (r[2] === "linear") {
		let e = Math.PI, n = "", r = c;
		if (/^to\s/.test(s)) {
			let t = /top/.test(s) ? "t" : /bottom/.test(s) ? "b" : "", i = /left/.test(s) ? "l" : /right/.test(s) ? "r" : "";
			t && i ? n = t + i : e = {
				t: 0,
				r: Math.PI / 2,
				b: Math.PI,
				l: Math.PI * 1.5
			}[t || i] ?? Math.PI, r = !0;
		} else if (/^-?[\d.]+(deg|grad|rad|turn)$/.test(s)) {
			let t = parseFloat(s);
			e = s.endsWith("turn") ? t * Math.PI * 2 : s.endsWith("grad") ? t * Math.PI / 200 : s.endsWith("rad") ? t : t * Math.PI / 180, r = !0;
		}
		let o = le(r ? a.slice(1) : a, t);
		return o && {
			kind: "linear",
			repeating: i,
			stops: o,
			angle: e,
			corner: n
		};
	}
	let l = c || /^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(s), [u = "", d = "center"] = l ? s.split(/\s*\bat\s+/) : [], f = u.match(/-?[\d.]+(px|%)/g) ?? [], p = le(l ? a.slice(1) : a, t);
	return p && {
		kind: "radial",
		repeating: i,
		stops: p,
		circle: /circle/.test(u) || f.length === 1,
		extent: /(closest|farthest)-(side|corner)/.exec(u)?.[0] ?? "farthest-corner",
		size: f,
		at: d
	};
}
var V = /* @__PURE__ */ new Map();
function H(e) {
	let t = e.backgroundImage, n = /currentcolor/i.test(t) ? `${t}|${e.color}` : t, r = V.get(n);
	return r || (V.size > 300 && V.clear(), r = N(t, ",").map((t) => B(t, e.color)), V.set(n, r)), r;
}
function ue(e) {
	let t = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);
	if (t) return `rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;
	let n = /^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);
	return n ? `${n[1]} / 0)` : e;
}
function U(e, t, n, r = 1) {
	let i = e.map((e) => e.at === null ? null : e.px ? e.at / Math.max(t, 1e-6) : e.at / 100);
	i[0] === null && (i[0] = 0), i[i.length - 1] === null && (i[i.length - 1] = 1);
	for (let e = 1; e < i.length; e++) {
		if (i[e] === null) {
			let t = e;
			for (; i[t] === null;) t++;
			let n = i[e - 1], r = Math.max(i[t], n);
			for (let a = e; a < t; a++) i[a] = n + (r - n) * (a - e + 1) / (t - e + 1);
		}
		i[e] = Math.max(i[e], i[e - 1]);
	}
	let a = [];
	e.forEach((t, n) => {
		let r = i[n], o = e[n - 1], s = e[n + 1], c = !M(t.color), l = c && !!o && M(o.color), u = c && !!s && M(s.color);
		l && a.push([r, ue(o.color)]), u && a.push([r, ue(s.color)]), !l && !u && a.push([r, t.color]);
	});
	let o = a[0][0], s = a[a.length - 1][0], c = s - o;
	if (n && c > 1e-4) {
		let e = Math.floor(-o / c), t = Math.ceil((r - o) / c) - e;
		if (t > 200) return null;
		let n = a;
		a = [];
		for (let r = e; r < e + t; r++) for (let [e, t] of n) a.push([e + r * c, t]);
		o += e * c, s = o + t * c;
	}
	let l = Math.max(s - o, .02 / Math.max(t, 1e-6));
	return {
		from: o,
		to: o + l,
		stops: a.map(([e, t]) => [Math.min(1, Math.max(0, (e - o) / l)), t])
	};
}
function de(e, t, n, r) {
	if (t.kind === "linear") {
		let i = t.angle;
		if (t.corner) {
			let e = Math.atan2(r, n);
			i = {
				tr: e,
				br: Math.PI - e,
				bl: Math.PI + e,
				tl: -e
			}[t.corner] ?? e;
		}
		let a = Math.sin(i), o = Math.cos(i), s = Math.abs(n * a) + Math.abs(r * o), c = U(t.stops, s, t.repeating);
		if (!c) return;
		let l = (e) => n / 2 + a * s * (e - .5), u = (e) => r / 2 - o * s * (e - .5), d = e.createLinearGradient(l(c.from), u(c.from), l(c.to), u(c.to));
		for (let [e, t] of c.stops) d.addColorStop(e, t);
		e.fillStyle = d, e.fillRect(0, 0, n, r);
		return;
	}
	let [i, a] = te(t.at, n, r), o = [Math.abs(i), Math.abs(n - i)], s = [Math.abs(a), Math.abs(r - a)], c = t.extent.startsWith("closest") ? Math.min : Math.max, l = c(...o), u = c(...s);
	if (t.size.length ? (l = P(t.size[0], n), u = t.size[1] ? P(t.size[1], r) : l) : t.circle ? l = u = t.extent.endsWith("corner") ? Math.hypot(l, u) : c(l, u) : t.extent.endsWith("corner") && (l *= Math.SQRT2, u *= Math.SQRT2), l < .01 || u < .01) return;
	let d = U(t.stops, l, t.repeating, Math.hypot(Math.max(...o) / l, Math.max(...s) / u));
	if (!d) return;
	let f = Math.max(0, l * d.from), p = e.createRadialGradient(0, 0, f, 0, 0, Math.max(l * d.to, f + .001));
	for (let [e, t] of d.stops) p.addColorStop(e, t);
	e.save(), e.translate(i, a), e.scale(1, u / l), e.fillStyle = p, e.fillRect(-i, -a * l / u, n, r * l / u), e.restore();
}
function fe(e, t, n, r, i) {
	let a = H(t), o = N(t.backgroundSize, ","), s = N(t.backgroundPosition, ","), c = N(t.backgroundRepeat, ",");
	for (let t = a.length - 1; t >= 0; t--) {
		let l = a[t];
		if (!l) continue;
		let u = null, d = n.w, f = n.h;
		if (l.kind === "url") {
			if (u = ae(l.src), !R(u, i) || !I(u)) continue;
			d = u.naturalWidth, f = u.naturalHeight;
		}
		let p = o[t % o.length] ?? "auto";
		if (p === "cover" || p === "contain") {
			let e = (p === "cover" ? Math.max : Math.min)(n.w / d, n.h / f);
			d *= e, f *= e;
		} else {
			let [e = "auto", t = "auto"] = N(p, " "), r = d / f;
			e !== "auto" && (d = P(e, n.w)), t !== "auto" && (f = P(t, n.h)), u && e !== "auto" && t === "auto" && (f = d / r), u && e === "auto" && t !== "auto" && (d = f * r);
		}
		if (!(d >= .5 && f >= .5)) continue;
		let [m, h] = te(s[t % s.length] ?? "0% 0%", n.w - d, n.h - f), g = c[t % c.length] ?? "repeat", [_, v = _] = g.split(" "), y = g !== "repeat-y" && _ !== "no-repeat", b = g !== "repeat-x" && v !== "no-repeat", x = n.x + m, S = n.y + h, C = y ? Math.floor((r.x - x) / d) : 0, w = y ? Math.floor((r.x + r.w - x - .01) / d) : 0, T = b ? Math.floor((r.y - S) / f) : 0, E = b ? Math.floor((r.y + r.h - S - .01) / f) : 0;
		if (!((w - C + 1) * (E - T + 1) > 400)) try {
			for (let t = T; t <= E; t++) for (let n = C; n <= w; n++) e.save(), e.translate(x + n * d, S + t * f), u ? e.drawImage(u, 0, 0, d, f) : de(e, l, d, f), e.restore();
		} catch {
			e.restore();
		}
	}
}
function pe(e, t, n, r, i, a, o, s) {
	let c = t.textContent ?? "", l = c.replace(/\s+/g, " ").trim();
	if (!l) return;
	s.selectNodeContents(t);
	let u = [...s.getClientRects()].filter((e) => e.width > .5);
	if (!u.some(o)) return;
	let d = n.textTransform;
	d === "uppercase" ? l = l.toLocaleUpperCase(a) : d === "lowercase" ? l = l.toLocaleLowerCase(a) : d === "capitalize" && (l = l.replace(/(^|\s)(\S)/g, (e, t, n) => t + n.toUpperCase()));
	let f = n.direction === "rtl";
	e.font = `${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`, "letterSpacing" in e && (e.letterSpacing = n.letterSpacing === "normal" ? "0px" : n.letterSpacing), e.direction = f ? "rtl" : "ltr", e.textAlign = "left", e.fillStyle = n.color, e.textBaseline = "alphabetic";
	let p = e.measureText("Hgİş"), m = p.fontBoundingBoxAscent, h = p.fontBoundingBoxDescent, g = e.measureText(" ").width, _ = l.split(" "), v = 0;
	u.forEach((t, n) => {
		let a = "";
		if (n === u.length - 1) a = _.slice(v).join(" ");
		else for (; v < _.length;) {
			let n = a ? `${a} ${_[v]}` : _[v];
			if (a && e.measureText(n).width > t.width + 1) break;
			a = n, v++;
		}
		if (!a || !o(t)) return;
		let s = n === 0 && !f && /^\s/.test(c) && t.width - e.measureText(a).width > g * .5 ? g : 0, l = t.top - i + (t.height - (m + h)) / 2 + m;
		e.fillText(a, t.left - r + s, l);
	});
}
var W;
function me(e, t, n, r) {
	let i = e.getTransform(), a = i.a, o = i.d, s = Math.max(0, Math.floor(t.x * a + i.e)), c = Math.max(0, Math.floor(t.y * o + i.f)), l = Math.min(e.canvas.width, Math.ceil((t.x + t.w) * a + i.e)) - s, u = Math.min(e.canvas.height, Math.ceil((t.y + t.h) * o + i.f)) - c;
	if (l < 1 || u < 1) return;
	let d = Math.ceil(r * a * 3);
	W ??= document.createElement("canvas"), W.width = l + 2 * d, W.height = u + 2 * d;
	let f = W.getContext("2d");
	f && (f.imageSmoothingEnabled = !1, f.drawImage(e.canvas, s, c, l, u, d, d, l, u), f.drawImage(W, d, d, 1, u, 0, d, d, u), f.drawImage(W, d + l - 1, d, 1, u, d + l, d, d, u), f.drawImage(W, 0, d, l + 2 * d, 1, 0, 0, l + 2 * d, d), f.drawImage(W, 0, d + u - 1, l + 2 * d, 1, 0, d + u, l + 2 * d, d), e.save(), e.beginPath(), e.roundRect(t.x, t.y, t.w, t.h, n), e.clip(), e.setTransform(1, 0, 0, 1, 0, 0), e.globalAlpha = 1, e.clearRect(s, c, l, u), e.filter = `blur(${r * a}px)`, e.drawImage(W, s - d, c - d), e.restore());
}
function he(e, t) {
	let n = e.position !== "static", r = (n || t) && e.zIndex !== "auto" && parseInt(e.zIndex, 10) || 0;
	return r ? [r < 0 ? 0 : 3, r] : [n || e.opacity !== "1" || e.transform !== "none" || e.filter !== "none" || e.isolation === "isolate" || (e.backdropFilter || "none") !== "none" ? 2 : 1, 0];
}
function ge(e, t) {
	if (!e || e === "none") return null;
	let n = /^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);
	if (n) {
		let e = new Path2D();
		return e.addPath(new Path2D(n[1]), new DOMMatrix().translate(t.x, t.y)), e;
	}
	let r = /^inset\((.*)\)$/s.exec(e);
	if (!r) return null;
	let [i, a = ""] = r[1].split(/\s+round\s+/), o = (e, t) => e.endsWith("%") ? parseFloat(e) / 100 * t : parseFloat(e) || 0, s = i.trim().split(/\s+/), c = o(s[0], t.h), l = o(s[1] ?? s[0], t.w), u = o(s[2] ?? s[0], t.h), d = o(s[3] ?? s[1] ?? s[0], t.w), f = Math.max(0, t.w - d - l), p = Math.max(0, t.h - c - u), m = new Path2D();
	return m.roundRect(t.x + d, t.y + c, f, p, Math.min(a ? o(a.trim().split(/\s+/)[0], Math.min(f, p)) : 0, f / 2, p / 2)), m;
}
var _e = (e) => e.width <= 0 || e.height <= 0 || e.width <= 1 && e.height <= 1, ve;
function ye(e) {
	if (ve?.of === e) return ve.is;
	let t;
	try {
		t = Intl.getCanonicalLocales(e)[0];
	} catch {}
	return ve = {
		of: e,
		is: t
	}, t;
}
function be(e, t, n) {
	let { origin: r, region: i, pinnedIn: a, skip: o, onStale: s, cacheKey: c = document.documentElement.className, found: l } = n, u = r.left, d = r.top, f = [], p = (e) => !i || e.right > i.left && e.left < i.right && e.bottom > i.top && e.top < i.bottom, m = ye(document.documentElement.lang), h = document.createRange(), g = (n, r, i = !1, a = getComputedStyle(n), s) => {
		if (o?.(n) || a.display === "none" || a.visibility === "hidden") return;
		let c = r * Number(a.opacity);
		if (c < .01) return;
		if (!i && n !== t && (a.position === "fixed" || a.position === "sticky")) {
			f.push({
				element: n,
				opacity: r
			}), l?.pinned.push(n);
			return;
		}
		let v = () => {
			let t = /flex|grid/.test(a.display), r = [];
			for (let e of n.childNodes) {
				if (!(e instanceof Element)) {
					r.push({
						node: e,
						childStyle: null,
						layer: 1,
						z: 0
					});
					continue;
				}
				let n = getComputedStyle(e), i;
				if (n.position !== "fixed" && n.position !== "sticky" && n.display !== "contents" && (i = e.getBoundingClientRect(), _e(i) || !p(i))) continue;
				let [a, o] = he(n, t);
				r.push({
					node: e,
					childStyle: n,
					layer: a,
					z: o,
					rect: i
				});
			}
			r.sort((e, t) => e.layer - t.layer || e.z - t.z);
			for (let { node: t, childStyle: n, rect: i } of r) n ? g(t, c, !1, n, i) : t.nodeType === Node.TEXT_NODE && (e.globalAlpha = c, pe(e, t, a, u, d, m, p, h));
		};
		if (a.display === "contents") {
			v();
			return;
		}
		let y = s ?? n.getBoundingClientRect();
		if (_e(y) || !p(y)) return;
		if (l) {
			if (i) l.touched = !0;
			else if (!l.loose) {
				let e = n.style;
				l.loose = a.animationName !== "none" || a.backgroundImage !== "none" && a.backgroundAttachment.includes("fixed") || !!e && !!(e.transform || e.translate || e.rotate || e.scale);
			}
		}
		let b = {
			x: y.left - u,
			y: y.top - d,
			w: y.width,
			h: y.height
		}, x = ge(a.clipPath, b);
		x && (e.save(), e.clip(x));
		try {
			_(n, a, y, b, c, v);
		} finally {
			x && e.restore();
		}
	}, _ = (n, r, a, o, l, f) => {
		let p = Math.min(parseFloat(r.borderTopLeftRadius) || 0, a.width / 2, a.height / 2), m = /blur\(([\d.]+)px\)/.exec(r.backdropFilter);
		m && me(e, o, p, Number(m[1])), e.globalAlpha = l;
		let h = r.backgroundClip !== "text";
		if (h && M(r.backgroundColor) && (e.beginPath(), e.roundRect(o.x, o.y, o.w, o.h, p), e.fillStyle = r.backgroundColor, e.fill()), h && r.backgroundImage !== "none") {
			let t = { ...o };
			i && (t.x = Math.max(o.x, i.left - u), t.y = Math.max(o.y, i.top - d), t.w = Math.min(o.x + o.w, i.right - u) - t.x, t.h = Math.min(o.y + o.h, i.bottom - d) - t.y);
			let n = r.backgroundAttachment.includes("fixed") ? {
				x: -u,
				y: -d,
				w: innerWidth,
				h: innerHeight
			} : o;
			e.save(), e.beginPath(), e.roundRect(o.x, o.y, o.w, o.h, p), e.clip(), fe(e, r, n, t, s), e.restore();
		}
		let g = parseFloat(r.borderTopWidth) || 0;
		if (g > 0 && r.borderTopStyle !== "none" && M(r.borderTopColor) && (e.beginPath(), e.roundRect(o.x + g / 2, o.y + g / 2, o.w - g, o.h - g, Math.max(0, p - g / 2)), e.lineWidth = g, e.strokeStyle = r.borderTopColor, e.setLineDash(r.borderTopStyle === "dashed" ? [4, 3] : []), e.stroke(), e.setLineDash([])), n instanceof SVGSVGElement) {
			ce(e, n, r.color, o, s, c);
			return;
		}
		if (n instanceof HTMLCanvasElement) {
			n.width && n.height && I(n) && e.drawImage(n, o.x, o.y, o.w, o.h);
			return;
		}
		if (n instanceof HTMLImageElement) {
			let t = n.currentSrc || n.src;
			if (!t) return;
			let i = n.complete && n.naturalWidth && I(n, t) ? n : ae(t);
			R(i, s) && I(i, t) && oe(e, i, i.naturalWidth, i.naturalHeight, o, p, r);
			return;
		}
		if (n instanceof HTMLVideoElement) {
			n.readyState >= 2 && n.videoWidth && I(n, n.currentSrc) && oe(e, n, n.videoWidth, n.videoHeight, o, p, r);
			return;
		}
		let _ = n !== t && r.overflow !== "visible" && n !== document.body && n !== document.documentElement;
		_ && (e.save(), e.beginPath(), e.roundRect(o.x, o.y, o.w, o.h, p), e.clip()), f(), _ && e.restore();
	};
	g(t, 1);
	for (let e = 0; e < f.length; e++) {
		if (a) {
			let t = f[e].element.getBoundingClientRect();
			if (!(t.right > a.left && t.left < a.right && t.bottom > a.top && t.top < a.bottom)) continue;
		}
		g(f[e].element, f[e].opacity, !0);
	}
	e.globalAlpha = 1;
}
function xe(e, t, n, r, i) {
	be(e, t, {
		...i,
		origin: n,
		region: {
			left: n.left - r,
			top: n.top - r,
			right: n.left + n.width + r,
			bottom: n.top + n.height + r
		}
	});
}
// node_modules/react/cjs/react-jsx-runtime.production.js
var Se = /* @__PURE__ */ y(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), G = (/* @__PURE__ */ y(((e, t) => {
	t.exports = Se();
})))(), Ce = 1.08, we = 1.04, Te = .08, Ee = /* @__PURE__ */ new WeakMap(), De = .16, Oe = .15, ke = {
	x: 24,
	y: 20
}, Ae = {
	amount: .5,
	in: 30,
	out: 5,
	even: 4,
	back: 12
}, je = {
	after: 120,
	apart: 50
}, Me = 0, Ne = 0;
function Pe(e, t) {
	let n = () => {
		let r = Math.max(Me, Ne + je.after) - performance.now();
		if (r > 0) return e(window.setTimeout(n, r));
		Me = performance.now() + je.apart, e(0), t();
	};
	e(window.setTimeout(n, je.after));
}
var Fe = 24, Ie = 128, Le = `
${c}
/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */
/* No grey flash on a tap: the glass answers the press itself. */
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
/* Swapped labels and icons rise from a soft blur; a check draws itself in. */
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */
@keyframes glass-fade{from{opacity:0}}
@keyframes glass-breathe{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}
`;
function Re(e, t) {
	if (Object.is(e, t)) return !0;
	if (Array.isArray(e) && Array.isArray(t)) return e.length === t.length && e.every((e, n) => Re(e, t[n]));
	if (!(0, j.isValidElement)(e) || !(0, j.isValidElement)(t) || e.type !== t.type || e.key !== t.key) return !1;
	let n = e.props, r = t.props;
	for (let e of /* @__PURE__ */ new Set([...Object.keys(n), ...Object.keys(r)])) {
		let t = n[e], i = r[e];
		if (e === "children") {
			if (!Re(t, i)) return !1;
		} else if ((e === "icon" || (typeof t != "object" || !t) && typeof t != "function" || (typeof i != "object" || !i) && typeof i != "function") && !Object.is(t, i) && (typeof t != "function" || typeof i != "function")) return !1;
	}
	return !0;
}
function ze({ children: e }) {
	let [t, n] = (0, j.useState)({
		look: e,
		turn: 0
	}), r = Array.isArray(e);
	if (!r && !Re(t.look, e) && n({
		look: e,
		turn: t.turn + 1
	}), r) return /* @__PURE__ */ (0, G.jsx)(G.Fragment, { children: e.map((e, t) => /* @__PURE__ */ (0, G.jsx)(ze, { children: e }, t)) });
	if (t.turn === 0 || e == null || typeof e == "boolean") return /* @__PURE__ */ (0, G.jsx)(G.Fragment, { children: e });
	if (typeof e == "string" || typeof e == "number") {
		let n = String(e);
		return /* @__PURE__ */ (0, G.jsxs)(G.Fragment, { children: [/* @__PURE__ */ (0, G.jsx)("span", {
			"aria-hidden": !0,
			children: Array.from(n, (e, t) => /* @__PURE__ */ (0, G.jsx)("span", {
				"data-glass-letter": "",
				style: { "--glass-c": t },
				children: e
			}, t))
		}, t.turn), /* @__PURE__ */ (0, G.jsx)("span", {
			className: "sr-only",
			children: n
		})] });
	}
	return /* @__PURE__ */ (0, G.jsx)("span", {
		"data-glass-in": "",
		style: { display: "inline-flex" },
		children: e
	}, t.turn);
}
var Be = "duration-[320ms] ease-[cubic-bezier(0.4,0,0.6,1)] motion-reduce:transition-none";
function Ve({ word: e, shown: t, keep: n = !1, children: r }) {
	let i = (0, j.useRef)(null), a = (0, j.useRef)(null), [o, s] = (0, j.useState)();
	if ((0, j.useLayoutEffect)(() => {
		let e = i.current, t = a.current;
		if (!e) return;
		let n = () => {
			let n = parseFloat(getComputedStyle(e).width), r = t ? parseFloat(getComputedStyle(t).width) : 0;
			n > 0 && (r > 0 || !t) && s((e) => e && e.word === n && e.icon === r ? e : {
				word: n,
				icon: r
			});
		};
		n();
		let r = new ResizeObserver(n);
		return r.observe(e), t && r.observe(t), () => r.disconnect();
	}, [n]), n) {
		let n = `max(var(--glass-open, 0), ${+!!t})`;
		return /* @__PURE__ */ (0, G.jsxs)("span", {
			className: "inline-flex items-center",
			children: [r, /* @__PURE__ */ (0, G.jsx)("span", {
				"aria-hidden": !t,
				className: `block overflow-hidden transition-[width,opacity] ${Be}`,
				style: o ? {
					width: `calc(${o.word}px * ${n})`,
					opacity: n
				} : {
					maxWidth: `calc(999px * ${n})`,
					opacity: n
				},
				children: /* @__PURE__ */ (0, G.jsx)("span", {
					ref: i,
					className: "block w-max ps-[var(--glass-gap,0.5em)] whitespace-nowrap",
					children: e
				})
			})]
		});
	}
	let c = o || t ? "" : "w-0", l = `col-start-1 row-start-1 transition-opacity ${Be}`;
	return /* @__PURE__ */ (0, G.jsxs)("span", {
		className: `relative grid items-center overflow-hidden transition-[width] ${Be}`,
		style: { width: o && (t ? o.word : o.icon) },
		children: [/* @__PURE__ */ (0, G.jsx)("span", {
			"aria-hidden": !t,
			className: `block ${l} ${c}`,
			style: { opacity: +!!t },
			children: /* @__PURE__ */ (0, G.jsx)("span", {
				ref: i,
				className: "block w-max whitespace-nowrap",
				children: e
			})
		}), /* @__PURE__ */ (0, G.jsx)("span", {
			ref: a,
			"aria-hidden": t,
			className: `flex w-max items-center justify-self-start ${l}`,
			style: { opacity: +!t },
			children: r
		})]
	});
}
function He() {
	return /* @__PURE__ */ (0, G.jsx)("style", {
		href: "liquid-glass",
		precedence: "default",
		children: Le
	});
}
function Ue({ material: c = "clear", droplet: p = "none", tint: m = .6, blur: h = 0, backdrop: g, live: _ = !1, slack: v = 0, except: y, trigger: b, disabled: x = !1, swell: S = !0, pulse: C, pulseHold: w, pull: T = !0, restHeight: E, optics: D }) {
	let O = (0, j.useRef)(null), k = (0, j.useRef)(p);
	k.current = p;
	let A = Math.max(0, typeof v == "number" ? v : v.x ?? 0), ee = Math.max(0, typeof v == "number" ? v : v.y ?? 0), M = typeof v == "object" && !!v.fixedWidth, N = (0, j.useRef)({
		tint: m,
		blur: h,
		optics: D,
		restHeight: E
	});
	N.current = {
		tint: m,
		blur: h,
		optics: D,
		restHeight: E
	};
	let P = (0, j.useRef)(null);
	(0, j.useEffect)(() => P.current?.(), [
		p,
		m,
		h,
		D,
		E
	]);
	let F = (0, j.useRef)(null), te = (0, j.useRef)(w);
	te.current = w;
	let ne = (0, j.useRef)(null), I = (0, j.useRef)(p);
	(0, j.useEffect)(() => {
		let e = I.current;
		I.current = p, e !== p && e !== "none" && p !== "none" && ne.current?.();
	}, [p]);
	let L = (0, j.useRef)(C);
	return (0, j.useEffect)(() => {
		Object.is(L.current, C) || (L.current = C, F.current?.());
	}, [C]), (0, j.useEffect)(() => {
		let p = O.current, m = p?.parentElement, h = p?.getContext("2d"), v = x ? null : o();
		if (!p || !m || !h || !v) return;
		let C = c === "clear", w = 0, E = 0, D = !1, j = null, I = null, L = [
			1,
			1,
			1
		], R = [[
			1,
			1,
			1
		], [
			1,
			1,
			1
		]], re = null, ie = 1, ae = null, oe = !1, z = 1, se = !1, ce = !1, le = !1, B = !1, V = !1, H = {
			canvas: document.createElement("canvas"),
			ctx: null,
			key: "",
			at: 0,
			stale: !0,
			fill: "",
			size: "",
			lx: 0,
			ly: 0,
			sx: 0,
			sy: 0,
			pinned: [],
			painted: [],
			pins: [],
			rigid: !1,
			ex: 0,
			ey: 0,
			a: 1,
			d: 1,
			e: 0,
			f: 0,
			box: {
				left: 0,
				top: 0,
				right: 0,
				bottom: 0
			},
			read: "",
			scrolled: !1,
			timer: 0,
			near: void 0
		}, ue = {
			x: 0,
			v: 0
		}, U = {
			x: 0,
			v: 0
		}, de = {
			x: 0,
			v: 0
		}, fe = {
			x: 1,
			v: 0
		}, pe = {
			x: 0,
			v: 0
		}, W = [], me = [], he = (e, t, n, r) => {
			let i = `${t.toFixed(1)}|${n.toFixed(3)}|${r.toFixed(3)}`;
			if (me[e] === i) return;
			me[e] = i;
			let a = W[e].el.style;
			a.setProperty("--glass-drop-x", `${t.toFixed(1)}px`), a.setProperty("--glass-drop-size", n.toFixed(3)), a.setProperty("--glass-drop-out", r.toFixed(3));
		}, ge = 0, _e = 0, ve = [], ye = 0, Se = 0, G = 0, Me = !1, Le = () => {
			Me = !1, B ? (U.v += ke.x, de.v += ke.y) : G = De;
		}, Re = 0, ze = 0, Be = "", Ve = "", He = "", Ue = (e) => {
			Be !== e && (Be = e, e ? m.style.setProperty("--glass-bend", e) : m.style.removeProperty("--glass-bend"));
		}, We = () => 1 + 12 / Math.max(w, 1), K = {
			canvas: p,
			ctx: h,
			dirty: !0,
			visible: !1,
			button: S,
			pull: T && S,
			grow: 1,
			step: (t, n) => {
				if (n) {
					ue.x = U.x = de.x = ue.v = U.v = de.v = 0, pe.x = D && k.current === "apart" ? 1 : 0, pe.v = 0;
					for (let e of ve) e.x = pe.x, e.v = 0;
					return ye = +!pe.x, ze = +!!B, Se = G = Re = 0, Me = !1, Ue(""), fe.x = 1, K.grow = 1, z !== 1 && (K.dirty = !0), z = 1, !1;
				}
				let r = Se > 0;
				Se = Math.max(0, Se - t);
				let i = G > 0;
				G = Math.max(0, G - t);
				let a = B || r || i ? 1 : 0, o = le || S && K.held === !0 || r, c = o ? Math.min(Ce, We()) : a ? Math.min(we, We()) : 1, l = s(ue, +!!o, e.press, t), f = s(U, a, e.hoverX, t), p = s(de, a, e.hoverY, t), m = s(fe, c, e.press, t), h = k.current === "apart" && K.visible && !le, g = W.length > 0, v = D ? s(pe, +!!h, g ? h ? e.budBody : e.budIn : h ? e.dropletOut : e.dropletIn, t) : !1;
				_e = g && h ? _e + t : 0;
				for (let n = 0; n < W.length; n++) {
					let r = h && _e >= d.wait + (n ? d.lead + (n - 1) * d.stagger : 0);
					(s(ve[n] ??= {
						x: 0,
						v: 0
					}, +!!r, r ? e.budOut : e.budIn, t) || h && !r) && (v = !0);
				}
				ye = u(ye + (h ? -1 : 1) * t * 12), Me && (h || pe.x < Oe) && Le(), Re = u(Re + (+!!r - Re) * Math.min(1, t * (r ? Ae.in : Ae.out))), !r && Re < .004 && (Re = 0), ze = u(ze + (a - ze) * Math.min(1, t * (a > ze ? Ae.even : Ae.back)));
				let y = Re * Ae.amount * 2 * Te;
				Ue(Re ? `${(1 + y * (U.x - ze) * E / Math.max(w, 1)).toFixed(4)} ${(1 + y * (de.x - ze)).toFixed(4)}` : ""), K.grow = fe.x;
				let b = 1 - z > .004;
				return z = b ? z + (1 - z) * Math.min(1, t * 14) : 1, l || f || p || m || v || r || i || Me || Re > 0 || b || C && _ && K.visible;
			},
			lens: (e) => {
				if (e) {
					w = m.offsetWidth, E = m.offsetHeight;
					let e = getComputedStyle(m), t = (e) => e.endsWith("%") ? Math.min(w, E) * parseFloat(e) / 100 : parseFloat(e) || 0, r = t(e.borderTopLeftRadius);
					j = r >= Math.min(w, E) / 2 - .5 ? null : r;
					let a = [
						r,
						t(e.borderTopRightRadius),
						t(e.borderBottomRightRadius),
						t(e.borderBottomLeftRadius)
					];
					I = j !== null && a.some((e) => Math.abs(e - r) > .01) ? a : null;
					let o = D, s = k.current === "none" ? [] : [...m.children].filter((e) => e.hasAttribute("data-glass-drop"));
					D = s.length > 0, W = s.length > 1 ? s.map((e) => ({
						x: e.offsetLeft + m.clientLeft + e.offsetWidth / 2 - w / 2,
						y: e.offsetTop + m.clientTop + e.offsetHeight / 2 - E / 2,
						r: e.offsetWidth / 2,
						el: e
					})).sort((e, t) => e.x - t.x).slice(0, 4) : [], me.length = 0, ge = W.length ? Math.max(0, w / 2 - (W[0].x - W[0].r - Math.max(0, W[1].x - W[1].r - W[0].x - W[0].r))) : 0, D !== o && v.wake();
					let c = v.resolveColor(i(m.parentElement));
					if (L = [
						c[0],
						c[1],
						c[2]
					], C) {
						let e = N.current.optics, t = .2126 * L[0] + .7152 * L[1] + .0722 * L[2], n = e?.tintColor || getComputedStyle(m).getPropertyValue("--glass-tint").trim() || (t > .5 ? "" : e?.dark?.tintColor ?? ""), r = n ? v.resolveColor(n) : null, i = r ? [
							r[0],
							r[1],
							r[2]
						] : t > .5 ? [
							1,
							1,
							1
						] : [
							0,
							0,
							0
						], a = .2126 * i[0] + .7152 * i[1] + .0722 * i[2] > .5 ? "light" : "dark";
						m.dataset.glassTone !== a && (m.dataset.glassTone = a), oe = a === "dark", R = [i, i];
						let o = oe ? {
							...e,
							...e?.dark
						} : e, s = o?.borderColor && (o.borderAlpha ?? 0) > 0 ? v.resolveColor(o.borderColor) : null;
						re = s ? [[
							s[0],
							s[1],
							s[2]
						], [
							s[0],
							s[1],
							s[2]
						]] : null, ie = s ? u((o?.borderAlpha ?? 0) * s[3]) : 1;
						let c = (o?.outlineAlpha ?? 0) > 0 ? v.resolveColor(o?.outlineColor || "#000000") : null;
						ae = c ? {
							color: [
								c[0],
								c[1],
								c[2]
							],
							alpha: u((o?.outlineAlpha ?? 0) * c[3])
						} : null, z = 1, ce = !0;
					} else {
						let e = "glassReady" in m.dataset, t = m.style.transition;
						m.style.transition = "none", e && delete m.dataset.glassReady;
						let r = getComputedStyle(m), i = v.resolveColor(r.backgroundColor), a = r.borderTopStyle === "solid" && parseFloat(r.borderTopWidth) || 0, o = v.resolveColor(r.borderTopColor), s = r.backgroundImage !== "none" || r.borderTopStyle !== "solid" && r.borderTopStyle !== "none";
						e && (m.dataset.glassReady = "", getComputedStyle(m).backgroundColor), m.style.transition = t;
						let c = n(L, [
							i[0],
							i[1],
							i[2]
						], i[3]), l = a > 0 && o[3] > .02 ? n(c, [
							o[0],
							o[1],
							o[2]
						], o[3]) : null;
						se = s || i[3] < .02 && !l;
						let u = ce ? n(R[0], R[1], z) : c, d = ce && re ? n(re[0], re[1], z) : l ?? c, f = ce && (u.some((e, t) => Math.abs(e - c[t]) > .004) || !!re != !!l);
						R = [u, c], re = l ? [d, l] : null, z = +!f, ce = !0, f && v.wake();
					}
				}
				if (w < 2 || E < 2) return null;
				if (se) return V && (V = !1, delete m.dataset.glassReady), null;
				let o = u(ue.x, -.12, 1.15), s = Math.max(.5, fe.x), c = f(1, Math.min(Ce, We()), o) / s, h = E * Te / s, b = W.length > 0, x = D ? u(pe.x, 0, b ? 1.2 : 1.06) : 0, T = b ? ge * x : E * 1.25 * x, O = Math.max(1, N.current.restHeight ?? E), P = E / 2 * c + h * de.x, F = (w / 2 - E / 2) * c + h * f(U.x - de.x, U.x * .5, l(0, .15, x)), te = b ? Math.ceil((W[W.length - 1].x - (w / 2 - ge)) * d.overshoot) + 2 : 0, ne = Math.max(w / 2 * c + h * U.x, !b && x > .001 ? F + P : 0), le = K.pulled?.sx ?? 1, B = K.pulled?.sy ?? 1, _e = le === 1 && B === 1 ? 0 : Math.max(w, E) <= a.smallUntil ? a.smallStretchMax : a.stretchMax, Se = S ? Math.ceil(t(E) / 4) + 3 : 0, G = N.current.optics, we = (G?.shadow ?? 1) > 0, Ee = (S ? 34 : 20.4) * Math.max(.05, G?.shadowSoftness ?? 1) * 1.5, De = ((S ? 22 : 11) * Math.max(0, G?.shadowOffset ?? 1) * 1.6 + Ee) / 120, Oe = we && (G?.shadowSoftness ?? 1) > 1 ? Math.ceil(O * Ee / 120) + 8 : 0, ke = G?.bendMode === "bezel" ? G.bendDepth === void 0 ? Math.min(.3 * Math.min(w, E), 36) : u(G.bendDepth) * Math.min(w, E) / 2 : 0, Ae = ke > 0 ? {
					depth: ke,
					bend: (G?.refraction ?? 2) * .5 * ke,
					zoom: G?.zoom,
					split: .2 * Math.max(0, G?.dispersion ?? .6),
					shine: G?.rimShine
				} : void 0, Me = Ae && Ae.bend < 0 ? Math.ceil(-Ae.bend) + 2 : 0, Le = Math.max(8, Math.ceil(ne * (1 + _e) - w / 2 + 2), Se, te, Oe, Me), Re = Math.max(10, Math.ceil(P * (1 + _e) - E / 2 + 2), Se, Math.ceil(Oe / 3), Me), ze = Math.max(we ? Math.round(O * Math.max(.8, De + .08) + 4) + (Oe ? 8 : 0) : Re, Me), Be = Re + (A > 0 || ee > 0 ? (Fe - (Math.ceil(E) + Re + ze) % Fe) % Fe : 0), Ue = A > 0 && !M ? (Ie - (Math.ceil(w) + 2 * Le) % Ie) % Ie : 0, Ge = `${Le + w / 2}px ${Be + E / 2}px`, qe = le === 1 && B === 1 ? "" : `${(1 / le).toFixed(6)} ${(1 / B).toFixed(6)}`;
				(qe !== Ve || qe && Ge !== He) && (p.style.transformOrigin = He = Ge, p.style.scale = Ve = qe);
				let Je = m.getBoundingClientRect(), Ye = u(ue.x), Xe = O / 120, Ze = f(50.4, 62, Ye), Qe = j === null ? 999 : j * (P / (E / 2)), $e = I ? I.map((e) => e * (P / (E / 2))) : void 0, { tint: et, blur: tt, optics: q } = N.current, nt = Math.max(u(q?.light ?? 1, 0, 3), 1e-4), rt = E * .34 * B * l(0, .15, x) * (1 - l(.8, 1, x)), it = Math.hypot(P * B, T * c * le / 2) - P * B, at = b ? W.flatMap((e, t) => {
					let n = Math.min(ve[t]?.x ?? 0, 1 + d.overshoot), r = f(d.seed, 1, l(0, Math.min(1, d.grown + t * d.grownStep), n)), i = f(f(W[0].x, e.x, u(d.from)), e.x, n);
					if (he(t, i - e.x, r, u(n)), n <= .001) return [];
					let a = O * d.softness * l(0, .15, n) * (1 - l(.8, 1, n));
					return [{
						x: i,
						y: e.y,
						r: e.r * r,
						k: a * (1 - .6 * ye)
					}];
				}) : void 0;
				return {
					left: -Le - m.clientLeft,
					top: -Be - m.clientTop,
					width: w + 2 * Le + Ue,
					height: E + Be + ze,
					unit: Xe,
					cx: Le + w / 2,
					cy: Be + E / 2,
					hx: ((w / 2 - T / 2) * c + h * U.x) * le,
					hy: P * B,
					radius: Qe,
					corners: $e,
					bodyX: -T / 2 * c * le,
					droplets: at,
					droplet: !b && x > .001 ? {
						x: F * le,
						r: P * B,
						k: f(rt, Math.min(rt, 4 * it), ye)
					} : void 0,
					bevel: (j === null ? Ze : Math.min(Ze, Qe / Xe * 1.2)) * Math.max(.05, q?.bevel ?? 1),
					band: j === null || D ? void 0 : Ze * .35 * Math.max(.05, q?.bendDepth ?? 1),
					shadow: .12 * f(.55, 1, Ye) * Math.max(0, q?.shadow ?? 1) / nt,
					shadowSoftness: 34 * f(.6, 1, Ye) * Math.max(.05, q?.shadowSoftness ?? 1),
					shadowOffset: 22 * f(.5, 1, Ye) * Math.max(0, q?.shadowOffset ?? 1),
					shadowFlush: q?.shadowFlush,
					strength: nt,
					tune: q && {
						rim: q.rim,
						rimWidth: q.rimWidth,
						fresnel: q.fresnel,
						inner: q.inner,
						reflection: q.reflection,
						caustic: q.caustic,
						mirror: q.mirror,
						bendCurve: q.bendCurve,
						bendDepth: q.bendDepth,
						saturation: q.saturation,
						frostEdge: q.frostEdge
					},
					color: n(R[0], R[1], z),
					border: re ? n(re[0], re[1], z) : void 0,
					borderAlpha: C ? ie : void 0,
					borderWidth: C ? q?.borderWidth : void 0,
					outline: C && ae ? {
						...ae,
						width: Math.max(0, q?.outlineWidth ?? 1)
					} : void 0,
					surface: L,
					edgeClear: .2,
					cursorLight: q?.cursorLight ?? !0,
					pointerLight: !0,
					reflection: C ? {
						height: O,
						live: _,
						paint: (e, t) => {
							let n = m.getBoundingClientRect(), r = {
								left: n.left + (n.width - w) / 2 - Le,
								top: n.top + (n.height - E) / 2 - Be,
								width: w + 2 * Le + Ue,
								height: E + Be + ze
							};
							xe(e, (g ? m.closest(g) : null) ?? document.body, r, t, {
								skip: (e) => e === m || e.hasAttribute("data-glass-skip") || !!y && e.matches(y),
								onStale: Ke
							});
						}
					} : void 0,
					refraction: C ? {
						paint: (e) => {
							e.translate(Le, Be);
							let t = r(L), n = t !== H.fill;
							H.fill = t, e.fillStyle = t, e.fillRect(-Le, -Be, w + 2 * Le + Ue, E + Be + ze);
							let i = (g ? m.closest(g) : null) ?? document.body, a = m.getBoundingClientRect(), o = a.left + (a.width - w) / 2, s = a.top + (a.height - E) / 2, c = e.canvas, l = `${c.width}:${c.height}:${Math.round(o * 2)}:${Math.round(s * 2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`, u = performance.now();
							H.ctx ||= H.canvas.getContext("2d");
							let d = {
								left: o - Le,
								top: s - Be,
								right: o + w + Le,
								bottom: s + E + ze
							}, f = o - H.lx + scrollX - H.sx, p = s - H.ly + scrollY - H.sy, h = H.pinned.filter((e) => {
								let t = e.getBoundingClientRect();
								return t.width > 0 && t.height > 0 && t.right > d.left && t.left < d.right && t.bottom > d.top && t.top < d.bottom;
							}), b = scrollX === H.sx && scrollY === H.sy ? h.every((e) => H.painted.includes(e)) : H.rigid && !h.length && !H.pins.some((e) => e.right > f - Le && e.left < f + w + Le && e.bottom > p - Be && e.top < p + E + ze), x = !_ && b && H.size === `${c.width}:${c.height}` && Math.abs(f) < .05 && Math.abs(p) < .05, S = e.getTransform(), C = l !== H.key, T = !_ && H.ex + H.ey > 0 && b && S.a === H.a && S.d === H.d && f - Le > H.box.left - .05 && p - Be > H.box.top - .05 && f + w + Le < H.box.right + .05 && p + E + ze < H.box.bottom + .05, D = H.scrolled;
							H.scrolled = !1, H.near !== K.near && (H.near = K.near, H.stale = !0);
							let O = u - H.at > (_ ? 12 : 120), k = x && D, j = !!H.ctx && (H.stale || (T ? n : C && !x || O && !k));
							if (clearTimeout(H.timer), H.timer = 0, H.ctx && j) {
								H.stale = !1, H.key = l, H.at = u, H.size = `${c.width}:${c.height}`, H.lx = o, H.ly = s, H.sx = scrollX, H.sy = scrollY;
								let e = _ ? 0 : A, t = _ ? 0 : ee, n = Math.round(e * S.a), r = Math.round(t * S.d);
								H.ex = n, H.ey = r, H.a = S.a, H.d = S.d, H.e = S.e, H.f = S.f, H.box = {
									left: -Le - e,
									top: -Be - t,
									right: w + Le + e,
									bottom: E + ze + t
								};
								let a = {
									left: d.left - e,
									top: d.top - t,
									right: d.right + e,
									bottom: d.bottom + t
								};
								(H.canvas.width !== c.width + 2 * n || H.canvas.height !== c.height + 2 * r) && (H.canvas.width = c.width + 2 * n, H.canvas.height = c.height + 2 * r);
								let f = H.ctx;
								f.setTransform(1, 0, 0, 1, 0, 0), f.clearRect(0, 0, H.canvas.width, H.canvas.height), f.setTransform(S.a, S.b, S.c, S.d, S.e + n, S.f + r);
								let p = {
									pinned: [],
									touched: !1,
									loose: !1
								};
								be(f, i, {
									origin: {
										left: o,
										top: s
									},
									region: a,
									pinnedIn: d,
									skip: (e) => e === m || e.hasAttribute("data-glass-skip") || !!K.near?.includes(e) || !!y && e.matches(y),
									onStale: () => {
										H.stale = !0, K.dirty = !0, v.wake();
									},
									found: p
								}), H.pinned = p.pinned, H.rigid = !p.loose, H.painted = [], H.pins = [];
								for (let e of p.touched ? p.pinned : []) {
									let t = e.getBoundingClientRect();
									t.width > 0 && t.height > 0 && t.right > d.left && t.left < d.right && t.bottom > d.top && t.top < d.bottom && (H.painted.push(e), H.pins.push({
										left: t.left - o,
										top: t.top - s,
										right: t.right - o,
										bottom: t.bottom - s
									}));
								}
							}
							e.save(), e.setTransform(1, 0, 0, 1, 0, 0);
							let M = T && !j, N = M ? -Math.round(H.ex + H.a * f + H.e - S.e) : -H.ex, P = M ? -Math.round(H.ey + H.d * p + H.f - S.f) : -H.ey;
							e.drawImage(H.canvas, N, P), e.restore(), (M ? !x || !D && u - H.at > je.after : k && O && !j) && Pe((e) => H.timer = e, () => {
								H.stale = !0, K.repaint = !0, v.wake();
							});
							let F = `${c.width}:${c.height}:${N}:${P}`, te = F !== H.read;
							return H.read = F, M && te && (Ne = u), j || n || te;
						},
						refract: f(44, 37, Ye) * Math.max(0, q?.refraction ?? 1),
						magnify: Math.max(0, q?.magnify ?? 0),
						dispersion: Math.max(0, q?.dispersion ?? .12),
						blurCenter: Math.max(0, q?.clearBlur ?? .35),
						blurEdge: Math.max(0, q?.clearBlurEdge ?? 2.2),
						frost: u(oe ? q?.dark?.tint ?? et : et),
						blur: tt,
						blurMix: q?.frostMix,
						radial: q?.bendMode === "radial" ? .065 * Math.max(0, q?.refraction ?? 1) : void 0,
						bezel: Ae
					} : void 0,
					screenX: Je.left + Je.width / 2,
					screenY: Je.top + Je.height / 2,
					scale: Je.width / Math.max(w * le, .001)
				};
			},
			drawn: () => {
				V || (V = !0, m.dataset.glassReady = "");
			},
			lost: () => {
				delete m.dataset.glassReady, K.grow = 1;
			}
		}, Ge = () => m.matches(":disabled, [aria-disabled='true']"), Ke = () => {
			K.dirty = !0, v.wake();
		};
		P.current = Ke, ne.current = () => {
			S && !m.matches(":disabled") && (D && k.current === "merged" && pe.x >= Oe ? Me = !0 : Le(), Ke());
		}, F.current = () => {
			S && !m.matches(":disabled") && (B && (U.v += ke.x, de.v += ke.y), Se = Math.max(0, te.current ?? De), v.light(K), Ke());
		}, Ee.set(m, () => {
			v.light(K), Ke();
		});
		let qe = () => Ee.delete(m), Je = () => {
			S && !Ge() && (le = !0, v.wake());
		}, Ye = () => {
			le = !1, v.wake();
		}, Xe = (e) => {
			S && e.pointerType === "mouse" && !Ge() && (B = !0, Ke());
		}, Ze = () => {
			le = !1, B = !1, Ke();
		}, Qe = (b ? m.closest(b) : null) ?? m;
		Qe !== m && (K.pressArea = Qe), Qe.addEventListener("pointerdown", Je), Qe.addEventListener("pointerup", Ye), Qe.addEventListener("pointercancel", Ye), Qe.addEventListener("pointerenter", Xe), Qe.addEventListener("pointerleave", Ze);
		let $e = new IntersectionObserver(([e]) => {
			K.visible = e.isIntersecting, Ke();
		});
		$e.observe(m);
		let et = new ResizeObserver(Ke);
		et.observe(m), m.addEventListener("glass-measure", Ke);
		let tt = new MutationObserver(Ke);
		tt.observe(m, {
			childList: !0,
			attributes: !0,
			attributeFilter: [
				"class",
				"disabled",
				"aria-pressed",
				"aria-checked",
				"aria-selected",
				"aria-expanded",
				"data-state"
			]
		});
		let q = (e) => {
			let t = e.target instanceof Element ? e.target : null;
			if (!t) H.scrolled = !0;
			else if (t.contains(m)) H.stale = !0;
			else {
				let e = t.getBoundingClientRect(), n = p.getBoundingClientRect();
				if (!(e.right > n.left && e.left < n.right && e.bottom > n.top && e.top < n.bottom)) return;
			}
			K.repaint = !0, v.wake();
		};
		return C && addEventListener("scroll", q, {
			passive: !0,
			capture: !0
		}), v.add(K), () => {
			v.remove(K), clearTimeout(H.timer), h.clearRect(0, 0, p.width, p.height), $e.disconnect(), et.disconnect(), m.removeEventListener("glass-measure", Ke), tt.disconnect(), removeEventListener("scroll", q, { capture: !0 }), Qe.removeEventListener("pointerdown", Je), Qe.removeEventListener("pointerup", Ye), Qe.removeEventListener("pointercancel", Ye), Qe.removeEventListener("pointerenter", Xe), Qe.removeEventListener("pointerleave", Ze), delete m.dataset.glassReady, delete m.dataset.glassTone, m.style.removeProperty("--glass-bend");
			for (let e of W) for (let t of [
				"--glass-drop-x",
				"--glass-drop-size",
				"--glass-drop-out"
			]) e.el.style.removeProperty(t);
			p.style.scale = "", P.current = null, F.current = null, ne.current = null, qe();
		};
	}, [
		c,
		g,
		_,
		A,
		ee,
		M,
		y,
		b,
		x,
		S,
		T
	]), /* @__PURE__ */ (0, G.jsxs)(G.Fragment, { children: [/* @__PURE__ */ (0, G.jsx)(He, {}), /* @__PURE__ */ (0, G.jsx)("canvas", {
		ref: O,
		"aria-hidden": !0,
		style: {
			position: "absolute",
			zIndex: -1,
			maxWidth: "none",
			pointerEvents: "none",
			width: 0,
			height: 0
		}
	})] });
}
// src/components/liquid-glass/glass-lens.tsx
var We = 80, K = We * 1.35 / 120, Ge = .12, Ke = .35, qe = 100, Je = 80;
function Ye(e, t, n) {
	let r = getComputedStyle(e).borderTopLeftRadius;
	return r.endsWith("%") ? Math.min(t, n) * parseFloat(r) / 100 : parseFloat(r) || 0;
}
var Xe = /* @__PURE__ */ new WeakMap();
function Ze(e, t, n, r, i, a, o, s) {
	let c = Xe.get(t);
	c || Xe.set(t, c = /* @__PURE__ */ new Map());
	let l = c.get(n);
	if (!l) {
		let e = t.cloneNode(!0);
		e.removeAttribute("class"), e.setAttribute("xmlns", "http://www.w3.org/2000/svg"), e.setAttribute("width", String(a)), e.setAttribute("height", String(o)), e.style.color = n, l = new Image(), l.onload = s, l.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(e))}`, c.set(n, l);
	}
	l.complete && l.naturalWidth && e.drawImage(l, r, i, a, o);
}
var Qe = (e) => !!e && e !== "transparent" && !/rgba\(.*,\s*0\)$/.test(e) && !/\/\s*0\)$/.test(e);
function $e(e, t, n, r, i, a) {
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
			Ze(e, n, i(l.color), d, f, u.width, u.height, a), Ze(t, n, r, d, f, u.width, u.height, a);
		} else {
			if (l.display !== "contents" && u.width > 1 && u.height > 1) {
				let t = Math.min(parseFloat(l.borderTopLeftRadius) || 0, u.width / 2, u.height / 2);
				Qe(l.backgroundColor) && (e.beginPath(), e.roundRect(d, f, u.width, u.height, t), e.fillStyle = l.backgroundColor, e.fill());
				let n = parseFloat(l.borderTopWidth) || 0;
				n > 0 && l.borderTopStyle !== "none" && Qe(l.borderTopColor) && (e.beginPath(), e.roundRect(d + n / 2, f + n / 2, u.width - n, u.height - n, Math.max(0, t - n / 2)), e.lineWidth = n, e.strokeStyle = l.borderTopColor, e.stroke());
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
function et({ value: t, disabled: n = !1 }) {
	let r = (0, j.useRef)(null), a = (0, j.useRef)(null);
	return (0, j.useEffect)(() => {
		let t = r.current, c = t?.parentElement, l = t?.getContext("2d"), d = n ? null : o();
		if (!t || !c || !l || !d) return;
		let p = window.matchMedia("(prefers-reduced-motion: reduce)"), m = null, h = !1, g = !1, _ = -1, v = !1, y = null, b = null, x = !1, S = !1, C = 0, w = 0, T = null, E = [
			0,
			0,
			0
		], D = [
			1,
			1,
			1
		], O = "white", k = [
			1,
			1,
			1
		], A = (e) => {
			let [t, n, r] = e.map((e) => e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4);
			return .2126 * t + .7152 * n + .0722 * r;
		}, j = (e) => {
			let t = d.resolveColor(e), n = A([
				0,
				1,
				2
			].map((e) => f(k[e], t[e], t[3]))), r = A(k);
			return (Math.max(n, r) + .05) / (Math.min(n, r) + .05);
		}, ee = (e) => j(O) >= j(e) ? O : e, M = {
			x: 0,
			v: 0
		}, N = {
			x: 0,
			v: 0
		}, P = {
			x: 0,
			v: 0
		}, F = {
			x: 0,
			v: 0
		}, te = {
			x: 0,
			v: 0
		}, ne = {
			x: 0,
			v: 0
		}, I = {
			x: 1,
			v: 0
		}, L = (e) => {
			M.x = e.x, N.x = e.y, P.x = e.w, F.x = e.h, te.x = e.r ?? Math.min(e.w, e.h) / 2, M.v = N.v = P.v = F.v = te.v = 0;
		}, R = () => [...c.querySelectorAll("[role=\"radio\"], [role=\"tab\"]")].map((e) => {
			let t = c.getBoundingClientRect(), n = e.getBoundingClientRect();
			return {
				el: e,
				x: n.left - t.left + n.width / 2,
				y: n.top - t.top + n.height / 2,
				w: n.width,
				h: n.height
			};
		}), re = (e, t) => {
			let n = null, r = 1e400;
			for (let i of R()) {
				let a = Math.abs(i.x - e) + Math.abs(i.y - t) * 4;
				a < r && (r = a, n = i);
			}
			return n;
		}, ie = () => {
			h = !1, ne.x = ne.v = 0, x = S = !1, I.x = 1, I.v = 0, T?.cancel(), T = null, m && L(m), delete c.dataset.glassMoving, delete c.dataset.glassTraveling, z.dirty = !0, setTimeout(() => {
				let e = c.querySelector("[data-glass-highlight]")?.parentElement;
				!h && e && (O = getComputedStyle(e).color);
			}, 400);
		}, ae = !1, oe = () => {
			!h && m && (L(m), h = !0);
		}, z = {
			canvas: t,
			ctx: l,
			dirty: !1,
			visible: !1,
			step: (t, n) => {
				if (!h || !m) return !1;
				if (n) return ie(), !1;
				let r = m;
				if (y !== null) {
					let e = R(), t = re(y, b ?? N.x);
					if (t && e.length) {
						let n = e.map((e) => e.x);
						r = {
							x: u(y, Math.min(...n), Math.max(...n)),
							y: t.y,
							w: t.w,
							h: t.h,
							r: m.r
						};
					}
				} else x && (r = {
					x: M.x,
					y: N.x,
					w: P.x,
					h: F.x,
					r: m.r
				});
				let i = y === null ? e.slide : e.drag, a = s(M, r.x, i, t), o = s(N, r.y, i, t), l = s(P, r.w, i, t), f = s(F, r.h, i, t), p = r.r !== null && s(te, r.r, i, t), _ = y === null && Math.hypot(M.x - r.x, N.x - r.y) > m.w * .06;
				!ae || _ || g || x || S || d.light(z, { brief: !0 }), ae = _;
				let v = g || _ || x;
				!v || S ? delete c.dataset.glassTraveling : "glassMoving" in c.dataset && (c.dataset.glassTraveling = "");
				let C = s(ne, +!!v, e.press, t), w = s(I, +!S, e.press, t);
				if (S && I.x < .02) return ie(), !1;
				let T = a || o || l || f || C || p || w;
				return T || g || x || d.lit(z) || ie(), T;
			},
			lens: () => {
				if (!h || !m) return null;
				let e = u(I.x, 0, 1.15);
				if (e < .02) return null;
				let n = u(ne.x, -.12, 1.15), r = u(ne.x), i = 1 - r, a = Math.max(m.h, F.x), o = Math.round(a * .3 + 6), s = Math.round(a * 1.1 + 8), l = c.getBoundingClientRect(), p = F.x / We * e, g = 1 + Ke * n, _ = P.x / 2 * (1 + Ge * n) * e, v = F.x / 2 * g * e, y = f(We * .42, 62 * K, r), b = m.r === null, x = b ? 999 : Math.min(te.x * g * e, _, v);
				return {
					left: -16,
					top: -o,
					width: c.offsetWidth + 32,
					height: c.offsetHeight + o + s,
					unit: p,
					cx: 16 + M.x,
					cy: o + N.x,
					hx: _,
					hy: v,
					radius: x,
					bodyX: 0,
					bevel: b ? y : Math.min(y, x / p * 1.2),
					band: b ? void 0 : y * .35,
					shadow: .12 * f(.55, 1, r),
					shadowSoftness: 34 * K * f(.6, 1, r),
					shadowOffset: 22 * K * f(.5, 1, r),
					strength: r,
					color: E,
					surface: D,
					edgeClear: 0,
					refraction: {
						paint: (e, t) => {
							e.translate(16, o), t.translate(16, o), $e(e, t, c, O, ee, () => {
								z.dirty = !0, d.wake();
							});
						},
						refract: f(6, 37, r) * K * f(.06, 1, r),
						magnify: .12 * r,
						dispersion: .12 * r,
						blurCenter: f(.35, 4, i),
						blurEdge: f(2.2, 4, i),
						frost: i
					},
					cursorLight: !0,
					pointerLight: !0,
					reflection: {
						height: a,
						paint: (e, n) => {
							xe(e, document.body, {
								left: l.left - 16,
								top: l.top - o,
								width: c.offsetWidth + 32,
								height: c.offsetHeight + o + s
							}, n, {
								skip: (e) => e === t || e.hasAttribute("data-glass-skip"),
								onStale: () => {
									z.dirty = !0, d.wake();
								}
							});
						}
					},
					screenX: l.left + M.x,
					screenY: l.top + N.x
				};
			},
			drawn: () => {
				!h || "glassMoving" in c.dataset || (c.dataset.glassMoving = "", c.dataset.glassTraveling = "");
			},
			lost: () => {
				clearTimeout(C), clearTimeout(w), g = !1, _ = -1, y = b = null, ie();
			}
		}, se = () => {
			let e = c.querySelector("[data-glass-highlight]"), t = e?.parentElement;
			if (!e || !t) return null;
			let n = c.getBoundingClientRect(), r = t.getBoundingClientRect();
			if (r.width < 2 || r.height < 2) return null;
			let a = d.resolveColor(getComputedStyle(e).backgroundColor);
			E = [
				a[0],
				a[1],
				a[2]
			];
			let o = d.resolveColor(i(c.parentElement));
			D = [
				o[0],
				o[1],
				o[2]
			];
			let s = d.resolveColor(getComputedStyle(c).backgroundColor);
			k = [
				f(o[0], s[0], s[3]),
				f(o[1], s[1], s[3]),
				f(o[2], s[2], s[3])
			];
			let l = getComputedStyle(t);
			h || (O = l.color);
			let u = Ye(e, r.width, r.height);
			(l.overflowX !== "visible" || l.overflowY !== "visible") && (u = Math.max(u, Ye(t, r.width, r.height)));
			let p = r.width, m = r.height;
			return {
				x: r.left - n.left + p / 2,
				y: r.top - n.top + m / 2,
				w: p,
				h: m,
				r: u >= Math.min(p, m) / 2 - .5 ? null : u
			};
		}, ce = (e) => {
			let t = O, n = m, r = se();
			r && n && Math.abs(r.x - n.x) < .5 && Math.abs(r.y - n.y) < .5 && Math.abs(r.w - n.w) < .5 && Math.abs(r.h - n.h) < .5 && r.r === n.r || (x && (x = S = !1, clearTimeout(w), T?.cancel(), T = null), !e || v || !r || !n || !z.visible || p.matches ? (m = r, h && !g && ie()) : (O = t, oe(), m = r, d.wake()));
		};
		a.current = ce, ce(!1);
		let le = 0, B = 0, V = !1, H = (e) => e.clientX - c.getBoundingClientRect().left, ue = () => {
			if (C = 0, !g || h || !m || !z.visible) return;
			let e = y ?? le, t = re(e, B);
			if (!t) return;
			let n = R().map((e) => e.x);
			L({
				x: u(e, Math.min(...n), Math.max(...n)),
				y: t.y,
				w: t.w,
				h: t.h,
				r: m.r
			}), I.x = I.v = 0, ne.x = 1, ne.v = 0, x = h = !0, y = e, b = B;
			let r = c.querySelector("[data-glass-highlight]");
			T = r?.animate([{ opacity: getComputedStyle(r).opacity }, { opacity: 0 }], {
				duration: 140,
				easing: "ease-out",
				fill: "both"
			}) ?? null, d.wake();
		}, U = () => {
			w = 0, x && !g && (S = !0, T?.reverse(), d.wake());
		}, de = (e) => {
			if (e.pointerId !== _) return;
			let t = H(e);
			!V && Math.abs(t - le) < 4 || (V = !0, y = t, C && (clearTimeout(C), ue()), d.wake());
		}, fe = (e) => {
			if (e.pointerId === _) {
				if (_ = -1, removeEventListener("pointermove", de), removeEventListener("pointerup", fe), removeEventListener("pointercancel", fe), clearTimeout(C), C = 0, g = !1, V && y !== null && e.type === "pointerup") {
					let e = re(y, b ?? N.x);
					e && !e.el.querySelector("[data-glass-highlight]") ? (e.el.dispatchEvent(new MouseEvent("mousedown", {
						bubbles: !0,
						cancelable: !0,
						button: 0
					})), e.el.click()) : x = !1;
				}
				x && (e.type === "pointercancel" ? U() : w = window.setTimeout(U, Je)), y = b = null, d.wake();
			}
		}, pe = (e) => {
			if (v = !1, e.button !== 0 || _ !== -1 || p.matches || !m || !z.visible) return;
			let t = e.target instanceof Element ? e.target.closest("[role=\"radio\"], [role=\"tab\"]") : null;
			t && (clearTimeout(C), clearTimeout(w), S && ie(), g = !0, _ = e.pointerId, V = !1, le = H(e), B = e.clientY - c.getBoundingClientRect().top, !h && !t.querySelector("[data-glass-highlight]") && !t.matches(":disabled, [aria-disabled=\"true\"], [data-disabled]") ? C = window.setTimeout(ue, qe) : oe(), addEventListener("pointermove", de), addEventListener("pointerup", fe), addEventListener("pointercancel", fe), d.wake());
		}, W = () => {
			v = !0;
		};
		c.addEventListener("pointerdown", pe), c.addEventListener("keydown", W, { capture: !0 });
		let me = c.style.touchAction;
		c.style.touchAction = "pan-y";
		let he = new IntersectionObserver(([e]) => {
			z.visible = e.isIntersecting;
		});
		he.observe(c);
		let ge = new ResizeObserver(() => {
			h || ce(!1);
		});
		return ge.observe(c), d.add(z), () => {
			d.remove(z), l.clearRect(0, 0, t.width, t.height), he.disconnect(), ge.disconnect(), c.removeEventListener("pointerdown", pe), c.removeEventListener("keydown", W, { capture: !0 }), removeEventListener("pointermove", de), removeEventListener("pointerup", fe), removeEventListener("pointercancel", fe), clearTimeout(C), clearTimeout(w), T?.cancel(), c.style.touchAction = me, a.current = null, delete c.dataset.glassMoving, delete c.dataset.glassTraveling;
		};
	}, [n]), (0, j.useEffect)(() => {
		a.current?.(!0);
	}, [t]), /* @__PURE__ */ (0, G.jsxs)(G.Fragment, { children: [/* @__PURE__ */ (0, G.jsx)(He, {}), /* @__PURE__ */ (0, G.jsx)("canvas", {
		ref: r,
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
// node_modules/@ui-sdk/core/dist/foundation/kernel/order.js
var tt = 4, q = (e, t) => !!(e.compareDocumentPosition(t) & tt), nt = (e, t) => q(e, t) ? -1 : 1, rt = 16, it = 32;
function at(e) {
	let t = e.length < rt ? null : e[0].el.parentNode;
	for (; t && !e.every(({ el: e }) => t.contains(e));) t = t.parentNode;
	if (t) {
		let n = new Map(e.map((e) => [e.el, e])), r = [], i = e[0].el.ownerDocument.createTreeWalker(t, 1), a = e.length * it;
		for (let o = t; o && a--; o = i.nextNode()) {
			let t = n.get(o);
			if (t && r.push(t) === e.length) return r;
		}
	}
	return e.sort((e, t) => nt(e.el, t.el));
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/trusted.js
var ot = (e) => e.isTrusted;
// node_modules/@ui-sdk/core/dist/foundation/forms/value.js
function st(e, t) {
	setTimeout(() => {
		e.defaultPrevented || t();
	});
}
var ct = /* @__PURE__ */ new Set();
function lt(e) {
	for (let t = e; t; t = t.parentElement) if (ct.has(t)) return !0;
	return !1;
}
function ut(e, t) {
	return e !== void 0 && t === void 0;
}
// node_modules/@ui-sdk/core/dist/foundation/forms/form.js
var dt = /* @__PURE__ */ new WeakMap();
function ft(e) {
	return e ? dt.get(e)?.internals : void 0;
}
var pt = /* @__PURE__ */ new Map();
function mt(e) {
	if (typeof document > "u") return "";
	if (!pt.has(e)) {
		let t = e === "select" ? document.createElement("select") : Object.assign(document.createElement("input"), { type: e });
		t.name = "message", t.required = !0, pt.set(e, t.validationMessage);
	}
	return pt.get(e);
}
var ht = /* @__PURE__ */ new Set([
	"text",
	"search",
	"url",
	"tel",
	"email",
	"password",
	"date",
	"month",
	"week",
	"time",
	"datetime-local",
	"number"
]), gt = /* @__PURE__ */ new WeakSet(), _t = (e) => Array.from(e.getRootNode().querySelectorAll("button, input[type=submit], input[type=image]")).find((t) => t.form === e && (t.type === "submit" || t.type === "image")), vt = (e) => e.filter((e) => e instanceof HTMLInputElement && ht.has(e.type));
function yt(e) {
	if (!e) return;
	let t = _t(e);
	t ? t.disabled || t.click() : vt(Array.from(e.elements)).filter((e) => !gt.has(e)).length <= 1 && e.requestSubmit();
}
function bt(e, t = ["input", "change"]) {
	e && !lt(e) && queueMicrotask(() => {
		e.isConnected && (t.includes("input") && e.dispatchEvent(new Event("input", {
			bubbles: !0,
			composed: !0
		})), t.includes("change") && e.dispatchEvent(new Event("change", { bubbles: !0 })));
	});
}
function xt(e) {
	for (let t = e.parentElement; t; t = t.parentElement) if (t instanceof HTMLFieldSetElement && t.disabled && !t.querySelector(":scope > legend")?.contains(e)) return !0;
	return !1;
}
var St = "position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;opacity:0;pointer-events:none";
function Ct(e, t) {
	let n = [], r = (n) => {
		n.target === e.form && st(n, () => {
			t.reset(), t.write();
		});
	};
	e.ownerDocument.addEventListener("reset", r, !0), n.push(() => e.ownerDocument.removeEventListener("reset", r, !0));
	let i = () => t.focus();
	return e.addEventListener("focus", i), n.push(() => e.removeEventListener("focus", i)), n.push(Tt(e, t.disabled)), () => n.forEach((e) => e());
}
var wt = /* @__PURE__ */ new WeakMap();
function Tt(e, t) {
	let n, r, i = !0, a = () => {
		if (r) {
			r.disconnect();
			for (let t = e.parentElement; t?.closest("fieldset"); t = t.parentElement) r.observe(t, {
				childList: !0,
				attributeFilter: ["disabled"]
			});
		}
		let i = xt(e);
		i !== n && t(n = i);
	}, o = () => {
		i && (typeof MutationObserver < "u" && (r = new MutationObserver(a)), a(), wt.set(e, a));
	};
	return e.isConnected ? o() : queueMicrotask(o), () => {
		i = !1, r?.disconnect(), wt.delete(e);
	};
}
var Et = (e) => e.disabled || e.formDisabled, Dt = (e, t) => Tt(e, (e) => t.set({ formDisabled: e }));
function Ot(e, t) {
	let n = () => {
		let n = t.checked();
		e.checked !== n && (e.checked = n);
		let r = t.indeterminate?.() ?? !1;
		e.indeterminate !== r && (e.indeterminate = r);
	};
	n();
	let r = [t.subscribe(n), Ct(e, {
		...t,
		write: n
	})], i = (e) => {
		let n = t.control?.();
		n && !jt(n) && (e.preventDefault(), t.focus(), t.activate?.(e));
	};
	return e.addEventListener("click", i), r.push(() => e.removeEventListener("click", i)), queueMicrotask(() => {
		let n = t.control?.();
		n && !jt(n) && r.push(Nt(n, () => Mt(e)));
	}), () => r.forEach((e) => e());
}
function kt(e, t) {
	let n = dt.get(e);
	return n ? n.bind(e, n.internals, t) : () => {};
}
var At = 0;
function jt(e) {
	return e instanceof HTMLButtonElement || e instanceof HTMLInputElement || e instanceof HTMLSelectElement || e instanceof HTMLTextAreaElement || e instanceof HTMLMeterElement || e instanceof HTMLOutputElement || e instanceof HTMLProgressElement || dt.has(e);
}
function Mt(e) {
	let t = [], n = e.closest("label");
	return n?.control === e && t.push(n), e.id && e.getRootNode().querySelectorAll(`label[for="${CSS.escape(e.id)}"]`).forEach((r) => {
		r !== n && r.control === e && t.push(r);
	}), t.sort(nt);
}
function Nt(e, t, n = e) {
	let r, i = () => {
		let n = e.getAttribute("aria-labelledby");
		if (e.hasAttribute("aria-label") || n !== null && n !== r) return;
		let i = t();
		for (let e of i) e.id ||= `ui-sdk-label-${++At}`;
		let a = i.map((e) => e.id).join(" ");
		a ? (r = a, n !== a && e.setAttribute("aria-labelledby", a)) : (r !== void 0 && e.removeAttribute("aria-labelledby"), r = void 0);
	};
	return queueMicrotask(i), n.addEventListener("focusin", i), () => n.removeEventListener("focusin", i);
}
function Pt(e) {
	e();
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/details.js
var Ft = /* @__PURE__ */ new Set([
	"image-load",
	"image-error",
	"imperative",
	"item-removed",
	"unmount",
	"reset",
	"restore",
	"timeout",
	"resize",
	"page-hide"
]), It;
function J(e, t) {
	if (It === "agent") return It;
	if (Ft.has(e)) return "programmatic";
	if (t) {
		let e = t();
		return e === "programmatic" && It ? It : e;
	}
	return It ?? "programmatic";
}
function Lt(e, t) {
	let n = It;
	It = e;
	try {
		return t();
	} finally {
		It = n;
	}
}
function Rt(e, t, n = !0) {
	if (!n) return {
		...e,
		source: t
	};
	let r = !1;
	return {
		...e,
		source: t,
		cancel: () => {
			r = !0;
		},
		get canceled() {
			return r;
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/action.js
var zt = "Loading", Bt = 1e3, Vt = /* @__PURE__ */ new WeakSet(), Ht = (e) => !!e && typeof e.then == "function" && !Vt.has(e), Ut = /* @__PURE__ */ Symbol("canceled action");
function Wt(e, t, n) {
	let r = (e) => {
		n.failed(e);
	}, i = () => Lt(t, n.done), a;
	try {
		a = e({ source: t });
	} catch (e) {
		return r(e);
	}
	if (a !== Ut) {
		if (!Ht(a)) return i();
		n.pending(!0), a.then(() => {
			n.pending(!1), i();
		}, (e) => {
			n.pending(!1), r(e);
		});
	}
}
function Gt(e, t) {
	let n = () => {
		let t = e.options().pendingAnnouncement ?? zt;
		Promise.resolve().then(() => ia).then(({ announce: e }) => i && e(t), () => {});
	}, r, i = !1, a = e.store.subscribe(() => {
		let e = t();
		e !== i && (i = e, clearTimeout(r), e && (r = setTimeout(n, Bt)));
	});
	e.onDestroy(() => {
		i = !1, clearTimeout(r), a();
	});
}
// node_modules/@ui-sdk/core/dist/foundation/platform/button.js
function Kt(e) {
	return e.tagName === "BUTTON" ? "button" : e.matches("a[href]") ? "link" : "other";
}
function qt(e) {
	return {
		role: (t, n) => e(t, n) === "other" ? "button" : void 0,
		roles: ["button"]
	};
}
function Jt(e, t) {
	let n = e === "button", r = e === "unknown", i = n || r, a = t.disabled && !t.focusable, o = a && !i ? "-1" : e === "other" ? "0" : void 0;
	return {
		type: i ? t.type : void 0,
		disabled: i && a ? "" : void 0,
		"aria-disabled": t.disabled && (r || !(n && a)) ? "true" : void 0,
		tabindex: t.tabindex ?? o
	};
}
function Yt(e, t) {
	ot(e) ? Lt("keyboard", () => t.click()) : t.click();
}
function Xt(e, t) {
	e.target === t && Kt(t) === "other" && (e.key === "Enter" ? (e.preventDefault(), e.repeat || Yt(e, t)) : e.key === " " && e.preventDefault());
}
function Zt(e, t) {
	e.target === t && e.key === " " && Kt(t) === "other" && Yt(e, t);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/keep.js
var Qt = /* @__PURE__ */ new WeakMap(), $t, en = !1, tn = 0;
function nn(e) {
	tn++;
	try {
		e();
	} finally {
		tn--;
	}
}
function rn(e) {
	let t = $t, n = { starts: [] };
	$t = n;
	let r;
	try {
		r = e();
	} finally {
		$t = t;
	}
	return Qt.set(r, n), t ? t.starts.push(() => (cn(r), () => ln(r))) : !en && typeof document < "u" && cn(r), r;
}
function an(e) {
	let t = en;
	en = !0;
	try {
		return e();
	} finally {
		en = t;
	}
}
function on(e) {
	$t && $t.starts.push(e);
}
function sn(e, t) {
	let n = $t, r = { starts: [] };
	$t = r;
	try {
		t();
	} finally {
		$t = n;
	}
	let i = Qt.get(e);
	if (i) {
		i.starts.push(...r.starts);
		for (let e of i.stops ? r.starts : []) {
			let t = e();
			t && i.stops.push(t);
		}
	}
}
function cn(e) {
	let t = Qt.get(e);
	if (!t || t.stops) return;
	let n = t.stops = [];
	for (let e of t.starts) {
		let t = e();
		t && n.push(t);
	}
}
function ln(e) {
	let t = Qt.get(e), n = t?.stops;
	n && (t.stops = void 0, n.forEach((e) => e()));
}
function un(e) {
	ln(e), Qt.delete(e);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/controller.js
var dn = /* @__PURE__ */ Symbol.for("ui-sdk.controller.attach"), fn = /* @__PURE__ */ Symbol.for("ui-sdk.controller.detach");
function pn(e, t) {
	e?.[dn]?.(t);
}
function mn(e, t) {
	e?.[fn]?.(t);
}
function hn(e, t) {
	let n = e.options().controller, r = !1;
	on(() => (r = !0, pn(n, t), () => {
		r = !1, mn(n, t);
	})), e.onOptions(({ controller: e }) => {
		e !== n && (mn(n, t), n = e, r && pn(e, t));
	});
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/derive.js
var gn = /* @__PURE__ */ new WeakMap();
function _n(e, t, n, r) {
	let i = gn.get(e);
	if (!i) return n;
	let a = n ?? {};
	for (let o of i) {
		if (!n && o.from === "state") continue;
		let i = {
			...r,
			...a
		}, s = o.from === "state" ? e.view(i, () => o.derive(i)) : o.derive(a, r, t);
		a = { ...a };
		for (let e of o.keys) s && e in s ? a[e] = s[e] : o.from === "state" && (a[e] = i[e]);
	}
	return n || Object.keys(a).length ? a : void 0;
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/after-bind.js
var vn = /* @__PURE__ */ new Set();
function yn(e) {
	vn.add(e), queueMicrotask(() => {
		vn.delete(e) && e();
	});
}
function bn() {
	for (let e of vn) vn.delete(e), e();
}
// node_modules/@ui-sdk/core/dist/foundation/platform/style.js
var xn = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.styles@1")] ??= /* @__PURE__ */ new WeakMap(), Sn = /* @__PURE__ */ new WeakMap();
function Cn(e) {
	if (Sn.has(e)) return Sn.get(e);
	let t;
	for (let n = e; n && !t; n = n.defaultView?.frameElement?.ownerDocument) t = n.head?.querySelector("meta[property=\"csp-nonce\"]");
	let n = t ? t.nonce || t.getAttribute("nonce") || "" : null;
	return Sn.set(e, n), n;
}
function wn(e, t, n) {
	if (!e.head) return;
	let r = e.defaultView;
	Cn(e) === "" && r && "adoptedStyleSheets" in e ? Dn(e, r, t, n) : En(e, t, n);
}
var Tn = /* @__PURE__ */ new WeakMap();
function En(e, t, n) {
	let r = e.getElementById(t);
	if (r) {
		if (Tn.get(r) === n) return;
		r.textContent !== n && (r.textContent = n), Tn.set(r, n);
		return;
	}
	let i = e.createElement("style");
	i.id = t;
	let a = Cn(e);
	a && (i.nonce = a), i.textContent = n, Tn.set(i, n);
	let o = e.head.querySelectorAll(":scope > style[id^=\"ui-sdk-\"]");
	o.length ? o[o.length - 1].after(i) : e.head.prepend(i);
}
function Dn(e, t, n, r) {
	let i = xn().get(e);
	i || xn().set(e, i = /* @__PURE__ */ new Map());
	let a = i.get(n);
	a || i.set(n, a = {
		sheet: new t.CSSStyleSheet(),
		css: ""
	}), a.css !== r && (a.sheet.replaceSync(r), a.css = r), e.adoptedStyleSheets.includes(a.sheet) || (e.adoptedStyleSheets = [...e.adoptedStyleSheets, a.sheet]);
}
function On(e) {
	wn(e, "ui-sdk-hidden", "@layer ui-sdk { :where([data-slot][hidden]:not([hidden=\"until-found\"])) { display: none !important } }");
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/events.js
function kn(e, t, n, r) {
	return e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r);
}
function An(e) {
	let t = "nativeEvent" in e ? e.nativeEvent : e;
	return t.isComposing === !0 || t.keyCode === 229;
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/store.js
var jn = /* @__PURE__ */ new WeakSet();
function Mn(e, t) {
	return Object.is(e, t) ? !0 : !Array.isArray(e) || !Array.isArray(t) || e.length !== t.length || jn.has(e) || jn.has(t) ? !1 : e.every((e, n) => Object.is(e, t[n]));
}
var Nn = (e) => {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
};
function Pn(e, t) {
	return Fn(e, t, void 0);
}
function Fn(e, t, n) {
	if (Object.is(e, t)) return !0;
	let r = Array.isArray(e) && Array.isArray(t);
	if (!r && !(Nn(e) && Nn(t))) return !1;
	if (n) {
		for (let r = 0; r < n.length; r += 2) if (n[r] === e && n[r + 1] === t) return !0;
	}
	let i = n ?? [];
	i.push(e, t);
	try {
		if (r) {
			let n = e, r = t;
			if (n.length !== r.length || jn.has(n) || jn.has(r)) return !1;
			for (let e = 0; e < n.length; e++) if (!Fn(n[e], r[e], i)) return !1;
			return !0;
		}
		let n = e, a = t, o = Object.keys(n);
		if (o.length !== Object.keys(a).length) return !1;
		for (let e of o) if (!(e in a) || !Fn(n[e], a[e], i)) return !1;
		return !0;
	} finally {
		i.length -= 2;
	}
}
function In(e, t) {
	let n = e, r = 0, i = 0, a, o, s = !1, c, l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map(), d, f = {
		get() {
			return c ?? p();
		},
		set(e, r = !1) {
			if (a && !r && !s) {
				let t = p();
				if (t !== n) {
					let n = { ...t };
					for (let t in e) delete n[t];
					f.set(n, !0);
				}
			}
			let i = [];
			for (let t in e) Mn(n[t], e[t]) || i.push(t);
			if (!i.length) return;
			let o = n;
			n = {
				...n,
				...e
			}, m(i, o, i.every((e) => t.includes(e)), r);
		},
		subscribe(e) {
			return l.add(e), () => {
				l.delete(e);
			};
		},
		setFanout(e) {
			d = e;
		},
		follow(e) {
			a = e;
		},
		view(e, t) {
			let n = c;
			c = e;
			try {
				return t();
			} finally {
				c = n;
			}
		}
	};
	function p() {
		if (!a || s) return n;
		s = !0;
		let e;
		try {
			e = a(n);
		} finally {
			s = !1;
		}
		if (!e) return n;
		if (o?.state === n && o.over === e) return o.result;
		let t = n;
		for (let r in e) if (!Mn(n[r], e[r])) {
			t = {
				...n,
				...e
			};
			break;
		}
		return o = {
			state: n,
			over: e,
			result: t
		}, t;
	}
	function m(e, t, n, a) {
		n || r++, a || i++;
		let o = (t) => t(n, a, e);
		l.forEach(o);
		for (let [t, n] of u) (!e.length || e.some((e) => !Object.hasOwn(t, e))) && n.forEach(o);
		d?.(e, t, o);
	}
	return Ln.set(f, {
		state: () => n,
		renders: () => r,
		writes: () => i,
		touch: () => m([], n, !1, !1),
		skipping: u
	}), f;
}
var Ln = /* @__PURE__ */ new WeakMap();
function Rn(e, t, n) {
	return zn(Ln.get(e).skipping, t, n);
}
function zn(e, t, n) {
	let r = e.get(t);
	return r || e.set(t, r = /* @__PURE__ */ new Set()), r.add(n), () => {
		r.delete(n), !r.size && e.get(t) === r && e.delete(t);
	};
}
var Bn = (e) => Ln.get(e).state(), Vn = (e) => Ln.get(e).renders(), Hn = (e, t) => {
	Ln.set(e, Ln.get(t));
}, Un = (e) => Ln.get(e).touch(), Wn = (e) => e.owner, Gn = (e) => Wn(e).slots[e.slot], Kn = (e, t) => ({
	id: e.id,
	key: e.key,
	props: t,
	api: e.api
}), qn = (e, t = e.props) => ({
	el: e.el,
	id: e.id,
	key: e.key,
	props: t,
	store: e.store,
	api: e.api
});
function Jn(e) {
	let { parts: t } = e.owner, n = `${e.slot}:${e.key}`;
	t.has(n) || t.set(n, e), e.leases++;
	let r = !0;
	return () => {
		if (!r || (r = !1, --e.leases)) return;
		let { owner: t } = e;
		t.released.length || queueMicrotask(() => Xn(t)), t.released.push(e);
	};
}
function Yn(e) {
	let { owner: t } = e;
	t.released.length || queueMicrotask(() => Xn(t)), t.released.push(e);
}
function Xn(e) {
	for (let t of e.released) {
		let n = `${t.slot}:${t.key}`;
		!t.leases && e.parts.get(n) === t && e.parts.delete(n);
	}
	e.released = [];
}
function Zn(e, t = e.props, n = e.store.get()) {
	let r = Gn(e), i = Kn(e, t), a = r.attrs?.(n, i), o = r.role, s = typeof o == "function" ? o(n, i) : o, { name: c } = Wn(e), l = {
		"data-slot": e.slot === "root" ? c : `${c}-${e.slot}`,
		...o === void 0 ? void 0 : { role: s },
		...a
	};
	return o !== void 0 && (l.role = s), gr(e, l);
}
var Qn = /* @__PURE__ */ new Set([
	"aria-label",
	"aria-labelledby",
	"aria-description",
	"title",
	"autocomplete",
	"autocapitalize",
	"autocorrect",
	"spellcheck",
	"inputmode",
	"enterkeyhint"
]);
function $n(e, t) {
	let n;
	for (let r in e) e[r] !== void 0 && Qn.has(r) && t(r) && ((n ??= { ...e })[r] = void 0);
	return n ?? e;
}
var er = (e) => typeof e == "string" && e.split(/\s+/).every((e) => e.startsWith("ui-sdk-"));
function tr(e, t = e.props, n = e.store.get()) {
	return Gn(e).state?.(n, Kn(e, t)) ?? {};
}
function nr(e, t = e.props, n = e.store.get()) {
	return Gn(e).present?.(n, Kn(e, t)) ?? !0;
}
var rr = (e) => Gn(e).direct?.names, ir = (e, t = e.props) => Gn(e).selects?.selection(e, t) ?? "", ar = {};
function or(e, t, n = e.props) {
	let r = Gn(e).selects, i = [Jn(e), r ? r.subscribe(e, t, n) : Rn(e.store, ar, t)];
	return () => i.forEach((e) => e());
}
function sr(e) {
	let { on: t, press: n } = Gn(e), r = {};
	for (let n in t) {
		let i = t[n];
		r[n] = (t) => {
			t.defaultPrevented || wr(t) || (Wn(e).sleeping?.wake(), i(t, qn(e)));
		};
	}
	return typeof n == "function" && !r.click && (r.click = (t) => {
		t.defaultPrevented || (Wn(e).sleeping?.wake(), n(qn(e), t));
	}), r;
}
function cr(e, t) {
	e.props !== t && (e.props = t, lr(e));
}
function lr(e) {
	e.propsListeners?.forEach((e) => e());
}
var ur = /* @__PURE__ */ new WeakMap();
function dr(e) {
	let t = Gn(e), n = ur.get(t);
	return n === void 0 && (n = !!t.attrs && "hidden" in t.attrs(e.store.get(), Kn(e, e.props)), ur.set(t, n)), n;
}
function fr(e, t, n = { by: "core" }) {
	let r = e, { parts: i } = r.owner, a = `${e.slot}:${e.key}`;
	!e.el && (i.get(a) ?? r) === r && (i.delete(a), i.set(a, r));
	let o = {};
	e.el = t, r.binding = o;
	let s = [Jn(r)];
	dr(e) && On(t.ownerDocument);
	for (let [r, i] of Object.entries(sr(e))) (n.by === "core" || n.attaches !== "all" && !n.attaches.includes(r)) && s.push(kn(t, r, i));
	let c = Gn(e);
	c.live && s.push(c.live.attach(e, t)), n.by === "framework" && c.direct && s.push(c.direct.attach(e, t));
	let l = c.asleep?.(t, e);
	l && s.push(l);
	let u = () => {
		let n = c.bind?.(t, e);
		n && s.push(n);
	}, { sleeping: d } = r.owner;
	return d && c.bind ? (d.binds.add(u), s.push(() => d.binds.delete(u))) : u(), c.attrs && typeof MutationObserver < "u" && s.push(vr(r, t)), () => {
		s.forEach((e) => e()), r.binding === o && (e.el = r.binding = void 0, r.own !== void 0 && yr(r));
	};
}
function pr(e, t) {
	let n = e;
	if (n.ref) return n.ref;
	let r = null, i = () => {};
	return n.ref = (n) => {
		n !== r && (i(), r = n, i = n ? fr(e, n, t) : () => {});
	};
}
var mr = [
	"aria-activedescendant",
	"aria-controls",
	"aria-describedby",
	"aria-details",
	"aria-errormessage",
	"aria-flowto",
	"aria-labelledby",
	"aria-owns",
	"for",
	"headers"
], hr = (e) => Gn(e).attrs?.(e.store.get(), Kn(e, {
	...e.props,
	id: void 0
})).id;
function gr(e, t) {
	let { owner: n } = e;
	if (!n.named?.size || !mr.some((e) => t[e])) return t;
	let r = _r(n, e.store);
	if (!r.size) return t;
	let i = { ...t };
	for (let e of mr) {
		let t = i[e];
		t && (i[e] = t.split(" ").map((e) => r.get(e) ?? e).join(" "));
	}
	return i;
}
function _r(e, t) {
	let n = Vn(t);
	if (e.aliases?.version === n) return e.aliases.map;
	let r = /* @__PURE__ */ new Map();
	for (let t of e.named) {
		let e = hr(t);
		e !== void 0 && e !== t.own && r.set(e, t.own);
	}
	return e.aliases = {
		version: n,
		map: r
	}, r;
}
function vr(e, t) {
	(t.hasAttribute("id") || e.own !== void 0) && yr(e);
	let n = new MutationObserver(() => yr(e));
	return n.observe(t, { attributeFilter: ["id"] }), () => n.disconnect();
}
function yr(e) {
	let { owner: t } = e;
	t.unread || (t.unread = /* @__PURE__ */ new Set(), yn(() => br(t, e.store))), t.unread.add(e);
}
function br(e, t) {
	let n = e.unread;
	e.unread = void 0;
	let r = e.renamed === !0;
	e.renamed = void 0;
	for (let e of n) r = Cr(e, e.el && xr(e.el)) || r;
	r && Un(t);
}
var xr = (e) => e.localName === "form" ? e.getAttribute("id") : e.id;
function Sr(e, t) {
	!e.el && typeof t == "string" && Gn(e).attrs && Cr(e, t) && (Wn(e).renamed = !0);
}
function Cr(e, t) {
	let n = hr(e), r = t && t !== n ? t : void 0;
	if (r === e.own) return !1;
	let { owner: i } = e;
	return e.own = r, i.named ??= /* @__PURE__ */ new Set(), r === void 0 ? i.named.delete(e) : i.named.add(e), i.aliases = void 0, n !== void 0;
}
function wr(e) {
	return (e.type === "keydown" || e.type === "keyup") && An(e);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/watchers.js
var Tr = {}, Er = /* @__PURE__ */ new Set(), Dr = /* @__PURE__ */ new WeakMap();
function Or(e, t, n) {
	let r, i, a = () => {
		r?.(), r = void 0, i && Er.delete(i), i = void 0;
	};
	on(() => {
		if (Tr.add) r = Tr.add(e, t, n);
		else if (typeof document < "u" && (Er.add(i = new WeakRef(e)), Dr.set(e, () => r = Tr.add?.(e, t, n)), Er.size % 1e3 == 0)) for (let e of Er) e.deref() || Er.delete(e);
		return a;
	});
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/primitive.js
function kr(e) {
	let t = e.slots((e) => e), n = e.name, r = e.label ?? n, i = (i) => {
		let a = i, o = i.id, s = In({
			...e.state(a),
			...e.sync?.(a)
		}, e.live ?? []), c = [], l = [], u = Object.create(t), d = /* @__PURE__ */ new Set();
		function f(e) {
			d.has(e) || (d.add(e), Object.assign(u, e.slots), S(), e.extend?.(b));
		}
		let p = {
			name: n,
			label: r,
			slots: u,
			parts: /* @__PURE__ */ new Map(),
			released: []
		}, { parts: m } = p;
		function h(e = {}) {
			return e.id ?? (e.value == null ? "" : String(e.value));
		}
		let g;
		function _(e, t = {}, n = !1) {
			let r = h(t), i = `${e}:${r}`, a = m.get(i);
			if (!a) m.set(i, a = {
				slot: e,
				key: r,
				id: o,
				get api() {
					return b;
				},
				store: s,
				props: t,
				el: void 0,
				owner: p,
				leases: 0
			}), n && Yn(a);
			else if (n) return a;
			return a.props = t, lr(a), a;
		}
		function v(e, t) {
			if (t === void 0) {
				for (let t of m.values()) if (t.slot === e && t.el?.isConnected) return t.el;
				return;
			}
			let n = m.get(`${e}:${t}`)?.el;
			return n?.isConnected ? n : void 0;
		}
		let y = {
			id: o,
			label: r,
			store: s,
			options: () => a,
			onOptions: (e) => l.push(e),
			onDestroy: (e) => c.push(e),
			parts: () => m.values(),
			element: v,
			props: (e, t = "") => {
				let n = g?.[e];
				return n && h(n) === t ? n : m.get(`${e}:${t}`)?.props;
			}
		}, b;
		function x() {
			b = e.api(y), hn(y, b);
		}
		function S() {
			let { sleeping: e } = p;
			if (e) {
				p.sleeping = void 0, sn(T, x);
				for (let t of [...e.binds]) t();
			}
		}
		e.asleep?.(a) ? p.sleeping = {
			wake: S,
			binds: /* @__PURE__ */ new Set()
		} : x();
		let C = !1, w = (t, n) => _n(s, t, e.sync?.(t), n), T = {
			types: void 0,
			name: n,
			id: o,
			get: s.get,
			subscribe: s.subscribe,
			get api() {
				return S(), b;
			},
			part: _,
			use: f,
			preview(e) {
				let t = w({
					...e,
					id: o
				}, s.get()), n = s.get();
				for (let e in t) if (!Mn(n[e], t[e])) return {
					...n,
					...t
				};
			},
			view(e, t, n) {
				let r = g;
				g = n;
				try {
					return s.view(e, t);
				} finally {
					g = r;
				}
			},
			setOptions(t) {
				let n = Bn(s);
				a = t.id === o ? t : {
					...t,
					id: o
				}, p.sleeping && !e.asleep(a) && S();
				let r = w(a, n), i;
				try {
					for (let e of l) i = e(a, r) ?? i;
					let e = Bn(s) === n ? r : w(a, Bn(s));
					e && Lt(i, () => s.set(e, !0));
				} finally {}
			},
			startState: (t) => e.state({
				...t,
				id: o
			}),
			follow(e) {
				let t, n, r = (r = Bn(s), i) => {
					if (i) return w({
						...i,
						id: o
					}, r);
					if (C) return n;
					let a = e();
					return (t?.options !== a || t.state !== r) && (t = {
						options: a,
						state: r
					}, n = w({
						...a,
						id: o
					}, r)), n;
				};
				return s.follow(r), r;
			},
			destroy() {
				C || (C = !0, un(T), nn(() => c.forEach((e) => e())));
			}
		};
		return Hn(T, s), Or(T, m, e), T;
	}, a = (e) => rn(() => i(e));
	return Object.defineProperty(a, "name", { value: n }), Object.assign(a, {
		options: e.options,
		slots: t
	});
}
var Ar = /* @__PURE__ */ new WeakMap();
function jr(e) {
	let t = Ar.get(e);
	if (!t) {
		let { options: n, slots: r = {} } = e;
		t = {
			options: {
				debug: "boolean",
				...n
			},
			slots: Object.fromEntries(Object.entries(r).map(([e, t]) => [e, t.props ?? {}]))
		}, Ar.set(e, t);
	}
	return t;
}
var Mr = (e) => Vn(e), Nr = (e) => `${e[0].toUpperCase()}${e.slice(1)}`, Pr = (e, t) => `on${Nr(e)}${t}`;
function Fr(e, t) {
	let { store: n, options: r } = e, i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
	return e.onOptions((e, t) => {
		if (!t) return;
		let n;
		for (let [e, r] of i) e in t && (Mn(t[e], r.value) && (n = r.source), i.delete(e));
		return n;
	}), (s, c, l) => {
		if (o.has(s) && Mn(o.get(s), c)) return !1;
		let u = (a.get(s) ?? 0) + 1;
		a.set(s, u);
		let d = n.get()[s];
		if (Mn(d, c)) return !1;
		let { reason: f, event: p } = l, m = Rt(l, l.source ?? t(f, p));
		m.source;
		let h = r(), g = h[s] !== void 0, _ = o.has(s), v = o.get(s);
		o.set(s, c);
		try {
			Lt(m.source, () => {
				let e = Pr(s, "Change"), t = h[e];
				typeof t == "function" && t(c, m);
				let r = a.get(s) !== u;
				m.canceled || g || r || n.set({ [s]: c });
			});
		} finally {
			_ ? o.set(s, v) : o.delete(s);
		}
		return !m.canceled && (Tr.change?.(e.id, s, c, m, d), g && i.set(s, {
			value: c,
			source: m.source
		}), !0);
	};
}
function Ir(e, t, n, r) {
	r.source ?? J(r.reason), r.reason;
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/modality.js
var Lr = "pointer", Rr = !1, zr = !1, Br = "mouse", Vr = !1, Hr = () => Vr = !1, Ur = null, Wr = () => Ur = null;
function Gr(e) {
	(e.key === "Enter" || e.key === " ") && (Ur = e.target, setTimeout(Wr));
}
function Kr(e) {
	Gr(e);
	let t = e.metaKey || e.ctrlKey || e.altKey || /^(Meta|Control|Alt|Shift)$/.test(e.key);
	e.key !== "Tab" && t || (Lr = "keyboard");
}
function qr(e) {
	if (Lr = "pointer", !("pointerType" in e)) {
		Vr || (Br = "touch");
		return;
	}
	Vr = !0, setTimeout(Hr);
	let t = e.pointerType;
	Br = Xr(e) ? "virtual" : t === "touch" || t === "pen" ? t : "mouse";
}
function Jr() {
	Rr || typeof document > "u" || (Rr = !0, document.addEventListener("keydown", Kr, !0), document.addEventListener("keyup", Gr, !0), document.addEventListener("pointerdown", qr, !0), document.addEventListener("touchstart", qr, {
		capture: !0,
		passive: !0
	}), window.addEventListener("blur", (e) => {
		e.target;
	}));
}
function Yr() {
	Rr || zr || (zr = !0, queueMicrotask(Jr));
}
function Xr(e) {
	return e.type === "pointermove" ? !1 : e.width === 0 && e.height === 0 && e.pressure === 0 || e.pointerType === "mouse" && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0;
}
function Zr(e) {
	return e.detail > 0 ? Br : Ur && Ur.contains(e.target) ? "keyboard" : "virtual";
}
var Qr = () => Lr === "keyboard" ? "keyboard" : Br;
function $r(e) {
	if (Jr(), !e) return Qr();
	if (!ot(e)) return "programmatic";
	if (e.type.startsWith("key")) return "keyboard";
	if (e.type.startsWith("touch")) return "touch";
	if (e.type === "click") return Zr(e);
	let t = e.pointerType;
	return t === "mouse" || t === "touch" || t === "pen" ? Xr(e) ? "virtual" : t : "button" in e ? Br : Qr();
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/input-source.js
var ei = (e, t) => J(e, t && (() => $r(t)));
function ti() {
	return Yr(), ei;
}
function ni(e, t = ti()) {
	return Fr(e, t);
}
// node_modules/@ui-sdk/core/dist/components/button/button.js
function ri(e) {
	let { store: t, options: n } = e, r = ti(), i = (n, r, i) => {
		Mn(t.get()[n], r) || (t.set({ [n]: r }), Ir(e, n, r, {
			reason: "action",
			source: i
		}));
	};
	return Gt(e, () => t.get().pending), { internal: { press(e, a = (t) => n().action?.(e, t)) {
		let o = t.get();
		if (Et(o) || o.pending) return e?.preventDefault();
		let s = r("action", e);
		i("error", void 0, s), Wt(a, s, {
			pending: (e) => i("pending", e, s),
			done: () => {},
			failed: (e) => i("error", e, s)
		});
	} } };
}
var ii = ri, ai = /* @__PURE__ */ kr({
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
	api: (e) => ii(e),
	slots: (e) => ({ root: e({
		...qt((e) => e.element),
		focus: "tab-stop",
		state: (e) => ({
			disabled: Et(e),
			pending: e.pending,
			error: e.error
		}),
		attrs: (e) => ({
			...Jt(e.element, {
				type: e.type,
				disabled: Et(e),
				focusable: e.focusableWhenDisabled
			}),
			...e.pending && !Et(e) && { "aria-disabled": "true" },
			"aria-busy": e.pending ? "true" : void 0,
			"data-disabled": Et(e) ? "" : void 0,
			"data-pending": e.pending ? "" : void 0
		}),
		press: ({ api: e }, t) => e.internal.press(t),
		on: {
			keydown: (e, { el: t }) => Xt(e, t),
			keyup: (e, { el: t }) => Zt(e, t)
		},
		bind(e, { store: t }) {
			return t.set({ element: Kt(e) }), Dt(e, t);
		}
	}) })
}), oi = typeof window < "u" && typeof document < "u";
function si(e) {
	return !!e && oi && getComputedStyle(e).direction === "rtl";
}
// node_modules/@ui-sdk/core/dist/foundation/platform/platform.js
function ci() {
	return oi && typeof HTMLElement.prototype.showPopover == "function";
}
function li(e) {
	return e || (oi && !ci() ? document.body : null);
}
function ui(e = document) {
	let t = e.activeElement;
	for (; t?.shadowRoot?.activeElement;) t = t.shadowRoot.activeElement;
	return t;
}
function di(e) {
	let t = [e], n = e;
	for (; n;) {
		let e = n.assignedSlot ?? n.parentNode ?? n.host;
		e && e !== n.parentNode && t.push(e), n = e;
	}
	return t;
}
function fi(e, t) {
	return di(t).some((t) => e.contains(t));
}
var pi;
function mi() {
	return pi ??= oi && /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent);
}
var hi = {
	alt: "Alt",
	option: "Alt",
	opt: "Alt",
	shift: "Shift",
	ctrl: "Control",
	control: "Control",
	cmd: "Meta",
	command: "Meta",
	meta: "Meta",
	backspace: "Backspace",
	delete: "Delete",
	del: "Delete",
	enter: "Enter",
	return: "Enter",
	escape: "Escape",
	esc: "Escape",
	tab: "Tab",
	space: "Space",
	up: "ArrowUp",
	down: "ArrowDown",
	left: "ArrowLeft",
	right: "ArrowRight",
	arrowup: "ArrowUp",
	arrowdown: "ArrowDown",
	arrowleft: "ArrowLeft",
	arrowright: "ArrowRight",
	home: "Home",
	end: "End",
	pageup: "PageUp",
	pagedown: "PageDown"
};
function gi(e, t = mi()) {
	return e.split("+").map((e) => {
		let n = e.toLowerCase();
		return n === "mod" ? t ? "Meta" : "Control" : hi[n] ? hi[n] : e.length === 1 ? e.toUpperCase() : e[0].toUpperCase() + e.slice(1);
	}).join("+");
}
var _i = {
	Meta: "⌘",
	Control: "⌃",
	Alt: "⌥",
	Shift: "⇧",
	Backspace: "⌫",
	Delete: "⌦",
	Enter: "↩",
	Escape: "⎋",
	Tab: "⇥",
	Space: "␣",
	ArrowUp: "↑",
	ArrowDown: "↓",
	ArrowLeft: "←",
	ArrowRight: "→",
	PageUp: "⇞",
	PageDown: "⇟",
	Home: "↖",
	End: "↘"
}, vi = {
	Control: "Ctrl",
	Delete: "Del",
	Escape: "Esc",
	ArrowUp: "Up",
	ArrowDown: "Down",
	ArrowLeft: "Left",
	ArrowRight: "Right"
};
function yi(e, t = mi()) {
	let n = gi(e, t).split("+");
	return `\u2066${t ? n.map((e) => _i[e] ?? e).join("") : n.map((e) => vi[e] ?? e).join("+")}\u2069`;
}
function bi(e, t) {
	let n = e.key.length === 1 ? e.key.toLowerCase() : e.key;
	return t === "Space" ? n === " " : /^[A-Z0-9]$/.test(t) ? n === t.toLowerCase() || !/^[a-z0-9]$/.test(n) && e.code === (/\d/.test(t) ? `Digit${t}` : `Key${t}`) : n.toLowerCase() === t.toLowerCase();
}
var xi = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
function Si(e, t, n = mi()) {
	let r = xi[+n], i = r.get(t);
	return i || r.set(t, i = gi(t, n).split("+")), bi(e, i.at(-1)) && e.metaKey === i.includes("Meta") && e.ctrlKey === i.includes("Control") && e.altKey === i.includes("Alt") && e.shiftKey === i.includes("Shift");
}
function Ci(e) {
	return /(^|\+)(Meta|Control|Alt)(\+|$)/.test(gi(e, !0));
}
// node_modules/@ui-sdk/core/dist/foundation/text/typeahead.js
function wi(e) {
	let t = "", n = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
	for (; n.nextNode();) {
		let r = n.currentNode, i = r.parentElement?.closest("[aria-hidden=\"true\"], [hidden]");
		(!i || !e.contains(i) || i === e && i.getAttribute("aria-hidden") !== "true") && (t += r.textContent);
	}
	return t;
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/attrs.js
var Ti = O();
function Ei(e) {
	return {
		"data-checked": e === !0 ? "" : void 0,
		"data-unchecked": e === !1 ? "" : void 0,
		"data-indeterminate": e === "indeterminate" ? "" : void 0
	};
}
function Di(e) {
	return e.replace(/[\s%]/g, encodeURIComponent);
}
// node_modules/@ui-sdk/core/dist/foundation/platform/layers.js
var Oi = globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.layers@2")] ??= {
	stack: [],
	listening: /* @__PURE__ */ new Map()
};
function ki() {
	return Oi.persistent ??= /* @__PURE__ */ new Set();
}
function Ai(e) {
	ki().add(e);
	let t = Ii().flatMap((t) => t.keep && e instanceof HTMLElement ? [t.keep(e)] : []), n = Ni(e.ownerDocument);
	return () => {
		ki().delete(e), t.forEach((e) => e()), n();
	};
}
function ji(e) {
	for (let t of ki()) if (fi(t, e)) return !0;
	return !1;
}
var Mi = /* @__PURE__ */ new WeakMap();
function Ni(e) {
	let t = Mi.get(e);
	if (!t) {
		let n = (e) => {
			let t = e.target;
			if (e.newState === "open" && t instanceof Element && !ji(t)) for (let e of Fi()) e instanceof HTMLElement && Pi(e);
		};
		e.addEventListener("toggle", n, !0), t = {
			count: 0,
			off: () => e.removeEventListener("toggle", n, !0)
		}, Mi.set(e, t);
	}
	let n = t;
	n.count++;
	let r = !1;
	return () => {
		r || (r = !0, --n.count > 0 || (n.off(), Mi.delete(e)));
	};
}
function Pi(e) {
	if (!e.isConnected || !e.matches(":popover-open")) return;
	let t = e.ownerDocument.activeElement;
	try {
		e.hidePopover(), e.showPopover();
	} catch {}
	t && t !== e.ownerDocument.activeElement && t.focus({ preventScroll: !0 });
}
function Fi() {
	return [...ki()].filter((e) => e.isConnected);
}
function Ii() {
	return Oi.stack.filter((e) => e.active());
}
function Li() {
	return Ii();
}
function Ri(e) {
	let t = di(e);
	return Ii().reverse().find((e) => t.some((t) => e.contains(t)));
}
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-elements.js
var zi = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.popup-elements@1")] ??= /* @__PURE__ */ new WeakMap();
function Bi(e) {
	let t = zi();
	for (let n = e; n; n = n.parentNode ?? n.host ?? null) if (t.has(n)) return !0;
	return !1;
}
// node_modules/@ui-sdk/core/dist/foundation/focus/tabbable.js
var Vi = "a[href],area[href],button,input:not([type='hidden']),select,textarea,iframe,summary,audio[controls],video[controls],[contenteditable]:not([contenteditable='false']),[tabindex]";
function Hi(e) {
	return !(e instanceof HTMLElement) || e.tabIndex < 0 || e.matches(":disabled") || e.closest("[inert]") || (e.checked ? [] : Ui(e)).some((e) => e.checked && Hi(e)) ? !1 : typeof e.checkVisibility == "function" ? e.checkVisibility({ visibilityProperty: !0 }) : e.getClientRects().length > 0 && getComputedStyle(e).visibility !== "hidden";
}
function Ui(e) {
	return !(e instanceof HTMLInputElement) || e.type !== "radio" || !e.name ? [] : (e.form ? Array.from(e.form.elements) : Array.from(e.getRootNode().querySelectorAll(`input[name="${CSS.escape(e.name)}"]`))).filter((t) => t instanceof HTMLInputElement && t.type === "radio" && t.name === e.name && t.form === e.form);
}
function Wi(e) {
	return Array.from(e.querySelectorAll(Vi)).filter(Hi);
}
// node_modules/@ui-sdk/core/dist/foundation/motion/presence.js
var Gi = /* @__PURE__ */ new WeakMap();
function Ki(e, t) {
	Gi.get(e)?.();
	let n = e.getAnimations?.({ subtree: !0 }).filter(qi), r = n?.every((t) => Ji(t) !== e);
	if (e.setAttribute("data-starting-style", ""), n && r) for (let t of e.getAnimations({ subtree: !0 })) qi(t) && !n.some((e) => Yi(t, e)) && t.finish();
	let i, a, o = requestAnimationFrame(() => a = setTimeout(() => {
		e.removeAttribute("data-starting-style"), t && (i = $i(e, t));
	}));
	return () => {
		cancelAnimationFrame(o), clearTimeout(a), i?.(), e.removeAttribute("data-starting-style");
	};
}
var qi = (e) => "transitionProperty" in e, Ji = (e) => e.effect?.target, Yi = (e, t) => Ji(e) === Ji(t) && e.transitionProperty === t.transitionProperty;
function Y(e) {
	return e.split(",").map((e) => {
		let t = parseFloat(e) || 0;
		return e.trim().endsWith("ms") ? t / 1e3 : t;
	});
}
function Xi(e) {
	return Math.max(Zi(getComputedStyle(e)), Zi(getComputedStyle(e, "::backdrop")));
}
function Zi(e) {
	let t = (e, t, n = "1") => {
		let r = Y(e), i = Y(t), a = n.split(",").map((e) => e.trim() === "infinite" ? 1 : parseFloat(e) || 1);
		return r.map((e, t) => (e * (a[t % a.length] ?? 1) + (i[t % i.length] ?? 0)) * 1e3);
	};
	return Math.max(0, ...t(e.transitionDuration, e.transitionDelay), ...t(e.animationDuration, e.animationDelay, e.animationIterationCount));
}
function Qi(e) {
	let t = 0;
	for (let n of e) {
		let e = n.effect?.getComputedTiming(), r = Number(e?.endTime);
		e && Number.isFinite(r) && (t = Math.max(t, r - (Number(e.localTime) || 0)));
	}
	return t;
}
function $i(e, t) {
	let n = !1, r = e.getAnimations({ subtree: !0 }), i = () => {
		n || (n = !0, clearTimeout(a), t());
	}, a = r.length ? setTimeout(i, Math.max(Xi(e), Qi(r)) + 50) : void 0;
	return r.length ? Promise.allSettled(r.map((e) => e.finished)).then(i) : Pt(i), () => {
		n = !0, clearTimeout(a);
	};
}
function ea(e, t) {
	Gi.get(e)?.(), e.removeAttribute("data-starting-style"), e.setAttribute("data-ending-style", "");
	let n = e.hasAttribute("inert");
	e.setAttribute("inert", "");
	let r = e.ownerDocument?.defaultView?.MutationObserver, i = !1, a = r && new r(() => i = !0);
	a?.observe(e, { attributeFilter: ["inert"] });
	let o = 0, s = () => {
		cancelAnimationFrame(o), Gi.delete(e), e.removeAttribute("data-ending-style"), i ||= !!a?.takeRecords().length, a?.disconnect(), i || e.toggleAttribute("inert", n);
	}, c = !1, l = $i(e, () => {
		if (!c) return s(), t();
		Gi.set(e, s), o = requestAnimationFrame(() => {
			o = requestAnimationFrame(s);
		}), t();
	});
	return c = !0, () => {
		l(), s();
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/popup.js
var ta = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.popover-reset@2")] ??= /* @__PURE__ */ new WeakMap();
function na(e, t) {
	let n = ta().get(e);
	n || ta().set(e, n = {
		selectors: /* @__PURE__ */ new Set(),
		css: ""
	});
	let r = n.selectors;
	t.every((e) => r.has(e)) || (t.forEach((e) => r.add(e)), n.css = `@layer ui-sdk { :where(${[...r].map((e) => `${e}[popover]`).join(", ")}) { inset: auto; width: auto; height: auto; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow: visible; color: inherit; background: none } }`), n.css && wn(e, "ui-sdk-popover-reset", n.css);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/elements.js
function ra(e, t) {
	return at([...e.parts()].filter((e) => e.slot === t && !!e.el?.isConnected)).map(({ el: e, key: t, props: n }) => ({
		el: e,
		key: t,
		props: n
	}));
}
// node_modules/@ui-sdk/core/dist/foundation/platform/announce.js
var ia = /* @__PURE__ */ b({ announce: () => la }), aa = /* @__PURE__ */ new WeakMap(), oa = {};
function sa(e, t) {
	let n = aa.get(e);
	n || aa.set(e, n = {});
	let r = n[t];
	if (r?.isConnected) return r;
	let i = e.createElement("div");
	return i.setAttribute("role", t === "assertive" ? "alert" : "status"), i.setAttribute("aria-live", t), i.setAttribute("aria-atomic", "true"), i.setAttribute("data-ui-sdk-announcer", t === "assertive" ? "assertive" : ""), i.style.cssText = "position:fixed;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap", e.body.append(i), n[t] = i, i;
}
function ca(e) {
	e.body && (sa(e, "polite"), sa(e, "assertive"));
}
function la(e, { priority: t = "polite", doc: n = typeof document > "u" ? void 0 : document } = {}) {
	if (!e || !n?.body) return;
	let r = sa(n, t);
	r.textContent = "", clearTimeout(oa[t]), oa[t] = setTimeout(() => {
		r.textContent = e;
	}, 100);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/live.js
var ua = /* @__PURE__ */ new WeakMap(), da = /* @__PURE__ */ new WeakMap(), fa;
function pa(e, t, n = "render") {
	ma(e, t, n, !1);
}
function ma(e, t, n, r) {
	let i = fa;
	fa = e;
	try {
		ha(e, t, n, r);
	} finally {
		fa = i;
	}
}
function ha(e, t, n, r) {
	let i = ua.get(e) ?? {}, a = i[n] ?? /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), s = t.style === void 0 ? [] : ba(t.style);
	for (let [e, t] of s) o.set(`style:${e}`, t);
	for (let [e, n] of Object.entries(t)) n !== void 0 && e !== "style" && o.set(e, n);
	let c = o.has("id") || a.has("id") ? e.getAttribute("id") : null, l = va(c, i, n);
	l && o.delete("id");
	let u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Map();
	for (let t of /* @__PURE__ */ new Set([...o.keys(), ...a.keys()])) {
		if (!Qn.has(t)) continue;
		let n = e.getAttribute(t);
		d.set(t, n), n === null || n === o.get(t) || t === "aria-labelledby" && er(n) || Object.values(i).some((e) => e.get(t) === n) || u.add(t);
	}
	for (let e of u) o.delete(e);
	for (let t of a.keys()) {
		if (o.has(t) || u.has(t) || t === "id" && l) continue;
		if (t.startsWith("style:")) {
			e.style.removeProperty(t.slice(6));
			continue;
		}
		if (!r) {
			e.removeAttribute(t), ga(e, n, t, null);
			continue;
		}
		let i = e.getAttribute(t);
		if (i !== a.get(t)) continue;
		let s = da.get(e)?.[n]?.get(t);
		s === void 0 ? e.removeAttribute(t) : i !== s && e.setAttribute(t, s);
	}
	for (let [t, n] of s) e.style.getPropertyValue(t) !== n && e.style.setProperty(t, n);
	for (let [r, i] of Object.entries(t)) {
		if (i === void 0 || !o.has(r)) continue;
		let t = r === "id" ? c : d.has(r) ? d.get(r) : e.getAttribute(r);
		t !== (a.get(r) ?? null) && ga(e, n, r, t), t !== i && (r === "value" && ya(e) && e.value !== i && (e.value = i), e.setAttribute(r, i));
	}
	i[n] = o, ua.set(e, i), r && delete da.get(e)?.[n];
}
function ga(e, t, n, r) {
	let i = r == null || n === "id" ? void 0 : mr.includes(n) ? _a(r) : r;
	if (i === void 0) {
		da.get(e)?.[t]?.delete(n);
		return;
	}
	let a = da.get(e);
	a || da.set(e, a = {}), (a[t] ??= /* @__PURE__ */ new Map()).set(n, i);
}
var _a = (e) => e.split(/\s+/).filter((e) => e && !e.startsWith("ui-sdk-")).join(" ") || void 0;
function va(e, t, n) {
	return e === null || e === t[n]?.get("id") ? !1 : !e.startsWith("ui-sdk-") || Object.values(t).some((t) => t.get("id") === e);
}
var ya = (e) => e.localName === "textarea" || e.localName === "input" && e.type !== "file";
function ba(e) {
	let t = [];
	for (let n of e.split(";")) {
		let e = n.indexOf(":");
		e > 0 && t.push([n.slice(0, e).trim(), n.slice(e + 1).trim()]);
	}
	return t;
}
// node_modules/@ui-sdk/core/dist/foundation/drag-and-drop/pointer.js
function xa(e, t, n) {
	Sa.add(t);
	let r = e.ownerDocument.defaultView ?? window, i = t.pointerId, a = 0, o = !1, s = {
		x: 0,
		y: 0,
		movementX: 0,
		movementY: 0,
		locked: !1,
		event: t
	}, c = t.clientX, l = t.clientY, u = !n.threshold && !n.onStart, d = !1, f = () => {
		try {
			e.setPointerCapture(i);
		} catch {}
	};
	n.threshold || f();
	let p = () => e.ownerDocument.pointerLockElement === e, m = () => {
		a = 0, o && (o = !1, n.onMove(s), s.movementX = 0, s.movementY = 0);
	}, h = (h) => {
		if (h.pointerId !== i) return;
		if (h.pointerType === "mouse" && h.buttons === 0) return x(h, !1);
		if (!u) {
			let r = n.threshold ?? 0, i = Math.abs(h.clientX - t.clientX), a = Math.abs(h.clientY - t.clientY);
			if (r && i < r && a < r) return;
			if (u = !0, n.onStart?.(h) === !1) return b();
			r && f(), n.cancelOnEscape && e.ownerDocument.addEventListener("keydown", v, !0);
		}
		!d && Ta(h.clientX - t.clientX, h.clientY - t.clientY) && (d = !0, n.lock && t.pointerType === "mouse" && Ea(e));
		let g = p();
		s.movementX += g ? h.movementX : h.clientX - c, s.movementY += g ? h.movementY : h.clientY - l, s.x = c = h.clientX, s.y = l = h.clientY, s.locked = g, s.event = h, o = !0, a ||= r.requestAnimationFrame(m);
	}, g = (t) => {
		t.pointerId === i && (d && Da(e.ownerDocument), x(t, !1));
	}, _ = (e) => {
		e.pointerId === i && x(e, !0);
	}, v = (t) => {
		t.key === "Escape" && (t.preventDefault(), t.stopPropagation(), d && Da(e.ownerDocument, !0, i), x(s.event, !0));
	}, y = [
		["pointermove", h],
		["pointerup", g],
		["pointercancel", _]
	];
	for (let [t, n] of y) e.ownerDocument.addEventListener(t, n);
	u && n.cancelOnEscape && e.ownerDocument.addEventListener("keydown", v, !0);
	function b() {
		a && r.cancelAnimationFrame(a), a = 0;
		for (let [t, n] of y) e.ownerDocument.removeEventListener(t, n);
		e.ownerDocument.removeEventListener("keydown", v, !0), e.hasPointerCapture?.(i) && e.releasePointerCapture(i), p() && e.ownerDocument.exitPointerLock();
	}
	function x(e, t) {
		m(), b(), n.onEnd(e, t);
	}
	return b;
}
var Sa = /* @__PURE__ */ new WeakSet(), Ca = (e) => !e.isPrimary && e.pointerType !== "mouse" && e.pointerType !== "";
function wa(e) {
	let t;
	e?.(() => t?.cancel());
	let n = {
		accepts(e) {
			return e.button !== 0 || Ca(e) || e.defaultPrevented ? !1 : (t && t.down !== e && t.down.pointerType === e.pointerType && t.cancel(), !t);
		},
		start(e, n, r) {
			let i = () => {
				t === s && (t = void 0);
			}, a = r.onStart, o = xa(e, n, {
				...r,
				onStart: a && ((e) => {
					let t = a(e);
					return t === !1 && i(), t;
				}),
				onEnd(e, t) {
					i(), r.onEnd(e, t);
				}
			}), s = {
				down: n,
				cancel() {
					i(), o(), r.onEnd(n, !0);
				}
			};
			t = s;
		},
		startOnMove(e, r, { pick: i, onTap: a, ...o }) {
			let s = e.ownerDocument, c = (e) => e.pointerId === r.pointerId, l = () => {
				u.forEach((e) => e()), t === d && (t = void 0);
			}, u = [
				kn(s, "pointermove", (t) => {
					if (!c(t)) return;
					let a = i(t);
					a !== void 0 && (l(), a && n.start(e, t, {
						...o,
						onEnd(e, n) {
							let i = (t) => Ta(e.clientX - t.clientX, e.clientY - t.clientY);
							!n && i(r) && !i(t) && Da(s), o.onEnd(e, n);
						}
					}));
				}),
				kn(s, "pointerup", (e) => {
					c(e) && (l(), a?.(e));
				}),
				kn(s, "pointercancel", (e) => c(e) && l())
			], d = {
				down: r,
				cancel: l
			};
			t = d;
		},
		cancel: () => t?.cancel()
	};
	return n;
}
function Ta(e, t) {
	return Math.abs(e) >= 3 || Math.abs(t) >= 3;
}
function Ea(e) {
	if (typeof e.requestPointerLock == "function") try {
		let t = e.requestPointerLock();
		t instanceof Promise && t.catch(() => {});
	} catch {}
}
function Da(e, t = !1, n) {
	let r = e.defaultView ?? window, i = (e) => n === void 0 || !("pointerId" in e) || e.pointerId === n, a = (t) => {
		i(t) && (t.preventDefault(), t.stopPropagation(), e.removeEventListener("click", a, !0));
	}, o = () => {
		e.removeEventListener("click", a, !0), e.removeEventListener("pointerdown", s, !0), e.removeEventListener("pointerup", c, !0), e.removeEventListener("pointercancel", c, !0);
	}, s = (e) => i(e) && o(), c = (e) => i(e) && r.setTimeout(o);
	if (e.addEventListener("click", a, !0), e.addEventListener("pointerdown", s, !0), !t) return r.setTimeout(o);
	e.addEventListener("pointerup", c, !0), e.addEventListener("pointercancel", c, !0);
}
// node_modules/@ui-sdk/core/dist/foundation/shortcuts/shortcut-order.js
function Oa(e, t, n = () => !1, r = () => !1) {
	if (!e) return 0;
	let i = typeof e == "function" ? e() : e;
	if (!i || !i.isConnected) return null;
	if (n(i)) return 1e400;
	let a = t(i);
	return a ? a.order ?? 0 : r(i) ? null : 0;
}
function ka(e, t) {
	return e === null ? !1 : t === void 0 || e >= t;
}
function Aa(e) {
	if (!e || !e.tagName) return !1;
	let t = e;
	if (t.isContentEditable || t.tagName === "TEXTAREA" || t.tagName === "SELECT") return !0;
	if (t.tagName !== "INPUT") return !1;
	let n = t.type;
	return !/^(button|checkbox|radio|submit|reset|range|color|file|image)$/.test(n);
}
// node_modules/@ui-sdk/core/dist/foundation/shortcuts/create-shortcuts.js
var ja = (e) => (typeof e.keys == "function" ? e.keys() : e.keys) || void 0;
function Ma(e) {
	return gi(e, !0).split("+").sort().join("+");
}
function Na() {
	let e = [], t = /* @__PURE__ */ new Set(), n = 0, r;
	function i() {
		return Li().filter((e) => e.blocking).at(-1)?.order;
	}
	function a(e, n) {
		let { scope: r, when: i, layer: a } = e.options;
		if (r !== void 0 && !t.has(r) || i && !i()) return null;
		let o = Oa(a, Ri, ji, Bi);
		return ka(o, n) ? o : null;
	}
	function o(t) {
		if (t.defaultPrevented || An(t)) return;
		let n, r, o = mi();
		for (let s of e) {
			let e = ja(s);
			if (!e || t.repeat && !s.options.repeat || !Si(t, e, o) || (n ??= {
				typing: Aa(t.composedPath()[0]),
				blocking: i()
			}, n.typing && !s.options.allowInInput && !Ci(e))) continue;
			let c = a(s, n.blocking);
			c !== null && (!r || c > r.order || c === r.order && s.id > r.entry.id) && (r = {
				entry: s,
				order: c
			});
		}
		r && (t.preventDefault(), r.entry.handler(t));
	}
	function s() {
		!r && oi && (r = kn(document, "keydown", o));
	}
	return {
		register(t, i, a = {}) {
			typeof t == "string" && Ma(t);
			let o = {
				keys: t,
				handler: i,
				options: a,
				id: n++
			};
			return e.push(o), s(), () => {
				let t = e.indexOf(o);
				t !== -1 && e.splice(t, 1), e.length || (r?.(), r = void 0);
			};
		},
		list() {
			let t = oi ? i() : void 0, n = mi();
			return e.filter((e) => !!ja(e) && a(e, t) !== null).map((e) => ({
				keys: ja(e),
				hint: yi(ja(e), n),
				ariaKeyshortcuts: gi(ja(e), n),
				description: e.options.description,
				scope: e.options.scope
			}));
		},
		setScope(e, n) {
			n ? t.add(e) : t.delete(e);
		},
		isScopeActive: (e) => t.has(e),
		destroy() {
			e.length = 0, t.clear(), r?.(), r = void 0;
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/shortcuts/shortcuts.js
function Pa(e, t, n) {
	return Fa.register(e, t, n);
}
var Fa = globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.shortcuts@1")] ??= Na(), Ia = 0;
function La() {
	let e = [], t = /* @__PURE__ */ new Set(), n = 0, r = () => t.forEach((e) => e());
	function i(t) {
		let n = e.filter((e) => e.id !== t);
		n.length !== e.length && (e = n, r());
	}
	return {
		mount(t, n, i) {
			let a = `${t}-${++Ia}`;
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
var Ra = globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.overlays@1")] ??= La(), za = 0, Ba = 0;
function Va(e) {
	return !e || typeof e != "object" || Object.getPrototypeOf(e) !== Object.prototype ? !1 : !("$$typeof" in e) && !("__v_isVNode" in e);
}
var Ha = /* @__PURE__ */ new WeakMap();
function Ua(e) {
	let t = Ha.get(e);
	if (!t) throw Error("Expected a toaster from createToaster().");
	return t;
}
function Wa({ duration: e = 5e3, overlays: t = Ra } = {}) {
	let n = [], r = /* @__PURE__ */ new Set(), i = 0, a = !1, o = () => r.forEach((e) => e());
	function s(e, t) {
		return {
			...Va(e) ? e : { title: e },
			...t
		};
	}
	function c(t, n) {
		let r = t.type ?? n?.type ?? "default", i = !!n && r !== n.type;
		return {
			...n,
			...t,
			id: t.id ?? n?.id ?? `toast-${++za}`,
			type: r,
			duration: t.duration ?? (i ? void 0 : n?.duration) ?? (r === "loading" ? 1e400 : e),
			priority: t.priority ?? (i ? void 0 : n?.priority) ?? (r === "error" ? "assertive" : "polite"),
			version: (n?.version ?? 0) + 1,
			order: n?.order ?? ++Ba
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
		let a = Rt({
			reason: t,
			event: r
		}, ei(t, r));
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
	return Object.assign(f, m), Ha.set(f, {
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
var Ga = globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.toast@1")] ??= Wa();
// node_modules/@ui-sdk/react/dist/render-element.js
function Ka(e) {
	let t = e;
	return !!(t?.isDefaultPrevented?.() ?? t?.defaultPrevented);
}
function qa(...e) {
	let t = {};
	for (let n of e) for (let e in n) {
		let r = n[e];
		if (r === void 0) continue;
		let i = t[e];
		i === void 0 ? t[e] = r : e === "className" && i ? t.className = `${i} ${r}` : e === "style" && i ? t.style = Ja(i, r) : e === "ref" && i ? t.ref = Za(i, r) : t[e] = /^on[A-Z]/.test(e) && typeof i == "function" && typeof r == "function" ? (...e) => {
			r(...e), Ka(e[0]) || i(...e);
		} : r;
	}
	return t;
}
function Ja(e, t) {
	if (typeof e != "function" && typeof t != "function") return {
		...e,
		...t
	};
	let n = (e, t) => typeof e == "function" ? e(t) : e;
	return (r) => ({
		...n(e, r),
		...n(t, r)
	});
}
var Ya = /* @__PURE__ */ new WeakMap();
function Xa(e, t) {
	if (typeof e == "function") return e(t);
	e && (e.current = t);
}
function Za(e, t) {
	if (!e || !t) return e ?? t;
	let n = Ya.get(e);
	n || Ya.set(e, n = /* @__PURE__ */ new WeakMap());
	let r = n.get(t);
	return r || (r = (n) => {
		let r = [Xa(e, n), Xa(t, n)];
		return () => r.forEach((n, r) => typeof n == "function" ? n() : Xa(r ? t : e, null));
	}, n.set(t, r)), r;
}
function Qa(e) {
	let t = e, n = t;
	for (; n?.$$typeof === /* @__PURE__ */ Symbol.for("react.lazy");) t = n._init(n._payload), n = t;
	return t;
}
function $a(e, t, n, r = {}) {
	if (typeof t.className == "function" && (t = {
		...t,
		className: t.className(r)
	}), typeof t.style == "function" && (t = {
		...t,
		style: t.style(r)
	}), typeof t.children == "function" && (t = {
		...t,
		children: t.children(r)
	}), typeof n == "function") return n(t, r);
	let i = Qa(n);
	return i ? j.cloneElement(i, qa(t, i.props)) : j.createElement(e, t);
}
// node_modules/@ui-sdk/react/dist/use-primitive.js
var eo = (e, t = "") => Object.fromEntries(e.split(" ").map((e) => [e.toLowerCase(), t + e])), to = {
	class: "className",
	for: "htmlFor",
	checked: "defaultChecked",
	.../* @__PURE__ */ eo("tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength")
}, no = /* @__PURE__ */ new Set([
	"hidden",
	"disabled",
	"readonly",
	"required",
	"inert",
	"checked",
	"multiple"
]), ro = /* @__PURE__ */ new Map();
function io(e) {
	let t = ro.get(e);
	if (t) return t;
	t = {};
	for (let n of e.split(";")) {
		let e = n.indexOf(":");
		if (e === -1) continue;
		let r = n.slice(0, e).trim();
		t[r.startsWith("--") ? r : r.replace(/-(\w)/g, (e, t) => t.toUpperCase())] = n.slice(e + 1).trim();
	}
	return ro.size >= 500 && ro.clear(), ro.set(e, t), t;
}
var ao = /* @__PURE__ */ Object.assign(/* @__PURE__ */ eo("Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove", "on"), {
	dblclick: "onDoubleClick",
	focusin: "onFocus",
	focusout: "onBlur",
	input: "onChange",
	submit: "onSubmit"
}), oo = {
	by: "framework",
	attaches: /* @__PURE__ */ Object.keys(ao)
};
function so(e) {
	let t = {};
	for (let n in e) {
		let r = e[n];
		r !== void 0 && (t[to[n] ?? n] = no.has(n) ? !0 : n === "style" ? io(r) : r);
	}
	return t;
}
function co(e, t) {
	let n = `ui-sdk-${j.useId()}`, r = (r = {}) => an(() => e({
		...t,
		...r,
		controller: void 0,
		id: n
	})), [i, a] = j.useState(() => r());
	j.useLayoutEffect(() => cn(i), [i]);
	let o = {
		...t,
		id: n
	}, s = mo(t), c = i.get(), l = ho(s, () => i.preview(o)), u = l && {
		options: o,
		outers: s,
		base: c,
		state: l,
		handed: !1,
		pending: /* @__PURE__ */ new Set()
	};
	j.useLayoutEffect(() => {
		fo(i, o, u, s);
	});
	let d = j.useRef({
		mounted: 0,
		destroyed: !1
	});
	j.useEffect(() => {
		let n = d.current;
		return n.mounted++, Co.delete(i), So?.unregister(n), n.destroyed && (n.destroyed = !1, a(r(Eo(e, i, t)))), () => {
			n.mounted--, queueMicrotask(() => {
				if (n.mounted || n.destroyed) return;
				ln(i);
				let e = () => {
					n.destroyed = !0, i.destroy();
				};
				bo.has(i) ? xo(i) ? To(i, e) : e() : So?.register(n, i, n);
			});
		};
	}, [i]), j.useEffect(() => bn());
	let f = j.useMemo(() => ({
		primitive: e,
		instance: i,
		get state() {
			return vo(this);
		},
		get api() {
			return i.api;
		}
	}), [i]);
	if (!u) return f;
	let p = go(f, {});
	return lo.set(p, u), p;
}
var lo = /* @__PURE__ */ new WeakMap(), uo;
function fo(e, t, n, r) {
	n && (n.handed = !0);
	let i = uo;
	uo = n;
	try {
		ho(r, () => e.setOptions(t));
	} finally {
		uo = i;
	}
}
var po = /* @__PURE__ */ new WeakMap();
function mo(e) {
	let t;
	for (let n in e) {
		let r = po.get(e[n]);
		r && (t ??= []).push(r);
	}
	return t;
}
function ho(e, t) {
	if (!e) return t();
	let n = t;
	for (let t of e) {
		let e = n;
		n = () => yo(t, e);
	}
	return n();
}
function go(e, t) {
	let n = Object.defineProperties({}, {
		...Object.getOwnPropertyDescriptors(e),
		...Object.getOwnPropertyDescriptors(t),
		state: {
			get: () => vo(n),
			enumerable: !0
		}
	}), r = lo.get(e);
	return r && lo.set(n, r), n;
}
function _o(e, t, n, r = {}) {
	let i = e.instance.part(t, n);
	return yo(e, (e) => ko(i, i.props, r, e));
}
function vo(e) {
	let { instance: t } = e, n = t.get(), r = lo.get(e);
	return !r || r.handed ? n : (r.base !== n && (r.base = n, r.state = ho(r.outers, () => t.preview(r.options))), r.state ?? n);
}
function yo(e, t, n) {
	let r = vo(e);
	return r === e.instance.get() && !n ? t(r) : e.instance.view(r, () => t(r), n);
}
var bo = /* @__PURE__ */ new WeakMap(), xo = (e) => !!bo.get(e)?.isConnected, So = typeof FinalizationRegistry > "u" ? void 0 : new FinalizationRegistry((e) => e.destroy()), Co = /* @__PURE__ */ new Map(), wo;
function To(e, t) {
	Co.set(e, t), wo ??= setInterval(() => {
		for (let [e, t] of Co) xo(e) || (Co.delete(e), t());
		Co.size || (clearInterval(wo), wo = void 0);
	}, 1e3);
}
function Eo(e, t, n) {
	let r = jr(e).options, i = t.get(), a = {};
	for (let e in i) {
		let t = `default${e[0].toUpperCase()}${e.slice(1)}`;
		t in r && n[e] === void 0 && (a[t] = i[e]);
	}
	return a;
}
var Do = /* @__PURE__ */ new WeakMap();
function Oo(e) {
	let t = Do.get(e);
	if (t) return t;
	let n = pr(e, oo), r = !1;
	return t = (e) => {
		if (r = !e, e) return n(e);
		queueMicrotask(() => {
			r && n(null);
		});
	}, Do.set(e, t), t;
}
function ko(e, t, n, r) {
	Sr(e, n.id);
	let i = {};
	for (let [t, n] of Object.entries(sr(e))) {
		let e = ao[t];
		e && (i[e] = (e) => {
			n(e.nativeEvent), e.nativeEvent.defaultPrevented && !e.isDefaultPrevented() && e.preventDefault();
		});
	}
	return qa(i, n, so($n(Zn(e, t, r), (e) => n[to[e] ?? e] != null)), {
		id: n.id,
		ref: Oo(e)
	});
}
function Ao(e, t, n = []) {
	let r = Object.keys(e);
	return r.length === Object.keys(t).length && r.every((r) => e[r] === t[r] || n.includes(r));
}
var jo = /* @__PURE__ */ new WeakMap();
function Mo(e, t) {
	for (let n in {
		...e,
		...t
	}) if ((typeof e[n] != "function" || typeof t[n] != "function") && !Mn(e[n], t[n])) return !0;
	return !1;
}
function No(e, t, n, r) {
	let { instance: i } = e, [, a] = j.useReducer((e) => e + 1, 0), o = i.part(t, n, !0), s = yo(e, (t) => ({
		handle: e,
		around: r,
		props: n,
		snapshot: tr(o, n, t),
		read: /* @__PURE__ */ new Set(),
		attrs: Zn(o, n, t),
		present: nr(o, n, t),
		version: Mr(i)
	}), r), c = new Proxy(s.snapshot, { get(e, t) {
		return typeof t == "string" && s.read.add(t), e[t];
	} }), l = j.useRef(s), u = lo.get(e);
	u && !u.handed && u.pending.add(l);
	let d = j.useCallback((e, t = !1) => {
		let n = l.current;
		yo(n.handle, (r) => {
			if (n.read.size) {
				let e = tr(o, n.props, r);
				for (let t of n.read) if (!Pn(e[t], n.snapshot[t])) return n.snapshot = e, !0;
			}
			let a = nr(o, n.props, r);
			return a === n.present ? Mr(i) === n.version && !t ? !1 : (n.version = Mr(i), a && !Ao(Zn(o, n.props, r), n.attrs, e ? void 0 : rr(o))) : !0;
		}, n.around) && a();
	}, [i, o]);
	j.useLayoutEffect(() => {
		let e = o.props !== n && Mo(o.props, n);
		cr(o, n), u?.pending.delete(l), o.el && !xo(i) && bo.set(i, o.el), l.current = s, d(!0), e && jo.get(i)?.forEach((e) => e());
	});
	let f = ir(o, n);
	return j.useLayoutEffect(() => {
		let e = () => d(!0, !0), t = jo.get(i);
		t || jo.set(i, t = /* @__PURE__ */ new Set()), t.add(e);
		let n = or(o, () => {
			uo?.pending.has(l) || d(!1);
		}, l.current.props);
		return () => {
			t.delete(e), n();
		};
	}, [
		o,
		f,
		d
	]), c;
}
var X = (e) => typeof e == "object" ? e.kind : e, Po = (e, t) => {
	if (typeof e != "object") return;
	let [n, r = t] = e.from.split(".");
	return {
		slot: n,
		prop: r
	};
}, Fo = (e) => e.replace(/(^|-)(\w)/g, (e, t, n) => n.toUpperCase());
function Io(e, t) {
	let n = {}, r = {};
	for (let i in e) (i in t ? n : r)[i] = e[i];
	return [n, r];
}
var Lo = /* @__PURE__ */ new WeakMap();
function Ro(e) {
	let t = Lo.get(e);
	return t || Lo.set(e, t = {
		context: j.createContext(null),
		provides: /* @__PURE__ */ new Set(),
		keyed: /* @__PURE__ */ new Set()
	}), t;
}
function zo({ handle: e, children: t }) {
	let { context: n } = Ro(e.primitive), r = j.useMemo(() => ({
		handle: e,
		around: {}
	}), [e]);
	return /* @__PURE__ */ (0, G.jsx)(n.Provider, {
		value: r,
		children: t
	});
}
function Bo(e, t, n, r = {}, i = "div") {
	let a = typeof e == "function" ? e : e.primitive, { context: o, provides: s, keyed: c } = Ro(a), l = j.useContext(o), u = typeof e == "function" ? l?.handle : e;
	if (!u) throw Error(`The ${a.name} ${t} part must be used inside its root.`);
	let { render: d, ...f } = r, p = j.useMemo(() => ({
		handle: u,
		around: {}
	}), [u]), m = l?.handle === u ? l : p, h = c.has(t) ? {
		...n,
		value: n.id
	} : n, g = s.has(t) ? {
		handle: u,
		around: {
			...m.around,
			[t]: h
		},
		shown: {
			...m.shown,
			[t]: n
		}
	} : m, _ = No(u, t, n, g.shown), v = u.instance.part(t, n, !0);
	j.useLayoutEffect(() => () => pr(v, oo)(null), [v]);
	let y = yo(u, (e) => {
		if (!nr(v, n, e)) return;
		let t = Qa(d), r = j.isValidElement(t) ? t.props.id : void 0, i = r === void 0 ? f : {
			...f,
			id: r
		};
		return ko(v, n, i, e);
	}, g.shown), b = y ? $a(i, y, d, _) : null;
	return g === l ? b : /* @__PURE__ */ (0, G.jsx)(o.Provider, {
		value: g,
		children: b
	});
}
function Vo(e, t) {
	let n = jr(e), { context: r, provides: i, keyed: a } = Ro(e);
	for (let [e, t] of Object.entries(n.slots)) for (let n in t) {
		let r = Po(t[n], n);
		r && i.add(r.slot), X(t[n]) === "key" && a.add(e);
	}
	let o = Fo(e.name ?? ""), s = {};
	function c(r) {
		let [i, a] = Io(r, n.options), o = co(e, i);
		return t.root ? Bo(o, "root", ...Io(a, n.slots.root ?? {}), t.root) : /* @__PURE__ */ (0, G.jsx)(zo, {
			handle: o,
			children: r.children
		});
	}
	c.displayName = o, s.Root = c;
	for (let [i, a] of Object.entries(t)) {
		if (i === "root") continue;
		let t = n.slots[i] ?? {}, c = Object.keys(t).filter((e) => X(t[e]) === "id"), l = Object.keys(t).find((e) => X(t[e]) === "key"), u = (n) => {
			let [s, d] = Io(n, t);
			n.id !== void 0 && (d.id = n.id);
			for (let e of c) {
				let t = j.useId();
				s[e] ??= t;
			}
			let f = j.useContext(r);
			l && (s.id ??= f?.handle.api?.internal.keyOf(s[l]));
			for (let e in t) {
				let n = t[e], r = Po(n, e);
				if (!r || s[e] !== void 0) continue;
				let i = f?.around[r.slot];
				if (!i && n.required) throw Error(`<${u.displayName}> must be used inside <${o}${Fo(r.slot)}>.`);
				s[e] = i?.[r.prop];
			}
			return Bo(e, i, s, d, a);
		};
		u.displayName = o + Fo(i), s[Fo(i)] = u;
	}
	return s;
}
// node_modules/@ui-sdk/react/dist/button.js
function Ho({ disabled: e, focusableWhenDisabled: t, type: n, pendingAnnouncement: r, debug: i, onClick: a, render: o, ...s }) {
	let c = co(ai, {
		disabled: e,
		focusableWhenDisabled: t,
		type: n,
		pendingAnnouncement: r,
		debug: i
	}), l = (e) => {
		c.api.internal.press(e.nativeEvent, (t) => a?.(e, t)), e.nativeEvent.defaultPrevented && !e.isDefaultPrevented() && e.preventDefault();
	};
	return Bo(c, "root", {}, {
		...s,
		render: (e, t) => $a("button", {
			...e,
			onClick: l
		}, o, t)
	}, "button");
}
// src/components/liquid-glass/glass-button.tsx
var Uo = {
	sm: "h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",
	md: "h-10 gap-2 px-5 text-sm [&_svg]:size-4",
	lg: "h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",
	xl: "h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"
}, Wo = {
	clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
	tinted: ""
};
function Go({ children: e, material: t = "clear", size: n = "md", icon: r, iconPosition: i = "end", tint: a, pull: o = !0, asChild: s = !1, tempo: c, className: l = "", type: u = "button", ...d }) {
	let f = s ? `${j.Children.only(e).props.className ?? ""} ${l}` : l, p = `inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(f) ? "" : "rounded-full"} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${Uo[n]} ${Wo[t]}`, m = (e) => /* @__PURE__ */ (0, G.jsxs)(G.Fragment, { children: [
		/* @__PURE__ */ (0, G.jsx)(Ue, {
			material: t,
			tint: a,
			pull: o
		}),
		r && i === "start" && /* @__PURE__ */ (0, G.jsx)(ze, { children: r }),
		/* @__PURE__ */ (0, G.jsx)(ze, { children: e }),
		r && i === "end" && /* @__PURE__ */ (0, G.jsx)(ze, { children: r })
	] });
	if (s) {
		let t = j.Children.only(e);
		return (0, j.cloneElement)(t, {
			...d,
			"data-glass-host": "",
			"data-glass-tempo": c,
			className: `${p} ${t.props.className ?? ""} ${l}`
		}, m(t.props.children));
	}
	return /* @__PURE__ */ (0, G.jsx)(Ho, {
		"data-glass-host": "",
		"data-glass-tempo": c,
		type: u,
		className: `${p} ${l}`,
		...d,
		children: m(e)
	});
}
// src/components/liquid-glass/glass-slide-to-confirm.tsx
var Ko = 80, qo = {
	speed: .6,
	from: .5,
	window: 80
}, Jo = Ko * 1.35 / 120, Yo = .12, Xo = .2, Zo = .12, Qo = {
	omega: 17,
	zeta: .8
}, $o = .2, es = .74, ts = .043, ns = 1.35, rs = .8, is = {
	omega: 24,
	zeta: .32
}, as = .78, os = 16, ss = .75, cs = 1.15, ls = .2, us = .6, ds = "transition-[filter] duration-200 [[data-glass-traveling]_&]:[filter:drop-shadow(0_0_5px_rgb(255_255_255/0.35))]", fs = .8, ps = 6, ms = "inset(8px 0 round 999px)", hs = .9, gs = 4200, _s = {
	seconds: 2,
	spread: 2,
	reach: 75
}, vs = (e) => {
	let t = `linear-gradient(90deg,#0000,#000,#0000) center / ${2 * _s.spread * e}px 100% no-repeat`;
	return {
		mask: t,
		WebkitMask: t
	};
}, ys = .6, bs = {
	omega: 18,
	zeta: 1
}, xs = {
	omega: 40,
	zeta: 1
}, Ss = {
	omega: 20,
	zeta: 1
}, Cs = {
	omega: 30,
	zeta: 1
}, ws = .25, Ts = 4, Es = .75, Ds = .09, Os = .12, ks = 29, As = 18.7, js = .99, Ms = {
	omega: 13.4,
	zeta: 1
}, Ns = {
	omega: 22,
	zeta: .75
}, Ps = {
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
}, Fs = {
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round"
}, Is = [
	9.5,
	5.5,
	16,
	12,
	9.5,
	18.5
], Ls = [
	4.5,
	12.75,
	10.5,
	18.75,
	19.5,
	5.25
], Rs = (e) => {
	let t = Is.map((t, n) => +f(t, Ls[n], e).toFixed(2));
	return `M${t[0]} ${t[1]}L${t[2]} ${t[3]}L${t[4]} ${t[5]}`;
}, zs = () => /* @__PURE__ */ (0, G.jsx)("svg", {
	...Fs,
	strokeWidth: "2.5",
	"data-glass-spin": "",
	children: /* @__PURE__ */ (0, G.jsx)("path", { d: "M21 12a9 9 0 1 1-6.22-8.56" })
});
function Bs({ children: t, onConfirm: r, onConfirmError: a, pendingLabel: c, successLabel: d, errorLabel: p, threshold: m = .9, resetAfter: h = 0, hint: g = !0, shimmer: _ = !0, icon: v, size: y = "md", fillClassName: b = "bg-[#3291FF] text-white", fill: x = !0, mirror: S = !1, disabled: C = !1, className: w = "" }) {
	let T = Ps[y], [E, D] = (0, j.useState)("idle"), [O, k] = (0, j.useState)(!1), [A, ee] = (0, j.useState)(!1), M = (0, j.useRef)(null), N = (0, j.useRef)(null), P = (0, j.useRef)(null), F = (0, j.useRef)(!0), te = (0, j.useRef)(""), ne = (e) => {
		D("idle"), k(e), P.current?.unlock();
	}, I = async () => {
		ee(!0), k(!1), D("pending");
		try {
			await r(), F.current && D("success");
		} catch (e) {
			F.current && ne(!0), a?.(e);
		}
	}, L = O ? p ?? t : t, R = _ && !O && !C, re = (0, j.useRef)({
		run: I,
		threshold: m,
		hint: g,
		disabled: C,
		state: E,
		fill: x,
		mirror: S,
		shimmers: R
	});
	re.current = {
		run: I,
		threshold: m,
		hint: g,
		disabled: C,
		state: E,
		fill: x,
		mirror: S,
		shimmers: R
	}, (0, j.useEffect)(() => (F.current = !0, () => {
		F.current = !1;
	}), []), (0, j.useEffect)(() => P.current?.wake(), [E, R]), (0, j.useEffect)(() => {
		if (E !== "success" || !h) return;
		let e = setTimeout(() => ne(!1), h);
		return () => clearTimeout(e);
	}, [E, h]), (0, j.useEffect)(() => {
		let t = M.current, r = N.current, a = r?.getContext("2d");
		if (!t || !r || !a) return;
		let c = (e) => t.querySelector(`[data-glass-slide="${e}"]`), d = c("track"), p = c("bed"), m = c("label"), h = c("fill"), g = c("copy"), _ = c("status"), v = c("thumb"), y = c("disc"), b = c("done"), x = c("mark"), S = c("glyph"), C = c("spinner"), w = c("check");
		if (!d || !p || !m || !h || !g || !_ || !v || !y || !b || !x || !C || !w) return;
		let T = x.querySelector("[data-glass-slide=\"ink\"]"), E = w.querySelector("path"), D = o(), O = window.matchMedia("(prefers-reduced-motion: reduce)"), k = 0, A = 0, j = 0, ee = 0, F = 1, te = [
			1,
			1,
			1
		], ne = [
			.2,
			.57,
			1
		], I = [
			1,
			1,
			1
		], L = "none", R = re.current.state !== "idle", ie = R, ae = !1, oe = 0, z = 0, se = -1, ce = [], le = 0, B = 0, V = !1, H = !1, ue = "", U = {
			x: 0,
			v: 0
		}, de = {
			x: 0,
			v: 0
		}, fe = 1, pe = 1, W = 0, me = {
			x: 0,
			v: 0
		}, he = 8, ge = 8, _e = !1, ve = "", ye = !1, Se = !1, G = {
			x: 0,
			v: 0
		}, Ce = {
			x: +!!R,
			v: 0
		}, we = {
			x: 0,
			v: 0
		}, Te = {
			x: 0,
			v: 0
		}, Ee = {
			x: 0,
			v: 0
		}, De = {
			x: 0,
			v: 0
		}, Oe = {
			x: 0,
			v: 0
		}, ke = {
			x: 0,
			v: 0
		}, Ae = re.current.state === "success", je = "", Me = !1, Ne = !1, Pe = [], Fe = () => {
			let e = c("band"), t = e?.firstElementChild, n = !!e && !!t && re.current.shimmers && Xe.visible && !Me && !O.matches;
			if (n === Ne || (Ne = n, Pe.forEach((e) => e.cancel()), Pe = [], !n || !e || !t)) return;
			let r = `translateX(${_s.reach}%)`, i = `translateX(${-_s.reach}%)`, a = {
				duration: _s.seconds * 1e3,
				iterations: 1e400
			};
			Pe = [e.animate({ transform: [i, r] }, a), t.animate({ transform: [r, i] }, a)];
		}, Ie = null, Le = null, Re = "", ze = () => void (Re = ""), Be = (e, t) => {
			let n = Ne ? c("band") : null, r = n?.firstElementChild;
			if (!n || !r) return;
			let i = r.getBoundingClientRect(), a = n.getBoundingClientRect(), o = Math.ceil(i.width), s = Math.ceil(i.height), l = (Ie ??= document.createElement("canvas")).getContext("2d"), u = (Le ??= document.createElement("canvas")).getContext("2d");
			if (!l || !u || !o || !s) return;
			let d = Math.min(2, window.devicePixelRatio || 1);
			Ie.width = Math.ceil(o * d), Ie.height = Math.ceil(s * d);
			let f = getComputedStyle(r), p = `${o}|${s}|${d}|${r.textContent}|${f.color}|${f.font}|${f.letterSpacing}|${f.textTransform}|${f.direction}|${document.documentElement.lang}`;
			p !== Re && (Re = p, Le.width = Ie.width, Le.height = Ie.height, u.setTransform(d, 0, 0, d, 0, 0), be(u, r, { origin: i })), l.drawImage(Le, 0, 0), l.setTransform(d, 0, 0, d, 0, 0);
			let g = a.left + a.width / 2 - i.left, _ = _s.spread * (r.textContent ?? "").length, v = l.createLinearGradient(g - _, 0, g + _, 0);
			if (v.addColorStop(0, "rgba(0,0,0,0)"), v.addColorStop(.5, "#000"), v.addColorStop(1, "rgba(0,0,0,0)"), l.globalCompositeOperation = "destination-in", l.fillStyle = v, l.fillRect(0, 0, o, s), e.save(), ve !== "hidden") {
				let n = h.getBoundingClientRect().right - t.left;
				e.beginPath(), e.rect(n, -1e4, 2e4, 2e4), e.clip();
			}
			e.globalAlpha = Number(m.style.opacity || 1), e.drawImage(Ie, i.left - t.left, i.top - t.top, o, s), e.restore();
		}, Ve = () => {
			if (k = t.offsetWidth, A = t.offsetHeight, j = v.offsetWidth, ee = (A - j) / 2, F = Math.max(1, k - A), he = Math.max(0, -p.offsetTop), ge = Math.max(0, ee - h.offsetTop), t.style.setProperty("--glass-slide-ink", getComputedStyle(h).color), g.style.width = `${k - A}px`, ie && L === "none" && (U.x = de.x = F), D) {
				let e = D.resolveColor(getComputedStyle(y).backgroundColor);
				te = [
					e[0],
					e[1],
					e[2]
				];
				let n = D.resolveColor(getComputedStyle(b).backgroundColor);
				ne = [
					n[0],
					n[1],
					n[2]
				];
				let r = D.resolveColor(i(t.parentElement));
				I = [
					r[0],
					r[1],
					r[2]
				];
			}
		}, He = () => {
			let e = u(U.x / F), n = u(Ce.x), r = n * F, i = j / 2, a = L === "drag" ? 0 : Math.max(0, -U.x), o = Math.min(ls, cs * a / j), s = Math.max(U.x, -(ee + i * o));
			W = s;
			let c = Math.min(0, W + i * o), D = Math.max(0, de.x - r - c), O = Math.max(0, W - r - c), M = O - D, N = 12 * e, P = u(Math.abs(U.v) / (22 * j)), te = Math.min(os, ss * Math.min(ee, Math.max(0, -s))), ne = Math.min(os, as * Math.max(0, s - F));
			fe = (1 + Xo * P) * (1 - o) * (1 + Os * Oe.x), pe = (1 - Zo * P) * (1 + us * o) * (1 + Os * ke.x), y.style.scale = Math.abs(fe - 1) > .004 || Math.abs(pe - 1) > .004 ? `${fe.toFixed(3)} ${pe.toFixed(3)}` : "";
			let I = String(+((1 - .7 * e) * (1 - l(0, 1 / 3, n))).toFixed(3)), R = Math.max(0, me.x) * ts * A * (1 + rs * P), ie = ns * j / 2;
			v.style.translate = `${W.toFixed(2)}px`, d.style.left = `${(r - te).toFixed(2)}px`, d.style.right = `${(-ne).toFixed(2)}px`, h.style.translate = `${(r + c).toFixed(2)}px`, h.style.width = `${(Math.max(D, O) + j).toFixed(2)}px`;
			let ae = R * fs;
			if (M > .5 || ae > .02) {
				let e = D + i, t = O + i, n = (e) => ae * Math.exp(-(((e - t) / ie) ** 2)), r = Math.max(1, Math.round((e - i) / 6)), a = "", o = "";
				for (let t = 0; t <= r; t++) {
					let s = i + (e - i) * t / r, c = n(s);
					a += `L${s.toFixed(1)} ${(ge - c).toFixed(2)}`, o = `L${s.toFixed(1)} ${(ge + j + c).toFixed(2)}${o}`;
				}
				let s = e, c = "", l = "";
				if (M > .5) {
					let r = Math.min($o * M, es * i), a = (e + M / 2).toFixed(1), o = (ge + r).toFixed(2), u = (ge + j - r).toFixed(2);
					c = `C${a} ${o} ${a} ${o} ${t.toFixed(1)} ${(ge - n(t)).toFixed(2)}`, l = `C${a} ${u} ${a} ${u} ${e.toFixed(1)} ${(ge + j + n(e)).toFixed(2)}`, s = t;
				}
				let u = n(i), d = n(s), f = (e) => `A${i} ${(i + e).toFixed(2)} 0 0 1 `;
				h.style.clipPath = `path('M${i} ${(ge - u).toFixed(2)}${a}${c}${f(d)}${s.toFixed(1)} ${(ge + j + d).toFixed(2)}${l}${o}${f(u)}${i} ${(ge - u).toFixed(2)}Z')`, _e = !0;
			} else _e &&= (h.style.clipPath = ms, !1);
			let oe = Math.max(D, O) - .5, z = re.current.fill ? f(H ? u(G.x) : 0, 1, u(oe / ps)) : 0, se = z < .01 ? "hidden" : z > .99 ? "" : String(+z.toFixed(3));
			se !== ve && (ve = se, h.style.visibility = se === "hidden" ? "hidden" : "", h.style.opacity = se === "hidden" ? "" : se);
			let ce = k - r + te + ne;
			if (R > .02 && ce - A > 1) {
				let e = A / 2, t = ee + W + j / 2 - r + te, n = (e) => R * Math.exp(-(((e - t) / ie) ** 2)), i = Math.max(2, Math.round((ce - A) / 6)), a = "", o = "";
				for (let t = 0; t <= i; t++) {
					let r = e + (ce - A) * t / i, s = n(r);
					a += `L${r.toFixed(1)} ${(he - s).toFixed(2)}`, o = `L${r.toFixed(1)} ${(he + A + s).toFixed(2)}${o}`;
				}
				let s = n(e), c = n(ce - e), l = (t) => `A${e} ${(e + t).toFixed(2)} 0 0 1 `;
				p.style.clipPath = `path('M${e} ${(he - s).toFixed(2)}${a}${l(c)}${(ce - e).toFixed(1)} ${(he + A + c).toFixed(2)}${o}${l(s)}${e} ${(he - s).toFixed(2)}Z')`, Se = !0;
			} else Se &&= (p.style.clipPath = ms, !1);
			m.style.translate = `${N.toFixed(2)}px`, m.style.opacity = I, Me = +I < .01, g.style.translate = `${(N - r - c).toFixed(2)}px`, g.style.opacity = I, _.style.opacity = String(+l(.5, 1, n).toFixed(3));
			let le = +u(we.x).toFixed(3), B = +u(Te.x).toFixed(3), V = +u(Ee.x).toFixed(3), ye = +u(De.x).toFixed(3), be = `${le} ${B} ${V} ${ye} ${H}`;
			if (be !== je) {
				if (je = be, b.style.opacity = H ? "0" : String(+Math.sqrt(B).toFixed(3)), p.style.opacity = B > 0 ? String(+(1 - B).toFixed(3)) : "", y.style.opacity = B > 0 && !H ? String(+(1 - B).toFixed(3)) : "", x.style.opacity = String(+((1 - le) * (1 - ye)).toFixed(3)), C.style.opacity = String(le), w.style.opacity = String(+((1 - le) * ye).toFixed(3)), T && E) {
					let e = Rs(V);
					T.setAttribute("d", e), E.setAttribute("d", e);
				} else if (S) {
					let e = ye > 0 && ye < 1;
					S.style.scale = e ? String(+f(1, ws, ye).toFixed(3)) : "", S.style.filter = e ? `blur(${+(Ts * ye).toFixed(2)}px)` : "", w.style.scale = e ? String(+f(ws, 1, ye).toFixed(3)) : "", w.style.filter = e ? `blur(${+(Ts * (1 - ye)).toFixed(2)}px)` : "";
				}
			}
			let xe = String(Math.round(e * 100));
			xe !== ue && t.setAttribute("aria-valuenow", ue = xe);
		}, Ue = () => {
			H && (H = !1, G.x = G.v = 0, delete t.dataset.glassMoving, delete t.dataset.glassTraveling, Xe.dirty = !0);
		}, We = () => {
			!H && D && Xe.visible && !O.matches && (Ve(), H = !0);
		}, K = () => {
			R = !0, L = "none", t.style.cursor = "";
		}, Ge = (n, r) => {
			let i = R ? F : 0;
			L === "drag" ? i = oe < 0 ? ee * oe / (j / 2 - oe) : Math.min(oe, F) : L === "keys" ? i = B * F : L === "hold" && (le = r ? 1 : Math.min(1, le + n / hs), i = le * F, le >= 1 && K());
			let a = !1;
			if (r) U.x = de.x = i, U.v = de.v = me.x = me.v = 0, Ue();
			else {
				let r = L === "drag" || L === "hold";
				L !== "none" && (ye = !1);
				let o = s(U, i, r ? e.drag : ye ? Ns : e.slide, n);
				o || (ye = !1);
				let c = H && (r || Math.abs(U.x - i) > j * .06), l = H && s(G, +!!c, e.press, n);
				if (H) {
					let e = R && L === "none" && !re.current.fill && G.x > .5;
					!c && !e ? delete t.dataset.glassTraveling : "glassMoving" in t.dataset && (t.dataset.glassTraveling = "");
				}
				let u = s(de, U.x, Qo, n), d = s(me, +!!r, is, n);
				a = o || l || u || d;
			}
			R && !ie && !ae && Math.abs(U.x - F) <= j * .06 && (ie = !0, V = !0, re.current.run());
			let o = +!!ie, c = !1;
			r ? (Ce.x = o, Ce.v = 0) : c = s(Ce, o, Ms, n);
			let l = !1;
			ae && Ce.x <= Ds && (ae = R = !1, l = ye = !0);
			let u = re.current.state, d = u === "success" && L === "none" && Ce.x > js;
			d && !Ae && !r && (Oe.v += ks, ke.v += As, D?.light(Xe, {
				on: y,
				press: !0,
				brief: !0
			})), Ae = d;
			let f = +(u === "pending" && Ce.x > ys), p = d || u !== "success" && Te.x > .5 && Ce.x > Es ? 1 : 0, m = +!!d, h = !1;
			if (r) we.x = f, Te.x = De.x = p, Ee.x = m, Oe.x = ke.x = 0, we.v = Te.v = Ee.v = De.v = Oe.v = ke.v = 0;
			else {
				let t = s(we, f, f ? bs : xs, n), r = s(Te, p, xs, n), i = s(Ee, m, Ss, n), a = s(De, p, T ? xs : Cs, n), o = s(Oe, 0, e.hoverX, n), c = s(ke, 0, e.hoverY, n);
				h = t || r || i || a || o || c;
			}
			He(), Fe();
			let g = Ne && H && G.x > .05;
			return a || c || h || l || g || L === "hold" && !r;
		}, Ke = 0, qe = 0, Je = (e) => {
			Ke = 0;
			let t = qe ? Math.min((e - qe) / 1e3, 1 / 30) : 1 / 60;
			qe = e, Ge(t, O.matches) ? Ke = requestAnimationFrame(Je) : qe = 0;
		}, Ye = () => {
			D ? D.wake() : Ke ||= requestAnimationFrame(Je);
		}, Xe = {
			canvas: r,
			ctx: a,
			dirty: !1,
			visible: !1,
			step: Ge,
			lens: (e) => {
				if (!H || !D) return null;
				e && (Ve(), ze());
				let i = u(G.x, -.12, 1.15), a = u(G.x), o = 1 - a, s = re.current.state === "idle" ? 0 : 72, c = Math.round(j * .75 + 12) + os + s, l = Math.round(j * .3 + 6) + s, d = Math.round(j * 1.1 + 8) + s, p = t.getBoundingClientRect(), m = ee + W + j / 2, h = D;
				return {
					left: -c,
					top: -l,
					width: k + 2 * c,
					height: A + l + d,
					unit: j / Ko,
					cx: c + m,
					cy: l + A / 2,
					hx: j / 2 * (1 + Yo * i) * fe,
					hy: j / 2 * (1 + Yo * i) * pe,
					radius: 999,
					bodyX: 0,
					bevel: f(Ko * .42, 62 * Jo, a),
					shadow: .12 * f(.55, 1, a),
					shadowSoftness: 34 * Jo * f(.6, 1, a),
					shadowOffset: 22 * Jo * f(.5, 1, a),
					strength: 1,
					color: n(te, ne, u(Te.x)),
					surface: I,
					edgeClear: 0,
					refraction: {
						paint: (e) => {
							e.translate(c, l), be(e, t, {
								origin: p,
								skip: (e) => e === r || e === v || e.dataset.glassSlide === "band",
								onStale: () => {
									Xe.dirty = !0, h.wake();
								}
							}), Be(e, p);
						},
						refract: f(6, 37, a) * Jo * f(.06, 1, a),
						magnify: .12 * a,
						dispersion: .12 * a,
						blurCenter: f(.35, 4, o),
						blurEdge: f(2.2, 4, o),
						frost: o,
						part: !0
					},
					cursorLight: !0,
					pointerLight: !0,
					reflection: re.current.mirror ? {
						height: j,
						paint: (e, t) => {
							xe(e, document.body, {
								left: p.left - c,
								top: p.top - l,
								width: k + 2 * c,
								height: A + l + d
							}, t, {
								skip: (e) => e === r || e === v || e.hasAttribute("data-glass-skip"),
								onStale: () => {
									Xe.dirty = !0, h.wake();
								}
							});
						}
					} : void 0,
					screenX: p.left + m,
					screenY: p.top + A / 2
				};
			},
			drawn: () => {
				!H || "glassMoving" in t.dataset || (t.dataset.glassMoving = "", (L !== "none" || G.x > .05) && (t.dataset.glassTraveling = ""));
			},
			lost: () => {
				D = null, Ue(), Ye();
			}
		}, Ze = () => !R && !re.current.disabled && re.current.state === "idle", Qe = (e) => e.clientX - t.getBoundingClientRect().left, $e = (e) => {
			if (L !== "drag" || e.pointerId !== se) return;
			oe = Qe(e) - z;
			let t = e.timeStamp;
			for (ce.push({
				x: oe,
				t
			}); ce.length > 2 && t - ce[0].t > qo.window;) ce.shift();
			oe >= F && K(), Ye();
		}, et = (e) => {
			if (L !== "drag" || e.pointerId !== se) return;
			se = -1, t.style.cursor = "";
			let n = u(oe, 0, F) / F, r = ce[0], i = r && e.timeStamp - r.t > 0 && e.timeStamp - r.t <= qo.window * 2 ? (oe - r.x) / (e.timeStamp - r.t) : 0;
			ce = [], e.type === "pointerup" && (n >= re.current.threshold || n >= qo.from && i >= qo.speed) ? K() : L = "none", Ye();
		}, tt = (e) => {
			if (e.button !== 0 || L === "drag" || !Ze()) return;
			let n = Qe(e), r = ee + U.x;
			if (!(n < r - 10 || n > r + j + 10)) {
				V = !0, L = "drag", se = e.pointerId, z = n - U.x, oe = U.x, ce = [{
					x: U.x,
					t: e.timeStamp
				}];
				try {
					t.setPointerCapture(e.pointerId);
				} catch {}
				t.style.cursor = "grabbing", We(), Ye();
			}
		}, q = (e) => {
			if (!Ze()) return;
			let t = e.key, n = t === "ArrowRight" || t === "ArrowUp" ? .1 : t === "ArrowLeft" || t === "ArrowDown" ? -.1 : t === "PageUp" ? .25 : t === "PageDown" ? -.25 : 0, r = t === " " || t === "Enter";
			(n || r || t === "Home" || t === "End") && (e.preventDefault(), L === "drag" || r && e.repeat || (V = !0, r ? (L = "hold", le = u(U.x / F)) : (B = t === "Home" ? 0 : t === "End" ? 1 : u((L === "keys" ? B : 0) + n), L = "keys", B >= .999 ? K() : B <= .001 && (L = "none")), We(), Ye()));
		}, nt = () => {
			(L === "hold" || L === "keys") && (L = "none", Ye());
		}, rt = (e) => {
			L === "hold" && (e.key === " " || e.key === "Enter") && nt();
		};
		P.current = {
			unlock: () => {
				R && (ie = !1, ae = !0, L = "none", Ye());
			},
			wake: () => {
				Fe(), Ye();
			}
		}, t.addEventListener("pointerdown", tt), t.addEventListener("pointermove", $e), t.addEventListener("pointerup", et), t.addEventListener("pointercancel", et), t.addEventListener("keydown", q), t.addEventListener("keyup", rt), t.addEventListener("blur", nt);
		let it = new IntersectionObserver(([e]) => {
			Xe.visible = e.isIntersecting, Xe.visible && (We(), Xe.dirty = !0, Ye()), Fe();
		});
		it.observe(t);
		let at = new ResizeObserver(() => {
			Ve(), He(), H && (Xe.dirty = !0), Ye();
		});
		at.observe(t), document.fonts?.addEventListener("loadingdone", ze);
		let ot = setInterval(() => {
			!V && re.current.hint && Ze() && L === "none" && Xe.visible && !O.matches && !document.hidden && (U.v = 8 * j, Ye());
		}, gs);
		return Ve(), He(), D?.add(Xe), () => {
			D?.remove(Xe), cancelAnimationFrame(Ke), clearInterval(ot), Pe.forEach((e) => e.cancel()), a.clearRect(0, 0, r.width, r.height), it.disconnect(), at.disconnect(), document.fonts?.removeEventListener("loadingdone", ze), t.removeEventListener("pointerdown", tt), t.removeEventListener("pointermove", $e), t.removeEventListener("pointerup", et), t.removeEventListener("pointercancel", et), t.removeEventListener("keydown", q), t.removeEventListener("keyup", rt), t.removeEventListener("blur", nt), t.style.cursor = "", delete t.dataset.glassMoving, delete t.dataset.glassTraveling, t.style.removeProperty("--glass-slide-ink"), P.current = null;
		};
	}, []);
	let ie = A ? { "data-glass-in": "" } : {}, ae = E === "pending" ? c ?? "" : E === "success" ? d ?? "" : "";
	ae && (te.current = ae);
	let oe = "absolute flex items-center justify-center overflow-hidden px-2", z = "absolute inset-0 flex items-center justify-center opacity-0";
	return /* @__PURE__ */ (0, G.jsxs)("div", {
		ref: M,
		role: "slider",
		tabIndex: C ? -1 : 0,
		"aria-label": t,
		"aria-valuemin": 0,
		"aria-valuemax": 100,
		"aria-valuenow": E === "idle" ? 0 : 100,
		"aria-valuetext": ae || void 0,
		"aria-busy": E === "pending",
		"aria-disabled": C || E !== "idle" || void 0,
		"data-glass-host": "",
		"data-state": E,
		"data-disabled": C ? "" : void 0,
		className: `relative isolate block w-full cursor-grab touch-pan-y [-webkit-tap-highlight-color:transparent] rounded-full font-medium whitespace-nowrap text-neutral-600 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 aria-disabled:cursor-default data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:text-neutral-300 ${T.host} ${w}`,
		children: [
			/* @__PURE__ */ (0, G.jsx)(He, {}),
			/* @__PURE__ */ (0, G.jsx)("canvas", {
				ref: N,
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
			/* @__PURE__ */ (0, G.jsxs)("span", {
				"aria-hidden": !0,
				"data-glass-slide": "track",
				className: "absolute inset-y-0 right-0 left-0",
				children: [
					/* @__PURE__ */ (0, G.jsx)("span", {
						"data-glass-slide": "bed",
						className: "absolute inset-x-0 -inset-y-2 rounded-full bg-black/[0.06] dark:bg-white/[0.1]",
						style: { clipPath: ms }
					}),
					/* @__PURE__ */ (0, G.jsx)("span", {
						"data-glass-slide": "done",
						className: `absolute inset-0 rounded-full opacity-0 ${b}`
					}),
					/* @__PURE__ */ (0, G.jsx)("span", {
						"data-glass-slide": "status",
						className: "absolute top-0 right-full flex h-full items-center pr-3 text-neutral-900 opacity-0 dark:text-white",
						children: /* @__PURE__ */ (0, G.jsx)("span", {
							...ie,
							children: te.current
						}, te.current)
					})
				]
			}),
			/* @__PURE__ */ (0, G.jsx)("span", {
				"aria-hidden": !0,
				"data-glass-slide": "label",
				className: `${oe} inset-y-0 right-0 ${T.label} ${O ? "text-red-600 dark:text-red-400" : ""}`,
				children: R ? /* @__PURE__ */ (0, G.jsxs)("span", {
					className: "relative",
					children: [/* @__PURE__ */ (0, G.jsx)("span", {
						className: "motion-safe:text-neutral-400 dark:motion-safe:text-neutral-500",
						children: L
					}), /* @__PURE__ */ (0, G.jsx)("span", {
						"data-glass-slide": "band",
						className: "absolute inset-0 [transform:translateX(-75%)] text-black motion-reduce:hidden dark:text-white",
						style: vs(L.length),
						children: /* @__PURE__ */ (0, G.jsx)("span", {
							className: "absolute inset-0 [transform:translateX(75%)]",
							children: L
						})
					})]
				}) : L
			}),
			/* @__PURE__ */ (0, G.jsx)("span", {
				"aria-hidden": !0,
				"data-glass-slide": "fill",
				className: `absolute -top-1 left-1 overflow-hidden rounded-full ${T.fill} ${b}`,
				style: { clipPath: ms },
				children: /* @__PURE__ */ (0, G.jsx)("span", {
					"data-glass-slide": "copy",
					className: `${oe} top-1 ${T.copy}`,
					children: L
				})
			}),
			/* @__PURE__ */ (0, G.jsxs)("span", {
				"aria-hidden": !0,
				"data-glass-slide": "thumb",
				className: `absolute top-1 left-1 z-40 flex items-center justify-center text-neutral-900 transition-colors duration-150 ${x ? "[[data-glass-traveling]_&]:text-[color:var(--glass-slide-ink)]" : "dark:[[data-glass-traveling]_&]:text-white"} [&_svg]:shrink-0 ${T.thumb}`,
				children: [
					/* @__PURE__ */ (0, G.jsx)("span", {
						"data-glass-slide": "disc",
						className: "absolute inset-0 rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.14),0_3px_8px_rgb(0_0_0/0.12)] [[data-glass-moving]_&]:opacity-0"
					}),
					/* @__PURE__ */ (0, G.jsx)("span", {
						"data-glass-slide": "mark",
						className: `relative flex ${S ? ds : ""}`,
						children: /* @__PURE__ */ (0, G.jsx)("span", {
							"data-glass-slide": "glyph",
							className: "flex",
							children: v ?? /* @__PURE__ */ (0, G.jsx)("svg", {
								...Fs,
								strokeWidth: "2.25",
								children: /* @__PURE__ */ (0, G.jsx)("path", {
									"data-glass-slide": "ink",
									d: Rs(0)
								})
							})
						})
					}),
					/* @__PURE__ */ (0, G.jsx)("span", {
						"data-glass-slide": "spinner",
						className: z,
						children: /* @__PURE__ */ (0, G.jsx)(zs, {})
					}),
					/* @__PURE__ */ (0, G.jsx)("span", {
						"data-glass-slide": "check",
						className: `${z} text-[color:var(--glass-slide-ink)]`,
						children: /* @__PURE__ */ (0, G.jsx)("svg", {
							...Fs,
							strokeWidth: v ? 2.5 : 2.25,
							children: /* @__PURE__ */ (0, G.jsx)("path", { d: Rs(1) })
						})
					})
				]
			}),
			/* @__PURE__ */ (0, G.jsx)("span", {
				role: "status",
				className: "sr-only",
				children: ae || (O ? p ?? "" : "")
			})
		]
	});
}
// src/components/liquid-glass/glass-card.tsx
var Vs = {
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
}, Hs = "0 16.5px 36px rgba(0, 0, 0, 0.08), 0 26.4px 55.9px rgba(0, 0, 0, 0.08)", Us = .85, Ws = {
	tintColor: "#282828",
	tint: .62,
	borderColor: "#ffffff",
	borderAlpha: .45,
	outlineColor: "#000000",
	outlineAlpha: .17
}, Gs = 3, Ks = {
	clear: "border border-transparent bg-white/(--glass-card-tint) text-neutral-900 backdrop-blur-(--glass-card-blur) backdrop-saturate-150 dark:border-white/45 dark:bg-[#282828]/(--glass-card-tint-dark) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
	tinted: ""
};
function qs({ children: e, material: t = "clear", tint: n, blur: r = Gs, live: i = !1, optics: a, className: o = "", style: s, ...c }) {
	let l = /(^|\s)!?rounded-/.test(o) ? "" : "rounded-[28px]", u = {
		"--glass-card-tint": `${Math.min(1, Math.max(0, n ?? Us)) * 100}%`,
		"--glass-card-tint-dark": `${Math.min(1, Math.max(0, n ?? Ws.tint)) * 100}%`,
		"--glass-card-blur": `${Math.max(0, r)}px`
	}, d = (0, j.useMemo)(() => ({
		...Vs,
		...a,
		dark: {
			tintColor: Ws.tintColor,
			tint: n ?? Ws.tint,
			borderColor: a?.borderColor ?? Ws.borderColor,
			borderAlpha: a?.borderAlpha ?? Ws.borderAlpha,
			outlineColor: a?.outlineColor ?? Ws.outlineColor,
			outlineAlpha: a?.outlineAlpha ?? Ws.outlineAlpha,
			...a?.dark
		}
	}), [a, n]);
	return /* @__PURE__ */ (0, G.jsxs)("div", {
		"data-glass-host": "",
		className: `${l} ${Ks[t]} ${o}`,
		style: {
			...u,
			...s
		},
		...c,
		children: [
			/* @__PURE__ */ (0, G.jsx)(Ue, {
				material: t,
				tint: n ?? Us,
				blur: r,
				live: i,
				swell: !1,
				optics: d
			}),
			/* @__PURE__ */ (0, G.jsx)("span", {
				"aria-hidden": !0,
				className: "pointer-events-none absolute inset-0 rounded-[inherit]",
				style: {
					zIndex: -2,
					boxShadow: Hs
				}
			}),
			e
		]
	});
}
// node_modules/@ui-sdk/core/dist/foundation/platform/keyboard.js
var Js = /* @__PURE__ */ new WeakMap();
function Ys(e, t, n) {
	let r = Math.max(0, t.layoutHeight - t.offsetTop - t.height);
	return Math.abs(t.height - t.layoutHeight) <= 1 && Js.set(e, t.scale), n > 0 ? Math.round(Math.min(n, r)) : t.scale > (Js.get(e) ?? 1) + .01 ? 0 : Math.round(r);
}
function Xs(e, t) {
	let n = e.ownerDocument.defaultView, r = n?.visualViewport;
	if (!n || !r) return () => {};
	let i = null, a = (r) => {
		let a = Ys(n, r, 0), o = i !== null && a !== i;
		i = a, o && t?.before(), e.style.setProperty("--keyboard-inset", `${a}px`), e.style.setProperty("--visual-viewport-height", `${Math.round(r.height)}px`), a > 0 ? e.setAttribute("data-keyboard", "") : e.removeAttribute("data-keyboard"), o && t?.after();
	}, o = tc.get(n);
	a(o && o.layoutHeight - o.offsetTop - o.height <= 1 ? o : Zs(n, r));
	let s = ec(n, r, a);
	return () => {
		s(), e.style.removeProperty("--keyboard-inset"), e.style.removeProperty("--visual-viewport-height"), e.removeAttribute("data-keyboard");
	};
}
function Zs(e, t) {
	return {
		width: t.width,
		layoutHeight: e.innerHeight,
		height: t.height,
		offsetTop: t.offsetTop,
		scale: t.scale
	};
}
var Qs = /* @__PURE__ */ new WeakMap();
function $s(e, t) {
	let n = /* @__PURE__ */ new Set(), r = (r) => {
		let i = Zs(e, t);
		for (let e of n) e(i, r);
	};
	t.addEventListener("resize", r), t.addEventListener("scroll", r);
	let i = {
		followers: n,
		stop: () => {
			t.removeEventListener("resize", r), t.removeEventListener("scroll", r), Qs.delete(t);
		}
	};
	return Qs.set(t, i), i;
}
function ec(e, t, n) {
	let { followers: r, stop: i } = Qs.get(t) ?? $s(e, t);
	return r.add(n), () => {
		r.delete(n) && !r.size && i();
	};
}
var tc = /* @__PURE__ */ new WeakMap(), nc = 8;
function rc(e, t, n) {
	return e === "up" ? -n : e === "down" ? n : e === "left" ? -t : t;
}
function ic(e) {
	return Math.sign(e) * 4 * Math.log1p(Math.abs(e) / 4);
}
function ac(e, t, n, r) {
	let i = (e, t, n) => e < 0 && r.includes(t) || e > 0 && r.includes(n) ? e : ic(e);
	return n === "x" ? {
		x: i(e, "left", "right"),
		y: 0
	} : {
		x: 0,
		y: i(t, "up", "down")
	};
}
function oc({ x: e, y: t, velocityX: n, velocityY: r, directions: i, threshold: a = 40, flick: o = .3 }) {
	for (let s of i) {
		let i = rc(s, e, t), c = rc(s, n, r);
		if (i >= a || i > nc && c >= o) return s;
	}
	return null;
}
function sc(e, t, n) {
	if (Math.hypot(e, t) < nc) return;
	let r = Math.abs(e) > Math.abs(t) ? "x" : "y";
	return (r === "x" ? n.some((e) => e === "left" || e === "right") : n.some((e) => e === "up" || e === "down")) ? r : null;
}
function cc(e, t, n, r, i) {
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
			let t = sc(e.clientX - a.x, e.clientY - a.y, r);
			if (t !== void 0) return t !== null && (s = t, i.onStart(s), !0);
		},
		onMove: ({ x: e, y: t, event: n }) => {
			o.push({
				x: e,
				y: t,
				time: n.timeStamp
			}), o.length > 2 && o.shift(), i.onMove(ac(e - a.x, t - a.y, s, r));
		},
		onEnd: (e, t) => {
			let [n, c] = o, l = c ? Math.max(1, c.time - n.time) : 1e400, u = e.clientX - a.x, d = e.clientY - a.y, f = t ? null : oc({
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
var lc = "@layer ui-sdk {\n:where([data-slot=\"toast-region\"]) { position: fixed; z-index: 2147483000; display: flex; flex-direction: column; max-width: 100vw }\n:where([data-slot=\"toast-region\"][data-side=\"bottom\"]) { bottom: calc(var(--keyboard-inset, 0px) + env(safe-area-inset-bottom, 0px)) }\n:where([data-slot=\"toast-region\"][data-side=\"top\"]) { top: env(safe-area-inset-top, 0px) }\n:where([data-slot=\"toast-region\"][data-align=\"start\"]) { inset-inline-start: env(safe-area-inset-left, 0px) }\n:where([data-slot=\"toast-region\"][data-align=\"end\"]) { inset-inline-end: env(safe-area-inset-right, 0px) }\n:where([data-slot=\"toast-region\"][data-align=\"center\"]) { left: 50%; translate: -50% 0 }\n:where([data-slot=\"toast-list\"]) { margin: 0; padding: 0; list-style: none }\n}";
function uc(e) {
	wn(e, "ui-sdk-toast-defaults", lc);
}
function dc(e, t, n) {
	let r = [e === "top" ? "up" : "down"];
	return t === "end" && r.push(n ? "left" : "right"), t === "start" && r.push(n ? "right" : "left"), r;
}
function fc(e, t) {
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
function pc(e) {
	let { style: t } = e, n = t.getPropertyValue("height"), r = t.getPropertyPriority("height");
	t.setProperty("height", "auto", "important");
	let i = getComputedStyle(e), a = parseFloat(i.height);
	if (i.boxSizing !== "border-box") for (let e of ["Top", "Bottom"]) a += parseFloat(i[`padding${e}`]) + parseFloat(i[`border${e}Width`]);
	return t.setProperty("height", n, r), getComputedStyle(e).height, a;
}
function mc(e, t, n) {
	Number.isNaN(n) ? e.style.removeProperty(t) : e.style.setProperty(t, `${n}px`);
}
function hc(e, t, n) {
	let r = e.indexOf(t), i = e.filter((e) => e !== t);
	return i.length ? i[Math.min(Math.max(r, 0), i.length - 1)] : n;
}
function gc(e) {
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
function _c(e, t) {
	let n = e.ownerDocument, r = n.defaultView ?? window, i = () => t.away("page-hide", n.visibilityState === "hidden"), a = [
		kn(e, "pointerenter", (e) => e.pointerType !== "touch" && t.hover(!0)),
		kn(e, "pointerleave", (e) => e.pointerType !== "touch" && t.hover(!1)),
		kn(e, "focusin", (n) => {
			let r = n.relatedTarget;
			t.focus(!0, r && !e.contains(r) ? r : void 0);
		}),
		kn(e, "focusout", (r) => {
			let i = r.relatedTarget;
			i ? !e.contains(i) && t.focus(!1) : queueMicrotask(() => (!n.hasFocus() || !e.contains(n.activeElement)) && t.focus(!1));
		}),
		kn(r, "blur", () => setTimeout(() => n.activeElement?.tagName !== "IFRAME" && t.away("window-blur", !0))),
		kn(r, "focus", () => t.away("window-blur", !1))
	];
	return n.addEventListener("visibilitychange", i), n.visibilityState === "hidden" && t.away("page-hide", !0), () => {
		a.forEach((e) => e()), n.removeEventListener("visibilitychange", i);
	};
}
// node_modules/@ui-sdk/core/dist/components/toast/toast-timers.js
function vc(e, t = () => Date.now()) {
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
var yc = (e, t) => e.find((e) => e.toast.id === t), bc = (e) => e.alwaysExpanded || e.hovered || e.focused, xc = (e) => e.some((e) => !e.leaving), Sc = (e) => ({
	items: [],
	toaster: e.toaster ?? Ga,
	side: e.side ?? "bottom",
	align: e.align ?? "end",
	maxVisible: e.maxVisible ?? 3,
	alwaysExpanded: !!e.expanded,
	shortcut: e.shortcut === void 0 ? "F6" : e.shortcut,
	label: e.label,
	hovered: !1,
	focused: !1,
	buttons: {}
}), Cc = (e) => ({
	toaster: e.toaster ?? Ga,
	side: e.side ?? "bottom",
	align: e.align ?? "end",
	maxVisible: e.maxVisible ?? 3,
	alwaysExpanded: !!e.expanded,
	shortcut: e.shortcut === void 0 ? "F6" : e.shortcut,
	label: e.label
});
function wc(e) {
	let { store: t, options: n, onDestroy: r, element: i } = e, a = wa(r), o = ti(), s = () => t.get().toaster, c = n(), l = vc((e) => b(e, "timeout")), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), f, p, m = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Map(), v = null, y = !1, b = (e, t, n) => Ua(s()).close(e, t, n);
	Gt(e, () => {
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
		t.set({ items: c }), S();
		for (let e of i) u.get(e.id) !== e.version && (u.set(e.id, e.version), d.add(e.id));
		let l = new Set(r.map((e) => e.id));
		for (let e of u.keys()) l.has(e) || u.delete(e);
		d.size && w();
	}
	function S() {
		let e = t.get().items.filter((e) => !e.leaving);
		l.update(e.map(({ toast: e }) => ({
			id: e.id,
			version: e.version,
			duration: e.duration,
			held: g.has(e.id)
		})), new Set(s().toasts().map((e) => e.id)));
	}
	function C(e) {
		let t = [i("title", e.id), i("description", e.id)].filter((e) => !!e && !e.hidden);
		if (t.length) return t.map((e) => wi(e).trim()).filter(Boolean).join(". ");
		let n = i("root", e.id);
		return n ? wi(n).trim() : [e.title, e.description].filter((e) => typeof e == "string").join(". ");
	}
	function w() {
		let e = Date.now();
		p ??= e, clearTimeout(f), f = setTimeout(T, Math.max(0, Math.min(100, p + 400 - e)));
	}
	function T() {
		f = void 0, p = void 0;
		let e = {
			polite: [],
			assertive: []
		};
		for (let n of t.get().items) {
			if (n.leaving || !d.has(n.toast.id)) continue;
			let t = C(n.toast);
			t && e[n.toast.priority].push(t);
		}
		d.clear();
		for (let t of ["assertive", "polite"]) e[t].length && la(e[t].join(". "), { priority: t });
	}
	function E(e) {
		m.delete(e);
		let { items: n } = t.get();
		n.some((t) => t.leaving && t.toast.id === e) && t.set({ items: n.filter((t) => !(t.leaving && t.toast.id === e)) }), yc(t.get().items, e) || j(e);
	}
	function D() {
		for (let e of t.get().items) {
			let t = e.toast.id, n = m.get(t);
			if (!e.leaving) {
				n && (n(), m.delete(t));
				continue;
			}
			if (n) continue;
			let r = i("root", t);
			r ? (r.contains(ui(r.ownerDocument)) && O(r), m.set(t, ea(r, () => E(t)))) : (m.set(t, () => {}), queueMicrotask(() => E(t)));
		}
		k();
	}
	function O(n) {
		let { items: r } = t.get();
		hc(ra(e, "root").filter(({ el: e, key: t }) => e === n || !yc(r, t)?.leaving).map(({ el: e }) => e), n, v?.isConnected ? v : void 0)?.focus({ preventScroll: !0 });
	}
	function k() {
		let e = i("region");
		if (!e) return;
		let { items: n } = t.get(), r = fc(n.map((e) => ({
			id: e.toast.id,
			index: e.index,
			leaving: e.leaving
		})), h);
		r.front !== void 0 && mc(e, "--toast-front-height", r.front), mc(e, "--toast-stack-height", r.total), e.style.setProperty("--toast-count", String(r.layout.size));
		for (let [e, t] of r.layout) {
			let n = i("root", e);
			if (!n) continue;
			n.style.setProperty("--toast-index", String(t.index)), mc(n, "--toast-offset", t.offset);
			let r = h.get(e);
			r !== void 0 && mc(n, "--toast-height", r);
		}
	}
	function A(e, n, r) {
		let i = { ...t.get().buttons };
		r ? (i[e] = r, _.set(e, n)) : (delete i[e], _.delete(e)), t.set({ buttons: i });
	}
	function j(e) {
		let n = [..._].filter(([, t]) => t === e).map(([e]) => e);
		if (!n.length) return;
		let r = { ...t.get().buttons };
		for (let e of n) delete r[e], _.delete(e);
		t.set({ buttons: r });
	}
	function ee(e, t) {
		t ? g.add(e) : g.delete(e), S();
	}
	function M() {
		let n = i("region");
		if (!n) return !1;
		let r = ui(n.ownerDocument);
		if (r && n.contains(r)) return N(), !0;
		let a = ra(e, "root").find(({ key: e }) => !yc(t.get().items, e)?.leaving);
		return a ? (v = r, y = !0, a.el.focus({ preventScroll: !0 }), !0) : !1;
	}
	function N() {
		y = !1, v?.isConnected && v.focus({ preventScroll: !0 });
	}
	let P = (e) => l.pause(e), F = (e) => l.resume(e);
	function te(e) {
		let n = e.ownerDocument;
		na(n, ["[data-slot=\"toast-region\"]"]), ca(n), uc(n);
		let r = () => {
			if (!e.isConnected) return requestAnimationFrame(r);
			try {
				e.showPopover();
			} catch {}
		};
		ci() && (e.setAttribute("popover", "manual"), r());
		let i = [
			z(),
			Ai(e),
			Xs(e),
			_c(e, {
				hover: (e) => {
					t.set({ hovered: e }), e ? P("item-hover") : F("item-hover");
				},
				focus: (e, n) => {
					e && !t.get().focused && n && (v = n), e || (y = !1), t.set({ focused: e }), e ? P("focus-in") : F("focus-in");
				},
				away: (e, t) => t ? P(e) : F(e)
			})
		], a = null, o = () => {}, s = () => {
			let n = t.get().shortcut || null;
			n !== a && (o(), a = n, o = n ? Pa(n, () => M(), {
				layer: e,
				allowInInput: /^F\d+$/i.test(n),
				when: () => xc(t.get().items),
				description: "Move focus to notifications"
			}) : () => {});
		};
		return s(), i.push(t.subscribe(s), () => o()), k(), () => {
			i.forEach((e) => e());
			for (let e of [
				"item-hover",
				"focus-in",
				"window-blur",
				"page-hide"
			]) F(e);
			t.set({
				hovered: !1,
				focused: !1
			});
		};
	}
	function ne(e, t) {
		if (e.key !== "Tab" || !y) return;
		let n = Wi(t), r = e.shiftKey ? n[0] : n.at(-1);
		e.target === r && v?.isConnected && (e.preventDefault(), N());
	}
	function I(e) {
		let t = i("root", e);
		if (!t) return;
		let n = (t) => {
			let n = i(t, e);
			return n && !n.hidden ? n.id : void 0;
		};
		pa(t, {
			"aria-labelledby": n("title"),
			"aria-describedby": n("description")
		}, "toast-labels");
	}
	function L(e, n) {
		let r = [yc(t.get().items, n)?.leaving ? () => {} : Ki(e)];
		I(n);
		let i = !0, a, o = !1, s = () => {
			let r = yc(t.get().items, n);
			if (!i || o || !r || r.leaving || !e.isConnected) return;
			let a = e.getAnimations().filter((e) => "transitionProperty" in e && e.transitionProperty === "height");
			if (a.length) {
				o = !0, Promise.allSettled(a.map((e) => e.finished)).then(() => {
					o = !1, s();
				});
				return;
			}
			let c = pc(e);
			h.get(n) !== c && (h.set(n, c), k());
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
		}, kn(e, "pointerdown", (t) => R(e, n, t))), k(), () => r.forEach((e) => e());
	}
	function R(e, n, r) {
		let i = yc(t.get().items, n)?.toast;
		if (!a.accepts(r) || !i || i.dismissible === !1 || r.target?.closest("input, textarea, select, [contenteditable]:not([contenteditable='false'])")) return;
		let { side: o, align: s } = t.get(), c = dc(o, s, si(e));
		r.pointerType === "mouse" && gc(r) || cc(a, e, r, c, {
			onStart: () => {
				e.ownerDocument.getSelection()?.removeAllRanges(), e.setAttribute("data-swiping", ""), P("swipe");
			},
			onMove: ({ x: t, y: n }) => {
				e.style.setProperty("--toast-swipe-x", `${t}px`), e.style.setProperty("--toast-swipe-y", `${n}px`);
			},
			onEnd: (t, r) => {
				e.removeAttribute("data-swiping"), F("swipe"), t && b(n, "swipe", r) ? e.setAttribute("data-swipe-direction", t) : (e.style.removeProperty("--toast-swipe-x"), e.style.removeProperty("--toast-swipe-y"));
			}
		});
	}
	function re(n, r, i, a, s, c) {
		if (t.get().buttons[n]?.pending) return;
		let l = o(s, c);
		Wt((e) => i?.(c, e), l, {
			pending: (t) => {
				A(n, r, { pending: t }), ee(r, t), Ir(e, "pending", t, {
					reason: s,
					source: l
				});
			},
			done: () => {
				t.get().buttons[n] && A(n, r, void 0), a && b(r, s, c);
			},
			failed: (t) => {
				A(n, r, {
					pending: !1,
					error: t
				}), Ir(e, "error", t, {
					reason: s,
					source: l
				});
			}
		});
	}
	let ie = 0, ae = () => {};
	l.pause("detached");
	function oe(e) {
		let t = e.subscribe(x), n = Ua(e).attachRegion(c.placed ?? !0);
		return () => {
			t(), n();
		};
	}
	function z() {
		if (ie++ === 0) {
			let e = s(), n = oe(e), r = t.get().maxVisible, i = t.subscribe(() => {
				let { maxVisible: i, toaster: a } = t.get();
				(a !== e || i !== r) && (a !== e && (n(), n = oe(e = a)), r = i, x()), D();
			});
			ae = () => {
				n(), i();
			}, x(), F("detached");
		}
		let e = !0;
		return () => {
			e && (e = !1, --ie > 0 || (ae(), P("detached")));
		};
	}
	return r(() => {
		ae(), l.destroy(), clearTimeout(f), m.forEach((e) => e());
	}), {
		focus: M,
		pause: P,
		resume: F,
		internal: {
			bindRegion: te,
			bindToast: L,
			regionKeydown: ne,
			label: I,
			press: re,
			close: b,
			toaster: s,
			connect: z
		}
	};
}
var Tc = wc, Ec = (e) => ({
	region: e({
		role: (e) => xc(e.items) ? "region" : void 0,
		roles: ["region"],
		attrs: (e) => {
			let t = xc(e.items);
			return {
				"aria-label": t ? e.label ?? "Notifications" : void 0,
				"aria-keyshortcuts": t && e.shortcut ? gi(e.shortcut) : void 0,
				"data-side": e.side,
				"data-align": e.align,
				"data-expanded": bc(e) ? "" : void 0
			};
		},
		state: (e) => ({
			side: e.side,
			align: e.align,
			expanded: bc(e),
			toasts: e.items
		}),
		on: { keydown: (e, { el: t, api: n }) => t && n.internal.regionKeydown(e, t) },
		bind: (e, { api: t }) => t.internal.bindRegion(e)
	}),
	list: e({}),
	root: e({
		present: (e, { key: t }) => !!yc(e.items, t),
		attrs: (e, { key: t }) => {
			let n = yc(e.items, t);
			return n ? {
				tabindex: "0",
				"data-type": n.toast.type,
				"data-front": n.index === 0 ? "" : void 0,
				"data-expanded": bc(e) ? "" : void 0,
				style: n.toast.dismissible === !1 ? void 0 : "touch-action:none"
			} : {};
		},
		state: (e, { key: t }) => {
			let n = yc(e.items, t);
			return {
				type: n?.toast.type ?? "default",
				index: n?.index ?? 0,
				front: !!n && n.index === 0,
				expanded: bc(e),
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
		attrs: (e, { id: t, key: n }) => ({ id: `${t}-${Di(n)}-title` }),
		bind: (e, { key: t, api: n }) => (n.internal.label(t), () => queueMicrotask(() => n.internal.label(t)))
	}),
	description: e({
		props: { id: {
			kind: "string",
			from: "root"
		} },
		attrs: (e, { id: t, key: n }) => ({ id: `${t}-${Di(n)}-description` }),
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
		attrs: (e, { key: t }) => Dc(e.buttons[t]),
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
		attrs: (e, { key: t }) => Dc(e.buttons[t]),
		state: (e, { key: t }) => ({
			pending: !!e.buttons[t]?.pending,
			error: e.buttons[t]?.error
		}),
		press: ({ key: e, props: t, api: n }, r) => n.internal.press(e, t.toast, t.action, !0, "close-press", r)
	})
});
function Dc(e) {
	return {
		"data-pending": e?.pending ? "" : void 0,
		"aria-busy": e?.pending ? "true" : void 0,
		"aria-disabled": e?.pending ? "true" : void 0
	};
}
// node_modules/@ui-sdk/core/dist/components/toast/toast.js
function Oc(e) {
	if (e !== null) return e === "none" || e === "" ? null : e;
}
var kc = /* @__PURE__ */ kr({
	name: "toast",
	options: {
		toaster: "value",
		side: "string",
		align: "string",
		maxVisible: "number",
		expanded: "boolean",
		shortcut: Oc,
		pendingAnnouncement: "string",
		placed: "boolean",
		label: "string"
	},
	state: Sc,
	sync: Cc,
	controlled: [],
	api: (e) => Tc(e),
	slots: (e) => Ec(e),
	agent: {
		actions: ["pause"],
		shown: (e) => xc(e.items)
	}
}), Ac = j.createContext(void 0);
function jc(e, t) {
	return /* @__PURE__ */ (0, G.jsx)(Mc, {
		element: e,
		container: t
	});
}
function Mc({ element: e, container: t }) {
	let n = li(t), [r] = j.useState(Nc);
	j.useInsertionEffect(() => {
		n && r.placed(n);
	}, [r, n]);
	let i = e, a = j.cloneElement(i, { ref: Za(i.props.ref ?? null, r.track) }), o = t ? /* @__PURE__ */ (0, G.jsx)(Ac.Provider, {
		value: t,
		children: a
	}) : a;
	return /* @__PURE__ */ (0, G.jsxs)(G.Fragment, { children: [/* @__PURE__ */ (0, G.jsx)(Pc, {
		tree: r,
		target: n
	}), n ? (0, Ti.createPortal)(o, n) : o] });
}
function Nc() {
	let e = [], t = !1, n, r = null, i = () => queueMicrotask(() => {
		if (e = e.filter((e) => e.isConnected), t || n) return;
		let r = e.map(Fc);
		r.length && (n = () => r.forEach((e) => e()));
	}), a = (t) => {
		t instanceof HTMLElement && !e.includes(t) && (e = [...e.filter((e) => e.isConnected), t]);
	};
	return {
		track: a,
		placing(e) {
			r = e.lastChild;
		},
		placed(e) {
			if (e.lastChild === r) return;
			let n = r ? r.parentNode === e ? r.nextSibling : e.lastChild : e.firstChild;
			for (let e = n; e; e = e.nextSibling) a(e);
			t || i();
		},
		shown() {
			t = !0, n?.(), n = void 0;
		},
		hidden() {
			t = !1, i();
		}
	};
}
function Pc({ tree: e, target: t }) {
	return j.useInsertionEffect(() => {
		t && e.placing(t);
	}, [e, t]), j.useLayoutEffect(() => (e.shown(), e.hidden), [e]), null;
}
function Fc(e) {
	let t = e.ownerDocument;
	e.contains(t.activeElement) && t.activeElement.blur();
	for (let t of [e, ...e.querySelectorAll("[popover]")]) try {
		t.hidePopover();
	} catch {}
	let { style: n } = e;
	if (n.display === "none") return () => {};
	let r = n.getPropertyValue("display"), i = n.getPropertyPriority("display");
	return n.setProperty("display", "none", "important"), () => n.setProperty("display", r, i);
}
// node_modules/@ui-sdk/react/dist/toast-parts.js
var Ic = j.createContext(null);
function Lc(e) {
	let t = j.useContext(Ic);
	if (!t) throw Error(`${e} must be used inside <Toast>, in a <ToastRegion>.`);
	return t;
}
function Rc(e) {
	return /* @__PURE__ */ (0, G.jsx)(zc, {
		...e,
		placed: !0
	});
}
function zc({ toaster: e, side: t, align: n, maxVisible: r, expanded: i, shortcut: a, pendingAnnouncement: o, debug: s, placed: c, container: l, children: u, "aria-label": d, ...f }) {
	let p = co(kc, {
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
	}), m = (e) => /* @__PURE__ */ (0, G.jsx)("ol", {
		..._o(p, "list"),
		children: e.toasts.map((e) => {
			let t = e.toast;
			return /* @__PURE__ */ (0, G.jsx)(Ic.Provider, {
				value: {
					region: p,
					toast: t
				},
				children: u ? u(t, e) : /* @__PURE__ */ (0, G.jsx)(Bc, { toast: t })
			}, t.id);
		})
	}), h = Bo(p, "region", {}, {
		...f,
		children: m
	}, "section");
	return h && jc(h, l);
}
function Bc({ toast: e }) {
	return /* @__PURE__ */ (0, G.jsxs)(Vc, { children: [
		/* @__PURE__ */ (0, G.jsxs)("div", { children: [e.title != null && /* @__PURE__ */ (0, G.jsx)(Hc, {}), e.description != null && /* @__PURE__ */ (0, G.jsx)(Uc, {})] }),
		e.action && /* @__PURE__ */ (0, G.jsx)(Gc, {}),
		e.cancel && /* @__PURE__ */ (0, G.jsx)(qc, {
			action: e.cancel.onCancel,
			children: e.cancel.label
		})
	] });
}
function Vc(e) {
	let { region: t, toast: n } = Lc("Toast");
	return Bo(t, "root", { id: n.id }, e, "li");
}
function Hc({ children: e, ...t }) {
	let { toast: n } = Lc("ToastTitle"), r = e ?? n.title;
	return r == null ? null : /* @__PURE__ */ (0, G.jsx)(Wc, {
		text: "title",
		...t,
		children: r
	});
}
function Uc({ children: e, ...t }) {
	let { toast: n } = Lc("ToastDescription"), r = e ?? n.description;
	return r == null ? null : /* @__PURE__ */ (0, G.jsx)(Wc, {
		text: "description",
		...t,
		children: r
	});
}
function Wc({ text: e, ...t }) {
	let { region: n, toast: r } = Lc("ToastTitle");
	return Bo(n, e, { id: r.id }, t);
}
function Gc(e) {
	let { toast: t } = Lc("ToastAction");
	return t.action || e.onAction ? /* @__PURE__ */ (0, G.jsx)(Kc, { ...e }) : null;
}
function Kc({ onAction: e, dismiss: t, children: n, ...r }) {
	let { region: i, toast: a } = Lc("ToastAction"), o = a.action?.href;
	return Bo(i, "action", {
		id: j.useId(),
		toast: a.id,
		onAction: e,
		dismiss: t
	}, {
		...o ? { href: o } : { type: "button" },
		...r,
		children: n ?? a.action?.label
	}, o ? "a" : "button");
}
function qc({ action: e, ...t }) {
	let { region: n, toast: r } = Lc("ToastClose");
	return Bo(n, "close", {
		id: j.useId(),
		toast: r.id,
		action: e
	}, {
		type: "button",
		...t
	}, "button");
}
var Jc = Ga, Yc = {
	span: 420,
	reach: 1.15,
	in: 360,
	release: 220,
	run: 1100,
	ramp: 140,
	ringIn: 120,
	peek: .08,
	tight: 28,
	pull: .16,
	falloff: .45,
	haze: 16,
	crest: 22,
	trough: 8,
	wake: 14,
	split: 2
}, Xc = 120, Zc = "#version 300 es\nin vec2 aPos;\nout vec2 vUV;\nvoid main() {\n  vUV = aPos * 0.5 + 0.5;\n  vUV.y = 1.0 - vUV.y;\n  gl_Position = vec4(aPos, 0.0, 1.0);\n}", Qc = "#version 300 es\nprecision highp float;\nin vec2 vUV;\nout vec4 outColor;\nuniform sampler2D uPage;\nuniform vec2  uRes;     // the field, CSS px\nuniform float uDpr;\nuniform vec2  uO;       // the point, CSS px from the field's top left\nuniform float uSpan;    // the length the lean is measured by, CSS px\nuniform float uReach;   // where the field ends, CSS px from the point\nuniform float uScale;   // 0..1, how hard the page moves, by the span\nuniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)\nuniform float uHaze;    // 0..1, how much the gather softens\nuniform float uFront;   // the crest, CSS px from the point\nuniform float uWidth;   // crest half-width, CSS px\nuniform float uRing;    // 0..1, ripple strength (fades as it travels)\nuniform vec2  uLean;    // the pull at the point, and the share of the span it fades over\nuniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px\nuniform float uSplit;   // how far apart the colours are read at the crest, CSS px\nuniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)\nuniform float uKeepR;   // its corner radius, CSS px\n\nvec4 page(vec2 p, float lod) {\n  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);\n}\n\nvec4 soft(vec2 p, float r) {\n  if (r < 0.4) return page(p, 0.0);\n  float lod = max(0.0, log2(r * uDpr / 5.0));\n  vec4 acc = page(p, lod);\n  for (int i = 1; i < 16; i++) {\n    float fi = float(i);\n    float a = fi * 2.39996;\n    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);\n  }\n  return acc / 16.0;\n}\n\nvoid main() {\n  vec2 px = vUV * uRes;\n  vec2 d = px - uO;\n  float dist = length(d);\n  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);\n  // The field ends where nothing is moved any more: past it the page itself shows.\n  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);\n\n  // Gather: read further out near the point, so the page there is drawn in towards it. The\n  // softening rings it: the point is where something is about to stand, and the blur comes in around it.\n  float near = exp(-dist / (uLean.y * uSpan));\n  vec2 move = d * uGather * uLean.x * near;\n  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);\n\n  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the\n  // surface ripples and springs flat. It runs out of the point, every way alike.\n  float u = (dist - uFront) / uWidth;\n  float crest = exp(-u * u);\n  float trough = exp(-pow((u + 2.6) / 1.4, 2.0));\n  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;\n  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.\n  blur += uWave.w * uScale * uRing * exp(-pow((u * 0.5 + 0.2) / 0.9, 2.0));\n\n  move *= within;\n  blur *= within;\n\n  // The picture shows only where it differs from the page under it.\n  float shown = smoothstep(0.2, 1.2, length(move) + blur);\n  // What was pressed is left as it is, live: the page leans in around it.\n  if (uKeep.z > 0.0) {\n    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;\n    shown *= smoothstep(-0.5, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);\n  }\n  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as\n  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three\n  // exponentials a pixel, and the compiler then rounds one value in two million another way.)\n  if (shown <= 0.0) {\n    outColor = vec4(0.0);\n    return;\n  }\n\n  vec2 sp = px + move;\n  vec4 col = soft(sp, blur);\n\n  // A hairline of colour either side of the crest, as soft as the page around it.\n  float split = crest * uRing * uSplit * uScale * within;\n  if (split > 0.3) {\n    float lod = max(0.0, log2(blur * uDpr / 5.0));\n    col.r = page(sp + dir * split, lod).r;\n    col.b = page(sp - dir * split, lod).b;\n  }\n\n  outColor = vec4(col.rgb * shown, shown);\n}", $c = .19;
function el(e, t, n, r) {
	let i = (r) => r * e * Math.exp(-r / n) + t * Math.exp(-2 * r / n);
	if (e * n / Math.E + t * Math.exp(-96 / n) < $c) return 0;
	if (i(r) >= $c) return r;
	let a = Math.min(n, r);
	if (i(a) < $c) return a;
	let o = r;
	for (let e = 0; e < 24; e++) {
		let e = (a + o) / 2;
		i(e) >= $c ? a = e : o = e;
	}
	return o;
}
var tl;
function nl() {
	if (tl !== void 0) return tl;
	tl = null;
	let e = document.createElement("canvas"), t = e.getContext("webgl2", {
		alpha: !0,
		premultipliedAlpha: !0,
		antialias: !1
	}), n = document.createElement("canvas"), r = n.getContext("2d");
	if (!t || !r) return null;
	let i = (e, n) => {
		let r = t.createShader(e);
		return r ? (t.shaderSource(r, n), t.compileShader(r), r) : null;
	}, a = i(t.VERTEX_SHADER, Zc), o = i(t.FRAGMENT_SHADER, Qc), s = t.createProgram();
	if (!a || !o || !s) return null;
	if (t.attachShader(s, a), t.attachShader(s, o), t.linkProgram(s), !t.getProgramParameter(s, t.LINK_STATUS)) {
		for (let e of [a, o]) t.getShaderParameter(e, t.COMPILE_STATUS) || console.warn("[liquid-glass] gather shader failed to compile", t.getShaderInfoLog(e));
		return null;
	}
	t.useProgram(s), t.bindBuffer(t.ARRAY_BUFFER, t.createBuffer()), t.bufferData(t.ARRAY_BUFFER, new Float32Array([
		-1,
		-1,
		3,
		-1,
		-1,
		3
	]), t.STATIC_DRAW);
	let c = t.getAttribLocation(s, "aPos");
	t.enableVertexAttribArray(c), t.vertexAttribPointer(c, 2, t.FLOAT, !1, 0, 0), t.uniform1i(t.getUniformLocation(s, "uPage"), 0);
	let l = {};
	for (let e of [
		"uRes",
		"uDpr",
		"uO",
		"uSpan",
		"uReach",
		"uScale",
		"uGather",
		"uHaze",
		"uFront",
		"uWidth",
		"uRing",
		"uLean",
		"uWave",
		"uSplit",
		"uKeep",
		"uKeepR"
	]) l[e] = t.getUniformLocation(s, e);
	return e.setAttribute("aria-hidden", "true"), e.setAttribute("data-glass-skip", ""), e.setAttribute("data-glass-gather", ""), e.style.cssText = "position:fixed;z-index:2147482999;pointer-events:none;margin:0", e.addEventListener("webglcontextlost", () => {
		rl?.end(), tl = null;
	}), tl = {
		canvas: e,
		gl: t,
		at: l,
		tex: null,
		tw: 0,
		th: 0,
		picture: n,
		ctx: r
	}, tl;
}
var rl = null, il = (e) => e * e * (3 - 2 * e);
function al(e, t, n, r) {
	if (!ol()) return null;
	let a = o(), s = nl();
	if (!a || !s) return null;
	let { canvas: c, gl: l, at: d, picture: f, ctx: p } = s, m = Math.max(120, t.span ?? Yc.span), h = m * Yc.reach, g = Math.max(0, Math.floor(e.x - h)), _ = Math.max(0, Math.ceil(t.above ?? 0), Math.floor(e.y - h)), v = Math.min(innerWidth, Math.ceil(e.x + h)), y = Math.min(innerHeight, Math.ceil(e.y + h)), b = v - g, x = y - _;
	if (b < 8 || x < 8) return null;
	let S = Math.min(2, devicePixelRatio || 1), C = rl?.gather ?? 0;
	rl?.end();
	let w = (e) => e.hasAttribute("data-glass-skip") || !!t.skip?.(e), T = !1, E = () => {
		T = !1, p.setTransform(S, 0, 0, S, 0, 0), p.fillStyle = i(document.body), p.fillRect(0, 0, b, x), be(p, document.body, {
			origin: {
				left: g,
				top: _
			},
			region: {
				left: g,
				top: _,
				right: v,
				bottom: y
			},
			skip: w,
			onStale: () => void (T = !0)
		}), l.texSubImage2D(l.TEXTURE_2D, 0, 0, 0, l.RGBA, l.UNSIGNED_BYTE, f), l.generateMipmap(l.TEXTURE_2D);
	}, D = () => document.getAnimations().some((e) => {
		if (e.playState !== "running") return !1;
		let t = e.effect?.target;
		if (!t) return !1;
		for (let e = t; e; e = e.parentElement) if (w(e)) return !1;
		let n = t.getBoundingClientRect();
		return n.width > 0 && n.height > 0 && n.right > g && n.left < v && n.bottom > _ && n.top < y;
	});
	f.width = Math.round(b * S), f.height = Math.round(x * S), c.width = f.width, c.height = f.height, c.style.left = `${g}px`, c.style.top = `${_}px`, c.style.width = `${b}px`, c.style.height = `${x}px`, l.viewport(0, 0, c.width, c.height), l.activeTexture(l.TEXTURE0), !s.tex || s.tw !== f.width || s.th !== f.height ? (s.tex && l.deleteTexture(s.tex), s.tex = l.createTexture(), l.bindTexture(l.TEXTURE_2D, s.tex), l.texParameteri(l.TEXTURE_2D, l.TEXTURE_WRAP_S, l.CLAMP_TO_EDGE), l.texParameteri(l.TEXTURE_2D, l.TEXTURE_WRAP_T, l.CLAMP_TO_EDGE), l.texParameteri(l.TEXTURE_2D, l.TEXTURE_MAG_FILTER, l.LINEAR), l.texParameteri(l.TEXTURE_2D, l.TEXTURE_MIN_FILTER, l.LINEAR_MIPMAP_LINEAR), l.texStorage2D(l.TEXTURE_2D, Math.floor(Math.log2(Math.max(f.width, f.height))) + 1, l.RGBA8, f.width, f.height), s.tw = f.width, s.th = f.height) : l.bindTexture(l.TEXTURE_2D, s.tex), E();
	let O = performance.now(), k = u(m / 600, .25, 1), A = .5 * h / Math.sqrt(Yc.tight);
	l.uniform2f(d.uRes, b, x), l.uniform1f(d.uDpr, S), l.uniform2f(d.uO, e.x - g, e.y - _), l.uniform1f(d.uSpan, m), l.uniform1f(d.uReach, h), l.uniform1f(d.uScale, k), l.uniform1f(d.uWidth, A);
	let j = Yc.pull, ee = Yc.falloff * m, M = (t.haze ?? Yc.haze) * k;
	l.uniform2f(d.uLean, j, Yc.falloff), l.uniform4f(d.uWave, t.haze ?? Yc.haze, Yc.crest, Yc.trough, Yc.wake), l.uniform1f(d.uSplit, Yc.split);
	let N = t.keep && parseFloat(getComputedStyle(t.keep).borderTopLeftRadius) || 0, P = "", F = () => {
		let e = t.keep?.getBoundingClientRect(), n = e ? `${e.left},${e.top},${e.width},${e.height}` : "";
		e && n !== P && (P = n, l.uniform4f(d.uKeep, e.left + e.width / 2 - g, e.top + e.height / 2 - _, e.width / 2, e.height / 2), l.uniform1f(d.uKeepR, Math.min(e.width / 2, e.height / 2, N)));
	};
	l.uniform4f(d.uKeep, 0, 0, 0, 0), l.uniform1f(d.uKeepR, 0), F();
	let te = performance.now(), ne = !1, I = () => {}, L = () => {
		ne || (ne = !0, I(), removeEventListener("scroll", R, { capture: !0 }), removeEventListener("resize", L), c.remove(), rl === re && (rl = null));
	}, R = () => {
		r?.() || L();
	}, re = {
		end: L,
		gather: C
	};
	rl = re;
	let ie = !0;
	return addEventListener("scroll", R, {
		capture: !0,
		passive: !0
	}), addEventListener("resize", L), l.clearColor(0, 0, 0, 0), l.clear(l.COLOR_BUFFER_BIT), document.body.appendChild(c), I = a.drive(() => {
		if (ne) return !1;
		let i = performance.now();
		r?.() || (T ? E() : i - O >= Xc && (O = i, D() && E())), t.keep?.isConnected && !r?.() && F();
		let a = n(i - te, C, h);
		if (!a) return L(), !1;
		re.gather = a.gather;
		let o = a.ring > 0 ? h : el(Math.abs(a.gather) * j, Math.abs(a.haze) * M, ee, h);
		if (o <= 0) return ie || (ie = !0, l.clearColor(0, 0, 0, 0), l.clear(l.COLOR_BUFFER_BIT)), !0;
		ie = !1, l.uniform1f(d.uGather, a.gather), l.uniform1f(d.uHaze, a.haze), l.uniform1f(d.uFront, a.front), l.uniform1f(d.uRing, a.ring), l.clearColor(0, 0, 0, 0), l.clear(l.COLOR_BUFFER_BIT);
		let s = Math.max(0, Math.floor((e.x - g - o - 1) * S)), u = Math.min(c.width, Math.ceil((e.x - g + o + 1) * S)), f = Math.max(0, Math.floor((e.y - _ - o - 1) * S)), p = Math.min(c.height, Math.ceil((e.y - _ + o + 1) * S)), m = u - s < c.width || p - f < c.height;
		return m && (l.enable(l.SCISSOR_TEST), l.scissor(s, c.height - p, Math.max(0, u - s), Math.max(0, p - f))), l.drawArrays(l.TRIANGLES, 0, 3), m && l.disable(l.SCISSOR_TEST), !0;
	}), {
		end: L,
		canvas: c
	};
}
function ol() {
	return typeof window > "u" || document.hidden || matchMedia("(prefers-reduced-motion: reduce)").matches ? !1 : !!o() && !!nl();
}
function sl(e, t = {}) {
	let n = 1, r = al(e, t, (e, t, r) => {
		if (e < Yc.in) {
			let r = e / Yc.in;
			return n = t + (1 - t) * il(r) * r, {
				gather: n,
				haze: n,
				front: 0,
				ring: 0
			};
		}
		let i = e - Yc.in, a = u(i / Yc.run);
		if (a >= 1) return null;
		let o = n * Math.max(0, 1 - i / Yc.release) ** 2;
		return {
			gather: o,
			haze: o,
			front: (Yc.peek + (1 - Yc.peek) * (1 - (1 - a) ** 2.4)) * r,
			ring: (1 - a) ** 1.2 * il(u(i / Yc.ramp)) * il(u(i / Yc.ringIn))
		};
	});
	return r && r.end;
}
// src/components/liquid-glass/glass-toast.tsx
var cl = .6, ll = 10.25, ul = {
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
}, dl = {
	tintColor: "#000000",
	borderColor: "#ffffff",
	borderAlpha: .79
}, fl = {
	x: 96,
	y: 240,
	fixedWidth: !0
}, pl = 10, ml = 44, hl = 54, gl = {
	x: 40,
	top: 50,
	bottom: 40,
	rampX: 143,
	rampTop: 120,
	rampBottom: 0,
	layers: 4,
	peak: 2
};
function _l(e, t) {
	let n = Math.max(1, Math.round(gl.layers)), r = n * (n + 1) * (2 * n + 1) / 6, i = Math.max(0, e * gl.peak);
	return Array.from({ length: n }, (e, a) => {
		let o = (e, t, r = 0) => `${(Math.max(0, e) * t / n - r).toFixed(1)}px`, s = `linear-gradient(to right, transparent ${o(gl.rampX, a, t.left)}, #000 ${o(gl.rampX, a + 1, t.left)}, #000 calc(100% - ${o(gl.rampX, a + 1, t.right)}), transparent calc(100% - ${o(gl.rampX, a, t.right)}))`, c = `linear-gradient(to bottom, transparent ${o(gl.rampTop, a)}, #000 ${o(gl.rampTop, a + 1)}, #000 calc(100% - ${o(gl.rampBottom, a + 1)}), transparent calc(100% - ${o(gl.rampBottom, a)}))`;
		return {
			blur: `blur(${(i * (a + 1) / Math.sqrt(r)).toFixed(2)}px)`,
			mask: `${s}, ${c}`
		};
	});
}
var vl = {
	wait: .5,
	from: .8,
	mass: 1,
	stiffness: 256,
	damping: 19.2,
	haze: 40
}, yl = {
	time: .15,
	blur: 10,
	scale: 1.03
}, bl = 48;
function xl({ mass: e, stiffness: t, damping: n }) {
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
var Sl = "border border-black/8 bg-white/(--glass-toast-tint) text-neutral-900 backdrop-blur-(--glass-toast-blur) backdrop-saturate-150 dark:border-white/8 dark:bg-black/(--glass-toast-tint) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900", Cl = "absolute inset-x-0 origin-bottom z-[calc(100-var(--glass-toast-index,var(--toast-index)))] h-[calc(var(--glass-toast-open)*var(--toast-height)+(1-var(--glass-toast-open))*var(--toast-front-height))] data-[front]:h-(--toast-height) [translate:var(--toast-swipe-x,0px)_calc(var(--y)+var(--toast-swipe-y,0px))] [scale:calc(1-(1-var(--glass-toast-open))*var(--glass-toast-index,var(--toast-index))*0.05)]", wl = "top-0 [--y:calc(var(--glass-toast-open)*(var(--glass-toast-offset,var(--toast-offset))+var(--glass-toast-index,var(--toast-index))*var(--glass-toast-gap)+var(--glass-toast-head))+(1-var(--glass-toast-open))*var(--glass-toast-index,var(--toast-index))*10px)]", Tl = "bottom-0 [--glass-toast-after:max(0,var(--glass-toast-count,var(--toast-count))-1-var(--glass-toast-index,var(--toast-index)))] [--y:calc(-1*(var(--glass-toast-open)*(var(--glass-toast-stack,var(--toast-stack-height))-var(--glass-toast-offset,var(--toast-offset))-var(--toast-height,0px)+var(--glass-toast-after)*var(--glass-toast-gap))+(1-var(--glass-toast-open))*var(--glass-toast-after)*10px))]", El = "[transition:translate_.45s_cubic-bezier(.22,1,.36,1),scale_.45s_cubic-bezier(.22,1,.36,1),height_.45s_cubic-bezier(.22,1,.36,1),opacity_.25s_ease-out] data-[arriving]:[transition:opacity_.2s_ease-out_var(--glass-toast-wait),scale_var(--glass-toast-time,.6s)_var(--glass-toast-spring,linear(0,0.094,0.303,0.54,0.752,0.914,1.02,1.076,1.094,1.089,1.07,1.048,1.027,1.011,1,0.993,0.991,0.991,0.993,0.995,1))_var(--glass-toast-wait),translate_.45s_cubic-bezier(.22,1,.36,1),height_.45s_cubic-bezier(.22,1,.36,1)] data-[starting-style]:opacity-0 data-[starting-style]:[transition:none] data-[starting-style]:data-[front]:[scale:var(--glass-toast-from,0.8)] data-[ending-style]:opacity-0 motion-safe:data-[ending-style]:[scale:calc((1-(1-var(--glass-toast-open))*var(--glass-toast-index,var(--toast-index))*0.05)*var(--glass-toast-leave-scale,1.03))] data-[ending-style]:[transition:opacity_var(--glass-toast-leave,.15s)_ease-out,scale_var(--glass-toast-leave,.15s)_ease-out,translate_.3s_cubic-bezier(.32,.72,0,1)] data-[ending-style]:data-[swipe-direction=left]:[translate:-110%_var(--y)] data-[ending-style]:data-[swipe-direction=right]:[translate:110%_var(--y)] data-[ending-style]:data-[swipe-direction=up]:[translate:0_calc(var(--y)-100%)] data-[ending-style]:data-[swipe-direction=down]:[translate:0_calc(var(--y)+100%)] data-[swiping]:[transition:none] motion-reduce:[transition-property:opacity]! motion-reduce:[transition-delay:0s]!", Dl = "inline-flex h-8 shrink-0 cursor-pointer items-center justify-center rounded-full px-3.5 text-[13px] font-semibold whitespace-nowrap outline-none transition-[background-color,scale,opacity] duration-150 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] active:scale-[0.97] motion-reduce:active:scale-100 data-[pending]:opacity-60", Ol = (0, j.createContext)(null);
function kl() {
	let e = (0, j.useRef)(/* @__PURE__ */ new Set()), t = (0, j.useRef)(/* @__PURE__ */ new WeakMap()), n = (0, j.useRef)({
		running: !1,
		still: 0,
		release: null
	});
	return (0, j.useEffect)(() => () => n.current.release?.(), []), (r) => {
		r && e.current.add(r);
		let i = n.current;
		if (i.still = 0, i.running) return;
		let a = o();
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
var Al = /* @__PURE__ */ new Set();
function jl(e, t) {
	(0, j.useEffect)(() => {
		let n = {
			toaster: e,
			place: t
		};
		Al.add(n);
		let r = new Set(e.toasts().map((e) => e.id)), i = e.subscribe(() => {
			let n = e.toasts().map((e) => e.id), i = n.some((e) => !r.has(e));
			if (r = new Set(n), i) for (let n of Al) n.place !== t && n.toaster !== e && n.toaster.toasts().length && n.toaster.dismiss();
		});
		return () => {
			i(), Al.delete(n);
		};
	}, [e, t]);
}
function Ml({ children: e, gather: t = !0, offset: n = 16, title: r, labels: i, tint: a = cl, blur: o = ll, optics: s, className: c = "", side: l = "top", align: u = "end", expanded: d = !1, toaster: f, ...p }) {
	let m = kl();
	jl(f ?? Jc, `${l} ${u}`);
	let [h, g] = (0, j.useState)(!1), [_, v] = (0, j.useState)(null), [y, b] = (0, j.useState)(0), [x, S] = (0, j.useState)(0), C = d || h && y > 1, w = (0, j.useRef)({
		stack: 0,
		count: 1
	});
	(0, j.useEffect)(() => {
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
	}, [_]), (0, j.useEffect)(() => {
		y < 2 && g(!1);
	}, [y]);
	let [T, E] = (0, j.useState)(!1);
	(0, j.useEffect)(() => {
		if (y > 1) return E(!0);
		let e = window.setTimeout(() => E(!1), 320);
		return () => clearTimeout(e);
	}, [y]);
	let D = (0, j.useMemo)(() => ({
		tint: a,
		blur: o,
		side: l,
		gather: t,
		moved: m,
		seen: v,
		optics: {
			...ul,
			...s,
			dark: {
				...dl,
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
	]), O = (0, j.useRef)({
		x: 0,
		y: 0
	}), k = (e) => {
		C || y < 2 || e.target.closest("button, a, input, textarea, select") || Math.hypot(e.clientX - O.current.x, e.clientY - O.current.y) > 6 || g(!0);
	}, A = (e) => {
		!C && y > 1 && e.target.matches(":focus-visible") && g(!0);
	}, ee = C && y > 1, M = ee && x > 1, N = l === "bottom" ? M ? `calc(-1 * (var(--toast-stack-height, 0px) + (var(--toast-count, 1) - 1) * ${pl}px + 10px))` : `${-(w.current.stack + (w.current.count - 1) * pl + hl - ml)}px` : void 0, P = `${Math.max(0, n)}px`, F = {
		inset: "auto",
		[l]: l === "top" ? `calc(env(safe-area-inset-top, 0px) + ${P})` : `calc(var(--keyboard-inset, 0px) + env(safe-area-inset-bottom, 0px) + ${P})`,
		...u === "center" ? {
			left: "50%",
			translate: "-50% 0"
		} : u === "start" ? { insetInlineStart: `calc(env(safe-area-inset-left, 0px) + ${P})` } : { insetInlineEnd: `calc(env(safe-area-inset-right, 0px) + ${P})` },
		"--glass-toast-gap": `${pl}px`,
		"--glass-toast-open": +!!C,
		"--glass-toast-head": ee ? `${hl}px` : "0px",
		"--glass-toast-behind": C ? "visible" : "hidden",
		"--glass-toast-tint": `${Math.min(1, Math.max(0, a)) * 100}%`,
		"--glass-toast-blur": `${Math.max(0, o)}px`
	};
	return /* @__PURE__ */ (0, G.jsxs)(Ol.Provider, {
		value: D,
		children: [/* @__PURE__ */ (0, G.jsx)(Rc, {
			"data-glass-skip": "",
			"data-listed": C ? "" : void 0,
			toaster: f,
			side: l,
			align: u,
			expanded: C,
			style: F,
			onPointerDown: (e) => O.current = {
				x: e.clientX,
				y: e.clientY
			},
			onClick: k,
			onFocus: A,
			className: `group/toaster m-0 h-(--toast-front-height) [contain:layout] [-webkit-tap-highlight-color:transparent] [interpolate-size:numeric-only] w-[min(22.5rem,calc(100vw-2rem))] overflow-visible border-0 bg-transparent p-0 text-inherit data-[listed]:h-[calc(var(--toast-stack-height)+(var(--toast-count)-1)*var(--glass-toast-gap)+var(--glass-toast-head))] ${c}`,
			...p,
			children: e ?? ((e) => /* @__PURE__ */ (0, G.jsxs)(Il, { children: [
				/* @__PURE__ */ (0, G.jsxs)("div", {
					className: "flex min-w-0 flex-1 flex-col gap-0.5 py-0.5",
					children: [/* @__PURE__ */ (0, G.jsx)(Rl, {}), /* @__PURE__ */ (0, G.jsx)(zl, {})]
				}),
				e.cancel && /* @__PURE__ */ (0, G.jsx)(Vl, {
					action: e.cancel.onCancel,
					children: e.cancel.label
				}),
				/* @__PURE__ */ (0, G.jsx)(Bl, {})
			] }))
		}), _ && (y > 1 || T) && (0, Ti.createPortal)(/* @__PURE__ */ (0, G.jsx)(Fl, {
			shown: M,
			side: l,
			lift: N,
			title: r,
			less: d ? void 0 : i?.less ?? "Show less",
			clear: i?.clear ?? "Clear",
			moved: m,
			onLess: () => g(!1),
			onClear: () => (f ?? Jc).dismiss()
		}), _)]
	});
}
var Nl = (0, j.createContext)(!1);
function Pl({ word: e, at: t, children: n }) {
	return /* @__PURE__ */ (0, G.jsx)(Ve, {
		word: e,
		shown: (0, j.useContext)(Nl) === (t === "reach"),
		children: n
	});
}
function Fl({ shown: e, side: t, lift: n, title: r, less: i, clear: a, moved: o, onLess: s, onClear: c }) {
	let l = (0, j.useRef)(null), u = (0, j.useContext)(Ol)?.blur ?? ll, d = Math.max(0, gl.x), [f, p] = (0, j.useState)({
		left: 0,
		right: 0
	});
	(0, j.useLayoutEffect)(() => {
		let e = l.current;
		if (!e) return;
		let t = () => {
			let t = e.getBoundingClientRect(), n = Math.max(0, Math.ceil(d - t.left)), r = Math.max(0, Math.ceil(d - (document.documentElement.clientWidth - t.right)));
			p((e) => e.left === n && e.right === r ? e : {
				left: n,
				right: r
			});
		};
		return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t);
	}, [d]);
	let m = _l(u, f), [h, g] = (0, j.useState)(!1);
	(0, j.useEffect)(() => {
		let e = l.current;
		if (!e) return;
		let t = () => e.querySelectorAll("[data-glass-host]").forEach(o);
		return t(), e.addEventListener("transitionrun", t), () => e.removeEventListener("transitionrun", t);
	}, [o]), (0, j.useEffect)(() => {
		e || g(!1);
	}, [e]);
	let _ = {
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: 2.5,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": !0,
		className: "pointer-events-none size-3"
	}, v = `gap-0! transition-[padding] ${Be}`, y = `transition-opacity duration-300 ease-out ${e ? "opacity-100" : "opacity-0"}`;
	return /* @__PURE__ */ (0, G.jsxs)("div", {
		ref: l,
		inert: !e,
		className: `absolute inset-x-0 h-11 transition-[translate] duration-300 ease-out motion-reduce:transition-none ${t === "top" ? "top-0" : "bottom-0"} ${e ? "" : `pointer-events-none ${n ? "" : "translate-y-2"}`}`,
		style: n ? { translate: `0 calc(${n} + ${e ? 0 : 8}px)` } : void 0,
		children: [/* @__PURE__ */ (0, G.jsx)("span", {
			"aria-hidden": !0,
			className: "pointer-events-none absolute",
			style: {
				top: -gl.top,
				bottom: -gl.bottom,
				left: f.left - d,
				right: f.right - d
			},
			children: m.map((e, t) => /* @__PURE__ */ (0, G.jsx)("span", {
				className: `absolute inset-0 ${y}`,
				style: {
					backdropFilter: e.blur,
					WebkitBackdropFilter: e.blur,
					maskImage: e.mask,
					WebkitMaskImage: e.mask,
					maskComposite: "intersect",
					WebkitMaskComposite: "source-in"
				}
			}, t))
		}), /* @__PURE__ */ (0, G.jsxs)("div", {
			className: `relative flex h-full items-center gap-2 pr-1.5 pl-4 group-has-[[data-glass-toast][data-glass-tone=dark]]/toaster:text-white group-has-[[data-glass-toast][data-glass-tone=light]]/toaster:text-neutral-900 ${y}`,
			children: [/* @__PURE__ */ (0, G.jsx)("span", {
				className: "min-w-0 flex-1 truncate text-[15px] font-semibold",
				children: r
			}), /* @__PURE__ */ (0, G.jsxs)(Nl.Provider, {
				value: h,
				children: [i !== void 0 && /* @__PURE__ */ (0, G.jsx)(Go, {
					size: "sm",
					tint: 1,
					pull: !1,
					"aria-label": i,
					onClick: s,
					className: `${v} ${h ? "px-2.5!" : "px-3.5!"}`,
					children: /* @__PURE__ */ (0, G.jsx)(Pl, {
						word: i,
						at: "rest",
						children: /* @__PURE__ */ (0, G.jsx)("svg", {
							..._,
							children: /* @__PURE__ */ (0, G.jsx)("path", { d: t === "top" ? "M6 15l6-6 6 6" : "M6 9l6 6 6-6" })
						})
					})
				}), /* @__PURE__ */ (0, G.jsx)(Go, {
					size: "sm",
					tint: 1,
					pull: !1,
					"aria-label": a,
					onClick: c,
					onPointerEnter: () => g(!0),
					onPointerLeave: () => g(!1),
					onFocus: (e) => e.target.matches(":focus-visible") && g(!0),
					onBlur: () => g(!1),
					className: `${v} ${h ? "px-3.5!" : "px-2.5!"}`,
					children: /* @__PURE__ */ (0, G.jsx)(Pl, {
						word: a,
						at: "reach",
						children: /* @__PURE__ */ (0, G.jsx)("svg", {
							..._,
							children: /* @__PURE__ */ (0, G.jsx)("path", { d: "M6 6l12 12M18 6L6 18" })
						})
					})
				})]
			})]
		})]
	});
}
function Il({ children: e, icon: t, className: n = "", ...r }) {
	let i = (0, j.useContext)(Ol);
	if (!i) throw Error("GlassToast must be used inside <GlassToaster>.");
	let a = (0, j.useRef)(null), [o, s] = (0, j.useState)(!0), { side: c, gather: l, moved: u, seen: d } = i;
	(0, j.useEffect)(() => {
		let e = a.current?.parentElement;
		if (!e) return;
		u(e);
		let t = () => u(e), n = (t) => t.buttons && u(e);
		e.addEventListener("transitionrun", t), e.addEventListener("pointerdown", t), e.addEventListener("pointermove", n);
		let r = e.closest("[data-slot=\"toast-region\"]"), i = {
			index: "",
			offset: "",
			count: "",
			stack: ""
		}, o = 0, f = () => {
			o = 0, e.hasAttribute("data-ending-style") || (i = {
				index: e.style.getPropertyValue("--toast-index"),
				offset: e.style.getPropertyValue("--toast-offset"),
				count: r?.style.getPropertyValue("--toast-count") ?? "",
				stack: r?.style.getPropertyValue("--toast-stack-height") ?? ""
			});
		}, p = new MutationObserver(() => {
			if (!e.hasAttribute("data-ending-style")) return void (o ||= requestAnimationFrame(f));
			i.index && !e.style.getPropertyValue("--glass-toast-index") && (e.style.setProperty("--glass-toast-index", i.index), e.style.setProperty("--glass-toast-offset", i.offset || "0px"), i.count && e.style.setProperty("--glass-toast-count", i.count), i.stack && e.style.setProperty("--glass-toast-stack", i.stack));
		});
		p.observe(e, {
			attributes: !0,
			attributeFilter: ["style", "data-ending-style"]
		}), r && p.observe(r, {
			attributes: !0,
			attributeFilter: ["style"]
		}), f(), r && d(r);
		let m = l && !!r && e.hasAttribute("data-front") && !e.hasAttribute("data-ending-style") && ol(), h = window.setTimeout(() => {
			if (!m || !r || !e.isConnected || e.hasAttribute("data-ending-style")) return;
			let t = r.getBoundingClientRect(), n = e.offsetHeight, i = Math.max(0, (Number(r.style.getPropertyValue("--toast-count")) || 1) - 1), a = c === "top" ? t.top + n / 2 : r.hasAttribute("data-listed") ? t.top + hl + n / 2 : t.bottom - i * 10 - n / 2;
			sl({
				x: t.left + t.width / 2,
				y: a
			}, {
				skip: (e) => e === r,
				haze: vl.haze
			});
		}, bl), g = m ? bl + Math.round(Yc.in * vl.wait) : 0, _ = xl(vl);
		e.style.setProperty("--glass-toast-wait", `${g}ms`), e.style.setProperty("--glass-toast-from", String(vl.from)), e.style.setProperty("--glass-toast-time", `${_.time.toFixed(3)}s`), e.style.setProperty("--glass-toast-spring", _.easing), e.style.setProperty("--glass-toast-leave", `${yl.time}s`), e.style.setProperty("--glass-toast-leave-blur", `${yl.blur}px`), e.style.setProperty("--glass-toast-leave-scale", String(yl.scale));
		let v = window.setTimeout(() => s(!1), g + _.time * 1e3 + 50);
		return () => {
			clearTimeout(v), clearTimeout(h), cancelAnimationFrame(o), p.disconnect(), e.removeEventListener("transitionrun", t), e.removeEventListener("pointerdown", t), e.removeEventListener("pointermove", n);
		};
	}, []);
	let f = /(^|\s)!?rounded-/.test(n) ? "" : "rounded-[22px]";
	return /* @__PURE__ */ (0, G.jsxs)(Vc, {
		"data-glass-host": "",
		"data-glass-toast": "",
		"data-arriving": o ? "" : void 0,
		className: `group/toast ${c === "top" ? wl : Tl} ${Cl} ${El} ${f} ${Sl} text-sm outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] ${n}`,
		...r,
		children: [
			/* @__PURE__ */ (0, G.jsx)(Ue, {
				material: "clear",
				tint: i.tint,
				blur: i.blur,
				swell: !1,
				slack: fl,
				optics: i.optics
			}),
			/* @__PURE__ */ (0, G.jsx)("span", {
				"aria-hidden": !0,
				className: "pointer-events-none absolute inset-0 rounded-[inherit] shadow-[0_10px_30px_rgb(0_0_0/0.1)]",
				style: { zIndex: -2 }
			}),
			/* @__PURE__ */ (0, G.jsx)("div", {
				ref: a,
				className: "flex h-full items-center gap-3 overflow-hidden rounded-[inherit] py-3 pr-3 pl-4 transition-opacity duration-200 group-[:not([data-front])]/toast:opacity-(--glass-toast-open) group-[:not([data-front])]/toast:[transition-delay:calc((1-var(--glass-toast-open))*300ms)] motion-safe:group-data-[ending-style]/toast:[filter:blur(var(--glass-toast-leave-blur,10px))] motion-safe:group-data-[ending-style]/toast:[transition:filter_var(--glass-toast-leave,.15s)_linear(0.2,0.55,0.8,0.93,1)]",
				children: /* @__PURE__ */ (0, G.jsx)(Ll, {
					icon: t,
					children: e
				})
			}),
			/* @__PURE__ */ (0, G.jsx)(Hl, {})
		]
	});
}
function Ll({ icon: e, children: t }) {
	return /* @__PURE__ */ (0, G.jsxs)(G.Fragment, { children: [e === void 0 ? /* @__PURE__ */ (0, G.jsx)(Ul, {}) : e, t ?? /* @__PURE__ */ (0, G.jsxs)(G.Fragment, { children: [/* @__PURE__ */ (0, G.jsxs)("div", {
		className: "flex min-w-0 flex-1 flex-col gap-0.5 py-0.5",
		children: [/* @__PURE__ */ (0, G.jsx)(Rl, {}), /* @__PURE__ */ (0, G.jsx)(zl, {})]
	}), /* @__PURE__ */ (0, G.jsx)(Bl, {})] })] });
}
function Rl({ className: e = "", ...t }) {
	return /* @__PURE__ */ (0, G.jsx)(Hc, {
		className: `leading-snug font-semibold ${e}`,
		...t
	});
}
function zl({ className: e = "", ...t }) {
	return /* @__PURE__ */ (0, G.jsx)(Uc, {
		className: `leading-snug opacity-70 ${e}`,
		...t
	});
}
function Bl({ className: e = "", ...t }) {
	return /* @__PURE__ */ (0, G.jsx)(Gc, {
		"data-glass-pick": "",
		className: `${Dl} bg-current/10 hover:bg-current/15 ${e}`,
		...t
	});
}
function Vl({ className: e = "", ...t }) {
	return /* @__PURE__ */ (0, G.jsx)(qc, {
		"data-glass-pick": "",
		className: `${Dl} -mx-1.5 px-2.5 opacity-70 hover:opacity-100 ${e}`,
		...t
	});
}
function Hl() {
	return /* @__PURE__ */ (0, G.jsx)(qc, {
		"aria-label": "Close",
		className: "absolute -top-1.5 -left-1.5 z-[1] grid size-5.5 cursor-pointer place-items-center rounded-full bg-white text-neutral-600 opacity-0 shadow-[0_0_0_0.5px_rgb(0_0_0/0.12),0_2px_6px_rgb(0_0_0/0.12)] outline-none transition-[opacity,scale] duration-150 group-hover/toast:opacity-100 group-focus-visible/toast:opacity-100 group-has-[:focus-visible]/toast:opacity-100 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] active:scale-[0.92] motion-reduce:active:scale-100 group-[:not([data-front])]/toast:[visibility:var(--glass-toast-behind)] group-data-[ending-style]/toast:invisible! group-data-[glass-tone=dark]/toast:bg-neutral-800 group-data-[glass-tone=dark]/toast:text-neutral-300 group-data-[glass-tone=dark]/toast:shadow-[0_0_0_0.5px_rgb(255_255_255/0.2),0_2px_6px_rgb(0_0_0/0.3)] group-data-[glass-tone=dark]/toast:hover:text-white [@media(hover:none)]:opacity-100",
		children: /* @__PURE__ */ (0, G.jsx)("svg", {
			"aria-hidden": !0,
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: 2.75,
			strokeLinecap: "round",
			className: "pointer-events-none size-2.5",
			children: /* @__PURE__ */ (0, G.jsx)("path", { d: "M6 6l12 12M18 6L6 18" })
		})
	});
}
function Ul() {
	let e = "hidden size-5 shrink-0", t = {
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: 2,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": !0
	};
	return /* @__PURE__ */ (0, G.jsxs)(G.Fragment, { children: [
		/* @__PURE__ */ (0, G.jsxs)("svg", {
			...t,
			className: `${e} group-data-[type=success]/toast:block`,
			children: [/* @__PURE__ */ (0, G.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "9",
				opacity: "0.35"
			}), /* @__PURE__ */ (0, G.jsx)("path", {
				"data-glass-draw": "",
				d: "M8 12.5l2.75 2.75L16 9.5"
			})]
		}),
		/* @__PURE__ */ (0, G.jsxs)("svg", {
			...t,
			className: `${e} group-data-[type=info]/toast:block`,
			children: [/* @__PURE__ */ (0, G.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "9",
				opacity: "0.35"
			}), /* @__PURE__ */ (0, G.jsx)("path", { d: "M12 11v5.5M12 7.75v.01" })]
		}),
		/* @__PURE__ */ (0, G.jsxs)("svg", {
			...t,
			className: `${e} group-data-[type=warning]/toast:block`,
			children: [/* @__PURE__ */ (0, G.jsx)("path", {
				d: "M12 4.5l8.5 14.5h-17z",
				opacity: "0.35"
			}), /* @__PURE__ */ (0, G.jsx)("path", { d: "M12 10.5v3.75M12 16.9v.01" })]
		}),
		/* @__PURE__ */ (0, G.jsxs)("svg", {
			...t,
			className: `${e} group-data-[type=error]/toast:block`,
			children: [/* @__PURE__ */ (0, G.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "9",
				opacity: "0.35"
			}), /* @__PURE__ */ (0, G.jsx)("path", { d: "M9 9l6 6M15 9l-6 6" })]
		}),
		/* @__PURE__ */ (0, G.jsxs)("svg", {
			...t,
			"data-glass-spin": "",
			className: `${e} group-data-[type=loading]/toast:block`,
			children: [/* @__PURE__ */ (0, G.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "9",
				opacity: "0.2"
			}), /* @__PURE__ */ (0, G.jsx)("path", { d: "M21 12a9 9 0 0 0-9-9" })]
		})
	] });
}
// node_modules/@ui-sdk/core/dist/foundation/forms/toggle-control.js
function Wl(e) {
	let t = e.checked ?? e.defaultChecked ?? !1;
	return {
		checked: t,
		initial: t,
		disabled: !!e.disabled,
		readOnly: !!e.readOnly,
		required: !!e.required,
		name: e.name,
		value: e.value ?? "on",
		form: e.form,
		formDisabled: !1
	};
}
function Gl(e) {
	return {
		disabled: !!e.disabled,
		readOnly: !!e.readOnly,
		required: !!e.required,
		name: e.name,
		value: e.value ?? "on",
		form: e.form,
		...e.defaultChecked === void 0 ? {} : { initial: e.defaultChecked },
		...e.checked === void 0 ? {} : { checked: e.checked }
	};
}
function Kl({ store: e, element: t, options: n }, r, i) {
	let a = () => {
		let e = t("root");
		return ft(e) ? e : t("input");
	}, o = () => ft(t("root"))?.form ?? t("input")?.form ?? i?.owner()?.formOwner();
	function s(e, t) {
		let n = i?.owner();
		return i && n ? i.write(n, e, t) : r("checked", e, t);
	}
	function c(t, { reason: n = "imperative", event: r } = {}) {
		let i = e.get();
		if (Et(i) || i.readOnly) return !1;
		let o = s(t, {
			reason: n,
			event: r
		});
		return o && n !== "restore" && bt(a()), o;
	}
	return {
		getChecked: () => e.get().checked,
		setChecked: (e, t) => c(e, t),
		toggle(t = {}) {
			return c(e.get().checked !== !0, t);
		},
		focus: () => t("root")?.focus(),
		form: o,
		internal: {
			restore(e) {
				s(e === "indeterminate" ? "indeterminate" : e === "true", { reason: "restore" });
			},
			reset() {
				i?.owner() || ut(n().checked, n().defaultChecked) || r("checked", e.get().initial, { reason: "reset" });
			},
			setFormDisabled(t) {
				e.set({ formDisabled: t });
			},
			root: () => t("root")
		}
	};
}
var ql = (e) => e instanceof HTMLButtonElement, Jl = (e) => ({
	checked: e.checked === !0,
	disabled: Et(e),
	readOnly: e.readOnly,
	required: e.required
}), Yl = (e) => ({
	...Ei(e.checked),
	"data-disabled": Et(e) ? "" : void 0,
	"data-readonly": e.readOnly ? "" : void 0,
	"data-required": e.required ? "" : void 0
});
function Xl(e, t, n) {
	return {
		root: t({
			...e === "checkbox" ? { role: "checkbox" } : { role: "switch" },
			focus: "tab-stop",
			state: n,
			attrs: (e) => ({
				type: "button",
				"aria-checked": e.checked === "indeterminate" ? "mixed" : String(e.checked),
				"aria-readonly": e.readOnly ? "true" : void 0,
				"aria-required": e.required ? "true" : void 0,
				"aria-disabled": Et(e) ? "true" : void 0,
				disabled: e.disabled ? "" : void 0,
				tabindex: Et(e) ? void 0 : "0",
				...Yl(e)
			}),
			press: ({ api: e }, t) => {
				t?.preventDefault(), e.toggle({
					reason: "press",
					event: t
				});
			},
			on: {
				keydown: (e, { api: t, el: n }) => {
					e.key === "Enter" ? (e.preventDefault(), e.repeat || yt(t.form())) : e.key === " " && !ql(n) && e.preventDefault();
				},
				keyup: (e, { api: t, el: n }) => {
					e.key === " " && !ql(n) && t.toggle({
						reason: "press",
						event: e
					});
				}
			},
			bind: (e, { api: t, store: n }) => kt(e, {
				value: () => n.get().checked === !0 && n.get().name !== void 0 ? n.get().value : null,
				state: () => String(n.get().checked),
				restore: t.internal.restore,
				valueMissing: () => n.get().required && n.get().checked !== !0,
				message: () => mt("checkbox"),
				reset: t.internal.reset,
				disabled: t.internal.setFormDisabled,
				subscribe: n.subscribe
			})
		}),
		input: t({
			attrs: (e) => ({
				type: "checkbox",
				name: e.name,
				value: e.value,
				form: e.form,
				checked: e.initial === !0 ? "" : void 0,
				required: e.required ? "" : void 0,
				disabled: e.disabled ? "" : void 0,
				"aria-hidden": "true",
				tabindex: "-1",
				style: St
			}),
			bind: (e, { api: t, store: n }) => Ot(e, {
				checked: () => n.get().checked === !0,
				indeterminate: () => n.get().checked === "indeterminate",
				subscribe: n.subscribe,
				focus: t.focus,
				control: t.internal.root,
				activate: (e) => t.toggle({
					reason: "press",
					event: e
				}),
				reset: t.internal.reset,
				disabled: t.internal.setFormDisabled
			})
		})
	};
}
// node_modules/@ui-sdk/core/dist/components/switch/switch.js
var Zl = /* @__PURE__ */ kr({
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
	state: (e) => Wl(e),
	controlled: ["checked"],
	sync: Gl,
	api: (e) => Kl(e, ni(e)),
	slots: (e) => ({
		...Xl("switch", e, Jl),
		thumb: e({
			state: Jl,
			attrs: (e) => Yl(e)
		})
	}),
	agent: { actions: ["setChecked"] }
}), Ql = j.createContext(null), $l = () => () => {}, eu = () => 0;
function tu(e) {
	return nu(j.useContext(Ql), e);
}
function nu(e, t) {
	let n = e ? () => Mr(e.instance) : eu;
	return j.useSyncExternalStore(e ? e.instance.subscribe : $l, n, n), e ? {
		name: e.name,
		disabled: e.disabled,
		props: (n) => {
			let r = n["aria-labelledby"], i = _o(e, "control", {
				id: (t ?? n).id,
				describedBy: n["aria-describedby"]
			}, {
				...n,
				id: void 0,
				"aria-labelledby": er(r) ? void 0 : r
			});
			return {
				...i,
				"aria-labelledby": i["aria-labelledby"] ?? r,
				"data-slot": n["data-slot"]
			};
		}
	} : null;
}
function ru(e, t) {
	let n = Qa(t), r = j.isValidElement(n) ? n.props["aria-describedby"] : void 0;
	if (r === void 0 || !j.isValidElement(n)) return [e, n];
	let i = j.cloneElement(n, { "aria-describedby": void 0 });
	return [{
		...e,
		"aria-describedby": r
	}, i];
}
function iu(e, t, n, r) {
	return !e && !r ? n : (i, a) => {
		let [o, s] = e ? ru(i, n) : [i, n];
		return j.createElement(j.Fragment, null, $a(t, e ? e.props(o) : o, s, a), r);
	};
}
// node_modules/@ui-sdk/react/dist/switch.js
var au = Vo(Zl, {
	root: "button",
	thumb: "span"
});
function ou() {
	return Bo(Zl, "input", {}, {}, "input");
}
function su({ disabled: e, name: t, render: n, ...r }) {
	let i = tu();
	return /* @__PURE__ */ (0, G.jsx)(au.Root, {
		...r,
		disabled: e || i?.disabled,
		name: t ?? i?.name,
		render: iu(i, "button", n, /* @__PURE__ */ (0, G.jsx)(ou, {}))
	});
}
au.Thumb;
// src/components/liquid-glass/controls/glass/draw.ts
function cu(e, t, n, r, i, a) {
	let o = Math.max(0, Math.min(a, r / 2, i / 2));
	e.beginPath(), e.roundRect(t, n, Math.max(r, 0), Math.max(i, 0), o);
}
function lu(e, t) {
	let { x: n, y: r, length: i, height: a, fillEnd: o } = t;
	cu(e, n, r - a / 2, i, a, a / 2), e.fillStyle = t.track, e.fill();
	let s = Math.max(n + a, o);
	o <= n || (t.fillOpacity ?? 1) <= 0 || (e.save(), e.globalAlpha = t.fillOpacity ?? 1, cu(e, n, r - a / 2, s - n, a, a / 2), e.fillStyle = t.accent, e.fill(), e.restore());
}
function uu(e, t) {
	return {
		...e,
		refraction: e.refraction * t,
		restRefraction: e.restRefraction * t,
		bevelWidth: e.bevelWidth * t,
		shadowSoftness: e.shadowSoftness * t,
		shadowOffset: e.shadowOffset * t
	};
}
// src/components/liquid-glass/controls/glass/physics.ts
function du(e, t, n, r, i) {
	let a = e.x - t;
	if (r > .9995) {
		let r = e.v + n * a, o = Math.exp(-n * i);
		e.x = t + (a + r * i) * o, e.v = (e.v - n * r * i) * o;
	} else {
		let o = n * Math.sqrt(1 - r * r), s = (e.v + r * n * a) / o, c = Math.exp(-r * n * i), l = Math.cos(o * i), u = Math.sin(o * i), d = (a * l + s * u) * c;
		e.x = t + d, e.v = c * o * (s * l - a * u) - r * n * d;
	}
	let o = Math.abs(e.x - t) < 5e-4 * Math.max(1, Math.abs(t)) && Math.abs(e.v) < .005;
	return o && (e.x = t, e.v = 0), !o;
}
var fu = {
	omega: 16,
	zeta: .6
}, pu = (e, t, n) => e + (t - e) * n, mu = (e) => Math.max(0, Math.min(1, e)), hu = {
	refraction: 37,
	restRefraction: 6,
	bevelWidth: 62,
	cornerRadius: 126,
	magnification: 0,
	dispersion: .12,
	blurCenter: .35,
	blurEdge: 2.2,
	frostBlur: 4,
	rimIntensity: .55,
	topReflection: .3,
	innerShading: .1,
	causticStrength: .08,
	shadowOpacity: .12,
	shadowSoftness: 34,
	shadowOffset: 22
};
function gu(e, t, n, r, i = hu) {
	let a = Math.max(-.12, Math.min(1.15, e)), o = mu(e), s = pu(t.w / 2, n.w / 2, a), c = pu(t.h / 2, n.h / 2, a), l = r * (1 - o), u = 1 - l;
	return {
		hx: s,
		hy: c,
		radius: Math.min(pu(t.h / 2, i.cornerRadius, o), Math.min(s, c) - 1),
		bevel: Math.max(pu(t.h * .42, i.bevelWidth, o), 2),
		refract: pu(i.restRefraction, i.refraction, o) * pu(.06, 1, u),
		mag: i.magnification * o,
		disp: i.dispersion * u,
		blurCenter: pu(i.blurCenter, i.frostBlur, l),
		blurEdge: pu(i.blurEdge, i.frostBlur, l),
		frost: l,
		rim: i.rimIntensity * pu(.04, 1, u),
		caustic: i.causticStrength * u,
		inner: i.innerShading * u,
		topRefl: i.topReflection * u,
		shadowOpacity: i.shadowOpacity * pu(.55, 1, o) * u,
		shadowSoftness: i.shadowSoftness * pu(.6, 1, o),
		shadowOffset: i.shadowOffset * pu(.5, 1, o)
	};
}
// src/components/liquid-glass/controls/glass/useGlassCanvas.ts
function _u(e) {
	let t = (0, j.useRef)(null), n = (0, j.useRef)(e);
	n.current = e;
	let r = (0, j.useRef)(null);
	return (0, j.useEffect)(() => {
		let e = t.current;
		if (!e) return;
		let i = !1;
		return import("./runtime-CTc2J2RH.js").then(({ getGlassRuntime: e }) => e()).then((t) => t.createView(e, () => n.current)).then((e) => {
			i ? e.dispose() : r.current = e;
		}).catch((e) => console.warn("Liquid glass renderer unavailable", e)), () => {
			i = !0, r.current?.dispose(), r.current = null;
		};
	}, []), (0, j.useEffect)(() => {
		r.current?.invalidate();
	}), {
		canvasRef: t,
		invalidate: (0, j.useCallback)(() => r.current?.invalidate(), []),
		stats: (0, j.useCallback)(() => r.current?.stats() ?? {
			renders: 0,
			ms: 0
		}, [])
	};
}
// src/components/liquid-glass/controls/shared.ts
function vu(e, t) {
	let [n, r] = (0, j.useState)(e);
	return (0, j.useEffect)(() => r(e), [e]), [n, (e) => {
		r(e), t?.(e);
	}];
}
var yu = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]", bu = {
	w: 137,
	h: 60
}, xu = {
	w: 81,
	h: 51
}, Su = (bu.h - xu.h) / 2, Cu = {
	x: 60,
	top: 50,
	bottom: 130
}, wu = {
	sm: 22,
	md: 28,
	lg: 36
}, Tu = {
	speed: .11,
	window: 80
};
function Eu({ checked: e = !1, onChange: t, label: n = "Notifications", description: r, theme: i, color: a, size: o = "md", labelSide: s = "right", disabled: c = !1, name: l, lensScale: u = 1.55, refraction: d = 26, knobBounce: f = .3 }) {
	let p = (0, j.useId)(), [m, h] = vu(e, t), g = wu[o] / bu.h, _ = bu.w * g, v = bu.h * g, y = bu.w - xu.w - Su * 2, b = (0, j.useRef)({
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
	}), x = (0, j.useRef)(null), S = (0, j.useRef)(!1), { canvasRef: C } = _u({
		width: (bu.w + Cu.x * 2) * g,
		height: (bu.h + Cu.top + Cu.bottom) * g,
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
			let i = n.dragPos === null && Math.abs(n.pos.x - r) > .08, a = n.dragPos === null ? du(n.pos, r, 15, 1 - f, e) : du(n.pos, r, 40, 1, e), o = du(n.press, n.pressed || i ? 1 : 0, fu.omega, fu.zeta, e);
			return a || o;
		},
		draw(e, t, n) {
			let r = b.current;
			lu(e, {
				x: Cu.x * g,
				y: (Cu.top + bu.h / 2) * g,
				length: _,
				height: v,
				fillEnd: (Cu.x + bu.w) * g,
				track: n.track,
				accent: a ?? n.accent,
				fillOpacity: mu(r.pos.x)
			});
			let i = {
				...uu(hu, xu.h * u / 120),
				refraction: d,
				cornerRadius: 999
			};
			return {
				...gu(r.press.x, xu, {
					w: xu.w * u,
					h: xu.h * u
				}, 1, i),
				x: Cu.x + Su + xu.w / 2 + r.pos.x * y,
				y: Cu.top + bu.h / 2,
				stretchX: 1,
				stretchY: 1,
				shiftX: 0,
				frostCenter: "#ffffff",
				frostEdge: "#e9ebef"
			};
		}
	}), w = (e) => e.clientX - e.currentTarget.getBoundingClientRect().left, T = (e) => {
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
	}, E = (e) => {
		let t = x.current;
		if (!t || e.pointerId !== t.id) return;
		for (t.trail.push({
			x: w(e),
			t: e.timeStamp
		}); t.trail.length > 2 && e.timeStamp - t.trail[0].t > Tu.window;) t.trail.shift();
		let n = w(e) - t.startX;
		!t.moved && Math.abs(n) < 3 || (t.moved = !0, b.current.dragPos = mu(t.startPos + n / (y * g)));
	}, D = (e) => {
		let t = x.current;
		if (t && e.pointerId !== t.id) return;
		x.current = null;
		let n = b.current;
		if (n.pressed = !1, !t) return;
		if (e.type === "pointercancel") {
			n.dragPos = null;
			return;
		}
		let r = t.trail[0], i = e.timeStamp - r.t, a = i > 0 && i <= Tu.window * 2 ? (w(e) - r.x) / i : 0, o = t.moved ? Math.abs(a) >= Tu.speed ? a > 0 : (n.dragPos ?? 0) > .5 : !m;
		n.dragPos = null, S.current = !0, h(o);
	}, O = /* @__PURE__ */ (0, G.jsx)(su, {
		id: p,
		checked: m,
		onCheckedChange: (e, t) => {
			if (!S.current) return h(e);
			S.current = !1, t.cancel();
		},
		disabled: c,
		name: l,
		onPointerDown: T,
		onPointerMove: E,
		onPointerUp: D,
		onPointerCancel: D,
		className: `relative shrink-0 cursor-pointer touch-none rounded-full disabled:cursor-not-allowed disabled:opacity-40 ${yu}`,
		style: {
			width: _,
			height: v
		},
		children: /* @__PURE__ */ (0, G.jsx)("canvas", {
			ref: C,
			"aria-hidden": "true",
			className: "pointer-events-none absolute",
			style: {
				left: -Cu.x * g,
				top: -Cu.top * g,
				width: (bu.w + Cu.x * 2) * g,
				height: (bu.h + Cu.top + Cu.bottom) * g
			}
		})
	});
	return n ? /* @__PURE__ */ (0, G.jsxs)("div", {
		"data-theme": i,
		className: `inline-flex items-center gap-3 ${s === "left" ? "flex-row-reverse" : ""}`,
		children: [O, /* @__PURE__ */ (0, G.jsxs)("label", {
			htmlFor: p,
			className: "relative flex cursor-pointer flex-col select-none",
			children: [/* @__PURE__ */ (0, G.jsx)("span", {
				className: "text-[13px] font-medium text-neutral-900 dark:text-white",
				children: n
			}), r && /* @__PURE__ */ (0, G.jsx)("span", {
				className: "text-[12px] text-neutral-500",
				children: r
			})]
		})]
	}) : /* @__PURE__ */ (0, G.jsx)("span", {
		"data-theme": i,
		className: "inline-flex",
		children: O
	});
}
// src/cam.tsx
var Du = /* @__PURE__ */ new Map(), Ou = (e, t) => {
	let n = Du.get(e);
	n || (n = (0, ee.createRoot)(e), Du.set(e, n)), n.render(t);
}, ku = () => {
	for (let [e, t] of Du) e.isConnected || (t.unmount(), Du.delete(e));
};
{
	let e = document.createElement("span");
	e.hidden = !0, document.body.appendChild(e), Ou(e, /* @__PURE__ */ (0, G.jsx)(He, {}));
}
function Au() {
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
	}), Ou(t, /* @__PURE__ */ (0, G.jsx)(et, { value: n }));
}
function ju(e) {
	if (e.closest("[data-cam-kok]") || e.dataset.act === "bitir") return;
	let t = document.createElement("span");
	t.dataset.camKok = "dugme", t.style.display = "contents", e.replaceWith(t);
	let n = {};
	for (let t of Array.from(e.attributes)) t.name === "class" ? n.className = t.value : t.name === "style" ? n.style = Object.fromEntries(t.value.split(";").map((e) => e.split(":")).filter((e) => e.length > 1).map(([e, ...t]) => [e.trim().replace(/-([a-z])/g, (e, t) => t.toUpperCase()), t.join(":").trim()])) : t.name === "tabindex" ? n.tabIndex = t.value : t.name === "disabled" ? n.disabled = !0 : n[t.name] = t.value;
	Ou(t, /* @__PURE__ */ (0, G.jsx)(Go, {
		asChild: !0,
		material: "tinted",
		children: /* @__PURE__ */ (0, G.jsx)("button", {
			...n,
			children: /* @__PURE__ */ (0, G.jsx)("span", {
				style: { display: "contents" },
				dangerouslySetInnerHTML: { __html: e.innerHTML }
			})
		})
	}));
}
function Mu(e) {
	if (e.closest("[data-cam-kok]")) return;
	let t = document.createElement("div");
	t.dataset.camKok = "bitir", t.className = "cam-kayd", e.replaceWith(t), Ou(t, /* @__PURE__ */ (0, G.jsx)(Bs, {
		pendingLabel: "Bitiriliyor",
		successLabel: "Bitti",
		errorLabel: "Önce bir set",
		onConfirm: () => new Promise((e, t) => {
			window.cbCam && window.cbCam.bitir && window.cbCam.bitir() ? e() : t(/* @__PURE__ */ Error("bitmedi"));
		}),
		children: "Kaydır, antrenmanı bitir"
	}));
}
function Nu(e) {
	if (e.dataset.camKok) return;
	let t = e.innerHTML;
	e.dataset.camKok = "kart", e.innerHTML = "", Ou(e, /* @__PURE__ */ (0, G.jsx)(qs, {
		live: !0,
		className: "cam-kart-ic rounded-[20px]",
		children: /* @__PURE__ */ (0, G.jsx)("span", {
			style: { display: "contents" },
			dangerouslySetInnerHTML: { __html: t }
		})
	}));
}
var Pu = !1;
function Fu(e, t) {
	if (!Pu) {
		Pu = !0;
		let e = document.createElement("div");
		e.className = "cam-toast-kok", document.body.appendChild(e), Ou(e, /* @__PURE__ */ (0, G.jsx)(Ml, {
			side: "bottom",
			align: "center",
			offset: 92,
			gather: !1
		}));
	}
	t ? Jc(e, { action: {
		label: t.label,
		onAction: t.onAction
	} }) : Jc(e);
}
var Iu = /* @__PURE__ */ new Map();
function Lu(e) {
	if (e.dataset.camKok) return;
	let t = e.closest("button,a,[role=button]"), n = t ? t.getAttribute("aria-pressed") === "true" || t.getAttribute("aria-checked") === "true" : !1, r = t ? Object.entries(t.dataset).map(([e, t]) => e + "=" + t).join("|") : "";
	e.dataset.camKok = "anahtar", e.classList.add("cam-anahtar"), e.innerHTML = "";
	let i = r ? Iu.get(r) : void 0;
	i || (i = document.createElement("span"), i.className = "cam-anahtar-kap", r && Iu.set(r, i)), e.appendChild(i), Ou(i, /* @__PURE__ */ (0, G.jsx)(Eu, {
		checked: n,
		onChange: () => {},
		label: "",
		size: "sm",
		color: "#2E4BFF"
	}));
}
function Ru(e) {
	e.querySelectorAll(".anahtar").forEach(Lu), e.querySelectorAll("[data-cam-kart]").forEach(Nu), e.querySelectorAll("button[data-act=\"bitir\"]").forEach(Mu), e.querySelectorAll("button.buyuk-btn, button.btn.ana, button.btn.siyah, button.btn.beyaz").forEach(ju);
}
function zu() {
	window.cbCam = Object.assign(window.cbCam || {}, { toast: Fu }), Au(), Ru(document);
	let e = document.getElementById("nav");
	e && (new MutationObserver(Au).observe(e, {
		attributes: !0,
		attributeFilter: ["aria-current"],
		subtree: !0
	}), new MutationObserver(Au).observe(e, { childList: !0 }));
	let t = document.body;
	new MutationObserver((e) => {
		let t = !1;
		for (let n of e) for (let e of Array.from(n.addedNodes)) e.nodeType === 1 && !e.closest("[data-cam-kok]") && (Ru(e), t = !0);
		t && ku();
	}).observe(t, {
		childList: !0,
		subtree: !0
	});
}
export { zu as basla };
