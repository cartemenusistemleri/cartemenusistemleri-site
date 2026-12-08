import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { c as t, f as n, h as r, i, n as a, o, p as s, r as c, u as l } from "./form-C-9FIhsY.js";
import { r as u } from "./env-DFdBg4kd.js";
import { n as d, t as f } from "./locale-CpZMNvjP.js";
import { t as p } from "./elements-Zv1pfuf1.js";
import { n as m } from "./input-source-pET3ECMr.js";
import { N as h, d as g, f as _, g as v, m as y } from "./use-primitive-DBU3jVmm.js";
import { n as b, t as x } from "./field-context-CkDo3Iox.js";
import { n as S, t as C } from "./jsx-runtime-CeLZwjoV.js";
import { C as w, x as T } from "./engine-BLAaR7Nh.js";
k(1, 1, 1), k(9999, 12, 31);
function E(e) {
	let t = e ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(e) : null;
	if (!t) return;
	let n = {
		year: Number(t[1]),
		month: Number(t[2]),
		day: Number(t[3])
	};
	return ae(n) ? n : void 0;
}
function D(e, t, n) {
	let r = {
		year: e,
		month: t,
		day: n
	};
	return ae(r) ? se(r) : void 0;
}
function O(e, t) {
	return t === 2 && ie(e) ? 29 : ee[t - 1] ?? 0;
}
var ee = [
	31,
	28,
	31,
	30,
	31,
	30,
	31,
	31,
	30,
	31,
	30,
	31
];
function te(e) {
	return ((re(e) + 4) % 7 + 7) % 7;
}
function k(e, t, n) {
	let r = t <= 2 ? e - 1 : e, i = Math.floor(r / 400), a = r - i * 400, o = Math.floor((153 * ((t + 9) % 12) + 2) / 5) + n - 1, s = a * 365 + Math.floor(a / 4) - Math.floor(a / 100) + o;
	return i * 146097 + s - 719468;
}
function ne(e) {
	let t = E(e);
	if (!t) throw RangeError(`"${e}" is not an ISO date (YYYY-MM-DD).`);
	return t;
}
function re(e) {
	let { year: t, month: n, day: r } = ne(e);
	return k(t, n, r);
}
var ie = (e) => e % 4 == 0 && (e % 100 != 0 || e % 400 == 0);
function ae({ year: e, month: t, day: n }) {
	return Number.isInteger(e) && Number.isInteger(t) && Number.isInteger(n) && e >= 1 && e <= 9999 && t >= 1 && t <= 12 && n >= 1 && n <= O(e, t);
}
var oe = (e, t) => String(e).padStart(t, "0");
function se({ year: e, month: t, day: n }) {
	return `${oe(e, 4)}-${oe(t, 2)}-${oe(n, 2)}`;
}
// node_modules/@ui-sdk/core/dist/components/date-input/date-input-model.js
var A = () => ({
	year: null,
	month: null,
	day: null,
	hour: null,
	minute: null,
	second: null,
	dayPeriod: null
}), j = (e, t) => String(e).padStart(t, "0"), ce = /[‎‏؜]/g;
function M({ kind: e, granularity: t, hourCycle: n }) {
	let r = e === "time" && t === "day" ? "minute" : t, i = e === "date" ? [
		"year",
		"month",
		"day"
	] : [];
	return r === "day" || (i.push("hour"), r !== "hour" && i.push("minute"), r === "second" && i.push("second"), n === 12 && i.push("dayPeriod")), i;
}
var le = /* @__PURE__ */ new Map();
function ue(e) {
	let t = le.get(e);
	if (!t) {
		let { hourCycle: n } = new Intl.DateTimeFormat(e, { hour: "numeric" }).resolvedOptions();
		t = n === "h11" || n === "h12" ? 12 : 24, le.set(e, t);
	}
	return t;
}
var de = /* @__PURE__ */ new Map();
function fe(e) {
	let t = JSON.stringify(e), n = de.get(t);
	if (n) return n;
	let r = M(e), i = (e) => r.includes(e), a = new Intl.DateTimeFormat(e.locale, {
		timeZone: "UTC",
		calendar: "gregory",
		numberingSystem: "latn",
		...i("year") && {
			year: "numeric",
			month: "2-digit",
			day: "2-digit"
		},
		...i("hour") && {
			hour: "2-digit",
			hourCycle: e.hourCycle === 12 ? "h12" : "h23"
		},
		...i("minute") && { minute: "2-digit" },
		...i("second") && { second: "2-digit" }
	});
	n = [];
	for (let e of a.formatToParts(Date.UTC(2001, 1, 3, 16, 5, 6))) if (e.type === "literal") {
		let t = e.value.replace(ce, "").replace(/\s/g, " "), r = n[n.length - 1];
		r?.type === "literal" ? r.text += t : t && n.push({
			type: "literal",
			text: t
		});
	} else i(e.type) && n.push({
		type: e.type,
		text: ""
	});
	for (; n[0]?.type === "literal";) n.shift();
	for (; n[n.length - 1]?.type === "literal";) n.pop();
	return de.set(t, n), n;
}
var pe = /* @__PURE__ */ new Map();
function me(e) {
	let t = pe.get(e);
	if (!t) {
		let n = new Intl.DateTimeFormat(e, {
			hour: "numeric",
			hourCycle: "h12",
			timeZone: "UTC"
		}), r = (e) => n.formatToParts(Date.UTC(2001, 0, 1, e)).find((e) => e.type === "dayPeriod")?.value;
		t = [r(0) ?? "AM", r(12) ?? "PM"], pe.set(e, t);
	}
	return t;
}
var he = /* @__PURE__ */ new Map(), ge = {
	year: "year",
	month: "month",
	day: "day",
	hour: "hour",
	minute: "minute",
	second: "second",
	dayPeriod: "AM/PM"
};
function _e(e, t) {
	let n = `${t}|${e}`, r = he.get(n);
	if (r === void 0) {
		try {
			r = new Intl.DisplayNames(t, { type: "dateTimeField" }).of(e) ?? ge[e];
		} catch {
			r = ge[e];
		}
		he.set(n, r);
	}
	return r;
}
function N(e, t, n) {
	switch (e) {
		case "year": return [1, 9999];
		case "month": return [1, 12];
		case "day": return [1, t.month === null ? 31 : O(t.year ?? 2e3, t.month)];
		case "hour": return n === 12 ? [1, 12] : [0, 23];
		case "dayPeriod": return [0, 1];
		default: return [0, 59];
	}
}
var ve = (e) => e === "year" ? 4 : 2;
function P(e) {
	if (e.day === null || e.month === null) return e;
	let t = O(e.year ?? 2e3, e.month);
	return e.day > t ? {
		...e,
		day: t
	} : e;
}
function ye(e, t, n) {
	return t === null ? "" : e === "dayPeriod" ? me(n)[t] : j(t, ve(e));
}
function be(e, t, n) {
	let r = 0;
	return fe(e).map(({ type: i, text: a }) => {
		if (i === "literal") return {
			key: `literal-${r++}`,
			type: i,
			text: a,
			value: null,
			min: 0,
			max: 0,
			empty: !1,
			editable: !1,
			label: ""
		};
		let o = t[i], [s, c] = N(i, t, e.hourCycle), l = n?.type === i ? n.text : null;
		return {
			key: i,
			type: i,
			text: l ?? ye(i, o, e.locale),
			value: o,
			min: s,
			max: c,
			empty: o === null && !l,
			editable: !0,
			label: _e(i, e.locale)
		};
	});
}
function xe(e, t, n, r, i) {
	let [a, o] = N(n, e, i), s = ve(n), c = t?.type === n ? t.text + r : r;
	(c.length > s || Number(c) > o) && (c = r);
	let l = Number(c), u = c.length >= s || l * 10 > o, d = l >= a && l <= o ? l : null, f = {
		...e,
		[n]: d
	};
	return {
		fields: n === "year" && !u ? f : P(f),
		buffer: u ? null : {
			type: n,
			text: c
		},
		done: u
	};
}
function Se(e, t, n) {
	let r = t.toLowerCase(), i = [...me(n)].findIndex((e, t) => [e, t ? "pm" : "am"].some((e) => e.toLowerCase().startsWith(r)));
	return i === -1 ? void 0 : {
		...e,
		dayPeriod: i
	};
}
function Ce(e, t, n, r, i) {
	let [a, o] = N(t, e, r), s = e[t], c = o - a + 1, l = s === null ? i : a + ((s - a + n) % c + c) % c;
	return P({
		...e,
		[t]: l
	});
}
function we(e, t, n, r) {
	let [i, a] = N(t, e, r);
	return P({
		...e,
		[t]: n === "min" ? i : a
	});
}
var Te = {
	year: 5,
	month: 3,
	day: 7,
	hour: 3,
	minute: 15,
	second: 15,
	dayPeriod: 1
}, Ee = (e) => Te[e];
function De(e, t) {
	let n = M(t);
	if (n.some((t) => e[t] === null)) return null;
	let r = "";
	if (t.kind === "date") {
		if (r = D(e.year, e.month, e.day) ?? "", !r) return null;
		if (!n.includes("hour")) return r;
	}
	let i = `${j(t.hourCycle === 12 ? e.hour % 12 + (e.dayPeriod === 1 ? 12 : 0) : e.hour, 2)}:${j(e.minute ?? 0, 2)}`;
	return n.includes("second") && (i += `:${j(e.second, 2)}`), t.kind === "date" ? `${r}T${i}` : i;
}
var Oe = /^(\d{4})-(\d{2})-(\d{2})$/, ke = /^(\d{2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?$/;
function Ae(e) {
	if (typeof e != "string") return;
	let [t, n] = e.includes("T") ? e.split("T") : ke.test(e) ? ["", e] : [e, ""], r = {};
	if (t) {
		let e = Oe.exec(t);
		if (!e) return;
		let [n, i, a] = [
			Number(e[1]),
			Number(e[2]),
			Number(e[3])
		];
		if (!D(n, i, a)) return;
		r.date = {
			year: n,
			month: i,
			day: a
		};
	}
	if (n) {
		let e = ke.exec(n);
		if (!e) return;
		let [t, i, a] = [
			Number(e[1]),
			Number(e[2]),
			Number(e[3] ?? 0)
		];
		if (t > 23 || i > 59 || a > 59) return;
		Object.assign(r, {
			hour: t,
			minute: i,
			second: a
		});
	}
	return r.date || r.hour !== void 0 ? r : void 0;
}
function je(e, t) {
	let n = A(), r = Ae(e);
	if (!r) return n;
	let i = M(t);
	if (t.kind === "date") {
		if (!r.date) return n;
		Object.assign(n, r.date);
	}
	if (i.includes("hour")) {
		if (r.hour === void 0) {
			if (t.kind === "time") return n;
			Object.assign(r, {
				hour: 0,
				minute: 0,
				second: 0
			});
		}
		let e = r.hour;
		n.hour = t.hourCycle === 12 ? e % 12 || 12 : e, t.hourCycle === 12 && (n.dayPeriod = +(e >= 12)), i.includes("minute") && (n.minute = r.minute), i.includes("second") && (n.second = r.second);
	}
	return n;
}
function F(e, t) {
	return De(je(typeof e == "string" ? e : null, t), t);
}
function Me(e) {
	let t = e.hour === void 0 ? "" : `${j(e.hour, 2)}:${j(e.minute, 2)}:${j(e.second, 2)}`;
	if (!e.date) return t;
	let { year: n, month: r, day: i } = e.date;
	return `${j(n, 4)}-${j(r, 2)}-${j(i, 2)}${t ? `T${t}` : ""}`;
}
function Ne(e, t) {
	let n = Ae(e), r = Ae(t);
	if (!n || !r) return 0;
	let i = Me(n), a = Me(r);
	return n.date && r.date && (r.hour === void 0 || n.hour === void 0) && (i = i.slice(0, 10), a = a.slice(0, 10)), i < a ? -1 : +(i > a);
}
var Pe = (e) => Oe.test(e.slice(0, 10)) ? e.slice(0, 10) : void 0;
// node_modules/@ui-sdk/core/dist/components/calendar/calendar-model.js
function Fe(e, t) {
	return t ? (Array.isArray(t) ? t : [t]).some((t) => Ie(e, t)) : !1;
}
function Ie(e, t) {
	return typeof t == "string" ? e === t : typeof t == "function" ? t(e) : "from" in t ? e >= t.from && e <= t.to : "weekday" in t ? t.weekday.includes(te(e)) : "before" in t ? e < t.before : e > t.after;
}
// node_modules/@ui-sdk/core/dist/foundation/date/format.js
var Le = /* @__PURE__ */ new Set([
	"gregory",
	"iso8601",
	"buddhist",
	"japanese",
	"roc"
]), Re = /* @__PURE__ */ new Map();
function I(e, t = {}) {
	let n = `${e ?? ""}|${JSON.stringify(t)}`, r = Re.get(n);
	return r || (r = new Intl.DateTimeFormat(e, {
		...t,
		timeZone: "UTC"
	}), Le.has(r.resolvedOptions().calendar) || (r = new Intl.DateTimeFormat(e, {
		...t,
		calendar: "gregory",
		timeZone: "UTC"
	})), Re.set(n, r)), r;
}
function ze(e, t = "long") {
	let n = I(e, { month: t });
	return Array.from({ length: 12 }, (e, t) => n.format(Date.UTC(2026, t, 1)));
}
function Be(e, t = "short", n = 0) {
	let r = I(e, { weekday: t });
	return Array.from({ length: 7 }, (e, t) => r.format(Date.UTC(2026, 0, 4 + (n + t) % 7)));
}
// node_modules/@ui-sdk/core/dist/foundation/date/parse.js
var L = /[‎‏؜]/g, Ve = {
	year: "Y",
	month: "M",
	day: "D"
}, He = {
	year: "numeric",
	month: "2-digit",
	day: "2-digit"
}, Ue = /* @__PURE__ */ new Map();
function We(e) {
	let t = e ?? "", n = Ue.get(t);
	return n || Ue.set(t, n = Ge(e)), n;
}
function Ge(e) {
	let t = (/* @__PURE__ */ new Date()).getFullYear(), n = I(e, He).formatToParts(Date.UTC(t, 11, 31)), r = Ke(e), i = [], a = "", o = "";
	for (let e of n) {
		let t = e.value.replace(L, "");
		e.type === "year" || e.type === "month" || e.type === "day" ? (i.push(e.type), o += r[e.type].repeat(e.type === "year" ? 4 : 2)) : (i.length === 1 && !a && (a = t), o += t);
	}
	let s = n.map((e) => e.value.replace(L, "")).join("");
	return {
		fields: i,
		separator: a,
		placeholder: o,
		example: s
	};
}
function Ke(e) {
	try {
		let t = new Intl.DisplayNames(e, { type: "dateTimeField" }), n = (n) => {
			let r = t.of(n)?.[0]?.toLocaleUpperCase(e);
			return r && r !== r.toLocaleLowerCase(e) ? r : Ve[n];
		};
		return {
			year: n("year"),
			month: n("month"),
			day: n("day")
		};
	} catch {
		return Ve;
	}
}
function qe(e, t, n = {}) {
	let r = dt(e.replace(L, "").trim(), t);
	if (!r) return;
	let { fields: i, separator: a } = We(t);
	if ((a !== "-" || i[0] !== "year" || i[1] === "month") && E(r)) return r;
	let o = Number((n.referenceDate ?? "").slice(0, 4)) || (/* @__PURE__ */ new Date()).getFullYear(), s, c = r.toLocaleLowerCase(t);
	for (let [e, n] of at(t).spaced) {
		let t = rt(c, e);
		if (t >= 0) {
			s = n, c = `${c.slice(0, t)} ${c.slice(t + e.length)}`;
			break;
		}
	}
	let l = [];
	for (let e of c.match(/\p{N}+|[\p{L}\p{M}]+/gu) ?? []) {
		if (/^\d+$/.test(e)) {
			l.push(e);
			continue;
		}
		let n = ot(e, t);
		if (n !== void 0 && s === void 0) s = n;
		else if (!lt(e, t)) return;
	}
	let u = {};
	if (s !== void 0) {
		if (l.length > 2 || l.length === 0) return;
		let e = l.length === 1 ? [["day"]] : [tt(t), i];
		for (let n of e) {
			let e = { month: String(s) };
			n.filter((e) => e !== "month").forEach((t, n) => e[t] = l[n]);
			let r = Je(e, t, o);
			if (r) return r;
		}
	} else {
		if (l.length === 1) {
			let e = l[0];
			if (e.length !== 8 && e.length !== 6) return;
			let t = e.length - 4, n = 0;
			for (let r of i) {
				let i = r === "year" ? t : 2;
				u[r] = e.slice(n, n += i);
			}
		} else if (l.length === 2 || l.length === 3) {
			let e = nt(t), n = r.match(/\d(\D+)\d/)?.[1]?.trim() === e.separator && e.separator !== a.trim() ? e.fields : i;
			(l.length === 3 ? n : n.filter((e) => e !== "year")).forEach((e, t) => u[e] = l[t]);
		} else return;
		return Je(u, t, o);
	}
}
function Je(e, t, n) {
	let r = Xe(t);
	return D(e.year === void 0 ? n : Qe(e.year, n + r) - r, Number(e.month), Number(e.day));
}
var Ye = /* @__PURE__ */ new Map();
function Xe(e) {
	let t = e ?? "", n = Ye.get(t);
	return n === void 0 && Ye.set(t, n = Ze(e)), n;
}
function Ze(e) {
	let t = I(e, He), n = t.formatToParts(Date.UTC(2026, 11, 31)), r = Number(dt(n.find((e) => e.type === "year")?.value ?? "", e));
	return !r || t.resolvedOptions().calendar === "japanese" ? 0 : r - 2026;
}
function Qe(e, t) {
	let n = Number(e);
	if (e.length > 2) return n;
	let r = Math.floor((t + 20) / 100) * 100;
	return r + n > t + 20 ? r - 100 + n : r + n;
}
var $e = /* @__PURE__ */ new Map();
function et(e) {
	let t = e ?? "", n = $e.get(t);
	if (!n) {
		let r = (t) => I(e, t).formatToParts(Date.UTC(2026, 9, 16)).filter((e) => [
			"year",
			"month",
			"day"
		].includes(e.type)), i = I(e, { dateStyle: "short" }).formatToParts(Date.UTC(2026, 9, 16)), a = i.findIndex((e) => [
			"year",
			"month",
			"day"
		].includes(e.type));
		n = {
			named: r({
				year: "numeric",
				month: "long",
				day: "numeric"
			}).map((e) => e.type),
			short: {
				...We(e),
				fields: r({ dateStyle: "short" }).map((e) => e.type),
				separator: i[a + 1]?.value.replace(L, "").trim() ?? ""
			}
		}, $e.set(t, n);
	}
	return n;
}
var tt = (e) => et(e).named, nt = (e) => et(e).short;
function rt(e, t) {
	for (let n = e.indexOf(t); n >= 0; n = e.indexOf(t, n + 1)) {
		let r = e[n + t.length] ?? "";
		if (!/[\p{L}\p{M}\p{N}]/u.test(r) && !/[\p{L}\p{M}]/u.test(e[n - 1] ?? "")) return n;
	}
	return -1;
}
var it = /* @__PURE__ */ new Map();
function at(e) {
	let t = e ?? "", n = it.get(t);
	if (!n) {
		let r = st(e), i = [...r].filter(([e]) => /\p{L}/u.test(e) && /[^\p{L}\p{M}]/u.test(e)).sort(([e], [t]) => t.length - e.length);
		it.set(t, n = {
			lookup: r,
			spaced: i
		});
	}
	return n;
}
function ot(e, t) {
	let { lookup: n } = at(t), r = n.get(e);
	if (r !== void 0) return r;
	for (let r = 1; r < e.length - 2; r++) {
		let i = n.get(e.slice(r));
		if (i !== void 0 && lt(e.slice(0, r), t)) return i;
	}
	if (e.length < 3) return;
	let i;
	for (let [t, r] of n) if (t.startsWith(e)) {
		if (i !== void 0 && i !== r) return;
		i = r;
	}
	return i;
}
function st(e) {
	let t = /* @__PURE__ */ new Map(), n = (n, r) => t.set(n.toLocaleLowerCase(e).replace(/\.$/, ""), r);
	for (let t of ["long", "short"]) {
		ze(e, t).forEach((e, t) => n(e, t + 1));
		let r = I(e, {
			day: "numeric",
			month: t
		});
		for (let e = 0; e < 12; e++) {
			let t = r.formatToParts(Date.UTC(2026, e, 16)).find((e) => e.type === "month");
			t && n(t.value, e + 1);
		}
	}
	return t;
}
var ct = /* @__PURE__ */ new Map();
function lt(e, t) {
	let n = t ?? "", r = ct.get(n);
	if (!r) {
		r = /* @__PURE__ */ new Set();
		for (let e of [
			{ dateStyle: "short" },
			{ dateStyle: "medium" },
			{ dateStyle: "long" },
			{ dateStyle: "full" }
		]) for (let n of I(t, e).formatToParts(Date.UTC(2026, 9, 16))) if (n.type === "literal") for (let e of n.value.toLocaleLowerCase(t).match(/[\p{L}\p{M}]+/gu) ?? []) r.add(e);
		for (let e of ["long", "short"]) for (let n of Be(t, e)) r.add(n.toLocaleLowerCase(t).replace(/\.$/, ""));
		ct.set(n, r);
	}
	return r.has(e);
}
var ut = /* @__PURE__ */ new Map();
function dt(e, t) {
	let n = t ?? "", r = ut.get(n);
	if (!r) {
		let e = new Intl.NumberFormat(t, { useGrouping: !1 }).format(9876543210);
		r = new Map([...e].map((e, t) => [e, String(9 - t)])), ut.set(n, r);
	}
	let i = r;
	return e.replace(/\p{Nd}/gu, (e) => i.get(e) ?? e.normalize("NFKC"));
}
// node_modules/@ui-sdk/core/dist/components/date-input/date-input-api.js
var ft = (e) => String(e), R = (e) => {
	let t = d(e);
	return {
		kind: e.kind,
		granularity: e.granularity,
		hourCycle: e.hourCycle ?? ue(t),
		locale: t
	};
}, z = (e) => e.fieldsFor === ft(e.value), B = (e) => z(e) ? e.fields : je(e.value, R(e)), pt = /* @__PURE__ */ new WeakMap();
function mt(e) {
	let t = pt.get(e);
	return t || (t = be(R(e), B(e), z(e) ? e.buffer : null), pt.set(e, t)), t;
}
var V = (e, t) => mt(e).find((e) => e.key === t);
function H(e) {
	if (e.value !== null) return !1;
	let t = B(e);
	return M(R(e)).some((e) => t[e] !== null);
}
function U(e) {
	let { value: t, min: n, max: r } = e;
	if (t === null) return;
	if (n !== null && Ne(t, n) < 0) return "rangeUnderflow";
	if (r !== null && Ne(t, r) > 0) return "rangeOverflow";
	let i = Pe(t);
	if (i && Fe(i, e.unavailable)) return "unavailable";
}
var ht = (e, t) => {
	let n = t.granularity ?? (e === "date" ? "day" : "minute"), r = {
		kind: e,
		granularity: n,
		hourCycle: 24
	};
	return {
		kind: e,
		granularity: n,
		hourCycle: t.hourCycle === 12 || t.hourCycle === 24 ? t.hourCycle : null,
		locale: t.locale ?? null,
		min: gt(t.min, r),
		max: gt(t.max, r),
		unavailable: e === "date" ? t.unavailable ?? null : null,
		disabled: !!t.disabled,
		readOnly: !!t.readOnly,
		required: !!t.required,
		name: t.name,
		form: t.form
	};
};
function gt(e, t) {
	if (typeof e != "string") return null;
	let n = t.kind === "date" && /^\d{4}-\d{2}-\d{2}$/.test(e);
	return F(e, {
		...t,
		granularity: n ? "day" : "second"
	});
}
var W = (e, t, n) => F(n, {
	kind: e,
	granularity: t.granularity ?? (e === "date" ? "day" : "minute"),
	hourCycle: 24
});
function _t(e, t) {
	return {
		...ht(e, t),
		value: W(e, t, t.value ?? t.defaultValue ?? null),
		initial: W(e, t, t.defaultValue ?? null),
		fields: A(),
		fieldsFor: "",
		buffer: null,
		pageLocale: null,
		formDisabled: !1
	};
}
var vt = (e, t) => ({
	...ht(e, t),
	...t.defaultValue === void 0 ? {} : { initial: W(e, t, t.defaultValue) },
	...t.value === void 0 ? {} : { value: W(e, t, t.value) }
}), yt = {
	value: "string",
	defaultValue: "string",
	onValueChange: "callback",
	granularity: "string",
	hourCycle: "number",
	min: "string",
	max: "string",
	unavailable: "list",
	locale: "string",
	disabled: "boolean",
	readOnly: "boolean",
	required: "boolean",
	name: "string",
	form: "string",
	controller: "value"
}, bt = /[\s/.,:\-–]/;
function xt(e) {
	let { store: n, element: i } = e, a = m(e), o = () => R(n.get()), c = () => p(e, "segment").map(({ el: e, props: t }) => ({
		el: e,
		type: V(n.get(), t.segment?.key ?? "")?.type
	})).filter((e) => !!e.type && e.type !== "literal"), l = (e) => c().find((t) => t.type === e)?.el, h = null;
	function g(e, t, r, i) {
		let s = n.get().value;
		if (t) return n.set({
			fields: e,
			buffer: t,
			fieldsFor: ft(s)
		});
		let c = De(e, o());
		c !== s && a("value", c, {
			reason: r,
			event: i
		}), n.set({
			fields: e,
			buffer: t,
			fieldsFor: ft(c)
		});
	}
	function _(e) {
		let t = n.get();
		if (t.buffer) {
			if (!z(t)) return n.set({ buffer: null });
			g(P(t.fields), null, "input-change", e);
		}
	}
	function v(e, t, r) {
		let i = e === null ? null : F(e, o());
		if (e !== null && i === null) return !1;
		let s = i === n.get().value || a("value", i, {
			reason: t,
			event: r
		});
		return n.set({
			fields: A(),
			fieldsFor: "",
			buffer: null
		}), s;
	}
	let y = () => {
		let e = n.get();
		return !t(e) && !e.readOnly;
	};
	function b(e, t) {
		let n = c().map(({ el: e }) => e), r = n[n.indexOf(e) + t];
		return r?.focus({ preventScroll: !0 }), !!r;
	}
	function x(e, t, n) {
		let r = /* @__PURE__ */ new Date();
		if (e === "year") return r.getFullYear();
		if (e === "month") return r.getMonth() + 1;
		let [i, a] = N(e, n, o().hourCycle);
		return e === "day" ? Math.min(r.getDate(), a) : t === 1 ? i : a;
	}
	function S(e, t, r) {
		let i = B(n.get()), { hourCycle: a } = o(), s;
		if (t === "Home" || t === "End") s = we(i, e, t === "Home" ? "min" : "max", a);
		else {
			let n = t === "ArrowUp" || t === "PageUp" ? 1 : -1;
			s = Ce(i, e, n * (t.startsWith("Page") ? Ee(e) : 1), a, x(e, n, i));
		}
		g(s, null, "step-key", r);
	}
	function C(e, t, r, i) {
		let { hourCycle: a, locale: s } = o(), l = t, u = e;
		for (let e of r) {
			let t = n.get(), r = B(t), o = z(t) ? t.buffer : null, c = h === l;
			if (h = null, /\d/.test(e) && u !== "dayPeriod") {
				let t = xe(r, o, u, e, a);
				if (g(t.fields, t.buffer, "input-change", i), t.done && d()) h = l;
				else if (t.done) break;
			} else if (bt.test(e)) {
				if (c || o?.type !== u && r[u] === null) continue;
				if (_(i), !d()) break;
			} else if (/\p{L}/u.test(e)) {
				let t = Se(r, e, s);
				if (t && (u === "dayPeriod" || a === 12) && (g(t, null, "input-change", i), u === "dayPeriod" && !d())) break;
			}
		}
		function d() {
			let e = c(), t = e[e.findIndex((e) => e.el === l) + 1];
			return t ? (t.el.focus({ preventScroll: !0 }), l = t.el, u = t.type, !0) : (_(i), !1);
		}
	}
	function w(e, t, r, i) {
		let a = n.get(), s = B(a), c = z(a) ? a.buffer : null;
		if (r && c?.type === e && c.text.length > 1) {
			let t = c.text.slice(0, -1);
			return g(xe({
				...s,
				[e]: null
			}, null, e, t, o().hourCycle).fields, {
				type: e,
				text: t
			}, "input-change", i);
		}
		if (s[e] !== null || c?.type === e) return g({
			...s,
			[e]: null
		}, null, "input-change", i);
		r && b(t, -1);
	}
	function T(e) {
		let t = e.clipboardData?.getData("text/plain")?.trim();
		if (e.preventDefault(), !t || !y()) return;
		let r = n.get(), i = F(t, o());
		if (i === null && r.kind === "date") {
			let e = qe(t, d(r));
			e && (i = F(e, o()));
		}
		i !== null && v(i, "paste", e);
	}
	function E(e, t, n) {
		if (e.isComposing || e.altKey || e.ctrlKey || e.metaKey) return;
		let { key: r } = e;
		r === "ArrowLeft" || r === "ArrowRight" ? (e.preventDefault(), b(n, r === "ArrowRight" === u(n) ? -1 : 1)) : [
			"ArrowUp",
			"ArrowDown",
			"PageUp",
			"PageDown",
			"Home",
			"End"
		].includes(r) ? (e.preventDefault(), y() && S(t, r, e)) : r === "Backspace" || r === "Delete" ? (e.preventDefault(), y() && w(t, n, r === "Backspace", e)) : r === "Enter" && _(e);
	}
	function D(e, t, n) {
		if (e.isComposing && !e.cancelable) return;
		if (e.inputType === "insertLineBreak") return _(e);
		if (e.preventDefault(), !y()) return;
		let r = e.inputType;
		r.startsWith("insert") && r !== "insertFromPaste" && r !== "insertFromDrop" && e.data ? C(t, n, e.data, e) : r.startsWith("delete") && w(t, n, r.includes("Backward"), e);
	}
	function O(e, t, r, i) {
		let a = V(n.get(), e)?.text ?? "";
		if (r === a || !y()) return;
		let o = r.normalize("NFKC"), s = o.replace(/\D/g, "");
		if (e === "dayPeriod" || s === "") {
			let r = o.replace(/[^\p{L}]/gu, "").slice(-1);
			return r ? C(e, t, r, i ?? new Event("input")) : g({
				...B(n.get()),
				[e]: null
			}, null, "input-change", i);
		}
		C(e, t, (a && o.startsWith(a) ? s.slice(a.replace(/\D/g, "").length) : s) || s.slice(-1), i ?? new Event("input"));
	}
	function ee(e) {
		let t = c();
		(e ? t.find((t) => t.type === e) : t[0])?.el.focus();
	}
	function te(e) {
		let t = c();
		if (!y() || t.some(({ el: t }) => t.contains(e.target))) return;
		let n = (t) => {
			let { left: n, right: r } = t.getBoundingClientRect();
			return Math.max(n - e.clientX, e.clientX - r, 0);
		};
		return t.reduce((e, { el: t }) => !e || n(t) < n(e) ? t : e, void 0);
	}
	function k(e) {
		h = null, _(e);
	}
	function ne() {
		let { value: t, defaultValue: i } = e.options();
		r(t, i) || v(n.get().initial, "reset");
	}
	function re(e) {
		v(e || null, "restore");
	}
	return {
		getValue: () => n.get().value,
		setValue: (e, { reason: t = "imperative", event: n } = {}) => v(e, t, n),
		clear: ({ reason: e = "imperative", event: t } = {}) => v(null, e, t),
		focus: ee,
		internal: {
			keydown: E,
			beforeinput: D,
			adopt: O,
			paste: T,
			blur: k,
			reset: ne,
			restore: re,
			segmentElement: l,
			nearestSegment: te,
			firstSegment: () => c()[0]?.el,
			setFormDisabled: (e) => n.set({ formDisabled: e }),
			bindRoot(e) {
				return f(e, (e) => n.set({ pageLocale: e })), s(e, (e) => n.set({ formDisabled: e }));
			},
			rootElement: () => i("root")
		}
	};
}
var St = xt, Ct = {
	key: "",
	type: "literal",
	text: "",
	value: null,
	min: 0,
	max: 0,
	empty: !0,
	editable: !1,
	label: ""
}, G = (e, t) => (t.segment && V(e, t.segment.key)) ?? t.segment ?? Ct, wt = (e) => e.kind === "time" ? "Enter a valid time." : "Enter a valid date.", Tt = "This date isn't available.", Et = /* @__PURE__ */ new Map();
function Dt(e, t) {
	let n = (t === "rangeUnderflow" ? e.min : e.max) ?? "", r = t === "rangeUnderflow" ? `Value must be ${n} or later.` : `Value must be ${n} or earlier.`;
	if (typeof document > "u") return r;
	let i = e.kind === "time" ? "time" : e.granularity === "day" ? "date" : "datetime-local", a = `${i}|${t}|${n}`, o = Et.get(a);
	if (o === void 0) {
		let e = Object.assign(document.createElement("input"), { type: i }), s = i === "datetime-local" && !n.includes("T") ? `${n}T${t === "rangeUnderflow" ? "00:00" : "23:59"}` : n;
		t === "rangeUnderflow" ? (e.min = s, e.value = i === "time" ? "00:00" : i === "date" ? "0001-01-01" : "0001-01-01T00:00") : (e.max = s, e.value = i === "time" ? "23:59" : i === "date" ? "9999-12-31" : "9999-12-31T23:59"), o = e.validationMessage || r, Et.set(a, o);
	}
	return o;
}
function Ot(e) {
	let t = e.readOnly ? void 0 : H(e) ? "badInput" : U(e);
	return t === "unavailable" ? "customError" : t;
}
function kt(e) {
	if (H(e)) return wt(e);
	let t = U(e);
	return t === "unavailable" ? Tt : t ? Dt(e, t) : "";
}
var At = (e) => ({
	"data-disabled": t(e) ? "" : void 0,
	"data-readonly": e.readOnly ? "" : void 0,
	"data-required": e.required ? "" : void 0,
	"data-invalid": U(e) ? "" : void 0
}), jt = (e) => ({
	root: e({
		role: "group",
		state: (e) => ({
			value: e.value,
			segments: mt(e),
			disabled: t(e),
			readOnly: e.readOnly,
			invalid: !!U(e)
		}),
		attrs: (e) => ({
			...At(e),
			"data-empty": e.value === null && !H(e) ? "" : void 0
		}),
		on: {
			mousedown(e, { api: t }) {
				t.internal.nearestSegment(e) && e.preventDefault();
			},
			click: (e, { api: t }) => t.internal.nearestSegment(e)?.focus({ preventScroll: !0 })
		},
		bind(e, { api: t, store: r }) {
			let i, s = () => {
				if (o(e)) return;
				let n = t.internal.firstSegment();
				if (i && i !== n && l(i, ""), i = n, n) {
					let e = r.get();
					l(n, kt(e), Ot(e));
				}
			};
			queueMicrotask(s);
			let c = [
				t.internal.bindRoot(e),
				r.subscribe(s),
				() => i?.isConnected === !1 && l(i, ""),
				a(e, {
					value: () => r.get().value ?? "",
					state: () => r.get().value ?? "",
					restore: t.internal.restore,
					valueMissing: () => {
						let e = r.get();
						return e.required && !e.readOnly && e.value === null && !H(e);
					},
					message: () => n("text"),
					invalid: () => {
						let e = r.get(), n = Ot(e);
						if (n) return {
							flags: { [n]: !0 },
							message: kt(e),
							anchor: t.internal.firstSegment()
						};
					},
					focus: () => t.focus(),
					reset: t.internal.reset,
					disabled: t.internal.setFormDisabled,
					subscribe: r.subscribe
				})
			];
			return () => c.forEach((e) => e?.());
		}
	}),
	segment: e({
		props: { segment: "value" },
		role: (e, { props: t }) => G(e, t).editable ? "spinbutton" : void 0,
		roles: ["spinbutton"],
		focus: (e, { props: t }) => G(e, t).editable ? "native" : { none: "The text between segments is hidden and never focused." },
		keys: [
			"ArrowLeft",
			"ArrowRight",
			"ArrowUp",
			"ArrowDown",
			"PageUp",
			"PageDown",
			"Home",
			"End"
		],
		state: (e, { props: n }) => ({
			...G(e, n),
			disabled: t(e),
			readOnly: e.readOnly,
			invalid: !!U(e)
		}),
		attrs: (e, { props: n }) => {
			let r = G(e, n);
			if (!r.editable) return {
				"aria-hidden": "true",
				"data-type": "literal",
				...At(e)
			};
			let i = !!U(e);
			return {
				type: "text",
				value: r.text,
				inputmode: r.type === "dayPeriod" ? "text" : "numeric",
				"aria-label": r.label,
				"aria-valuenow": r.value === null ? void 0 : String(r.value),
				"aria-valuemin": String(r.min),
				"aria-valuemax": String(r.max),
				"aria-valuetext": r.empty ? "Empty" : r.text,
				"aria-invalid": i ? "true" : void 0,
				placeholder: r.type === "year" ? "––––" : "––",
				size: String(r.type === "year" ? 4 : 2),
				autocomplete: "off",
				autocorrect: "off",
				autocapitalize: "off",
				spellcheck: "false",
				required: e.required ? "" : void 0,
				form: e.form,
				disabled: t(e) ? "" : void 0,
				readonly: e.readOnly ? "" : void 0,
				"data-type": r.type,
				"data-empty": r.empty ? "" : void 0,
				...At(e)
			};
		},
		on: {
			keydown(e, { api: t, el: n, props: r, store: i }) {
				let a = G(i.get(), r);
				n && a.editable && t.internal.keydown(e, a.type, n);
			},
			paste(e, { api: t, props: n, store: r }) {
				G(r.get(), n).editable && t.internal.paste(e);
			},
			focusout: (e, { api: t }) => t.internal.blur(e)
		},
		bind(e, { api: t, store: n, props: r }) {
			let i = G(n.get(), r);
			if (!i.editable || !(e instanceof HTMLInputElement)) return;
			let a = i.type, o = e, s = 0, l = () => {
				cancelAnimationFrame(s), s = requestAnimationFrame(() => o.matches(":focus") && o.select());
			}, u = () => {
				let e = V(n.get(), a)?.text ?? "";
				o.value !== e && (o.value = e), o.matches(":focus") && l();
			};
			t.internal.adopt(a, o, o.value), u();
			let d = (e) => {
				e.defaultPrevented || t.internal.beforeinput(e, a, o);
			}, f = (e) => {
				e.isComposing || (t.internal.adopt(a, o, o.value, e), u());
			};
			o.addEventListener("beforeinput", d), o.addEventListener("input", f), o.addEventListener("compositionend", f), o.addEventListener("focus", l);
			let p = n.subscribe(u), m = c(o);
			return () => {
				p(), m(), cancelAnimationFrame(s), o.removeEventListener("beforeinput", d), o.removeEventListener("input", f), o.removeEventListener("compositionend", f), o.removeEventListener("focus", l);
			};
		}
	}),
	"hidden-input": e({
		attrs: (e) => ({
			type: "hidden",
			name: e.name,
			value: e.value ?? "",
			form: e.form,
			disabled: t(e) ? "" : void 0
		}),
		bind: (e, { api: t, store: n }) => i(e, {
			value: () => n.get().value ?? "",
			subscribe: n.subscribe,
			focus: () => t.focus(),
			reset: t.internal.reset,
			disabled: t.internal.setFormDisabled
		})
	})
});
// node_modules/@ui-sdk/core/dist/components/date-input/date-input.js
function Mt() {
	return h();
}
var Nt = /* @__PURE__ */ v({
	name: "date-input",
	options: yt,
	state: (e) => _t("date", e),
	sync: (e) => vt("date", e),
	api: St,
	slots: (e) => jt(e),
	agent: { actions: ["setValue", "clear"] }
}), K = /* @__PURE__ */ e(S(), 1), q = C();
function Pt(e, { segment: t, render: n, children: r, ...i }) {
	let a = {
		segment: t,
		id: t.key
	}, o = (e, t) => {
		let { value: r, ...i } = e;
		return y("input", {
			...i,
			defaultValue: r
		}, n, t);
	}, s = t.editable ? {
		...i,
		render: o
	} : {
		...i,
		render: n,
		children: r ?? t.text
	};
	return g(e, "segment", a, s, t.editable ? "input" : "span");
}
function Ft(e, t, n, { render: r, children: i, ...a }, o) {
	let s = (t) => /* @__PURE__ */ (0, q.jsxs)(q.Fragment, { children: [i === void 0 ? t.segments.map((e) => /* @__PURE__ */ (0, q.jsx)(o, { segment: e }, e.key)) : typeof i == "function" ? i(t) : i, /* @__PURE__ */ (0, q.jsx)(It, { primitive: e })] });
	return g(t, "root", {}, {
		...a,
		children: s,
		render: x(n, "div", r)
	});
}
function It({ primitive: e }) {
	return g(e, "hidden-input", {}, {}, "input");
}
// node_modules/@ui-sdk/react/dist/date-input.js
function Lt({ value: e, defaultValue: t, onValueChange: n, granularity: r, hourCycle: i, min: a, max: o, unavailable: s, locale: c, disabled: l, readOnly: u, required: d, name: f, form: p, controller: m, debug: h, ...g }) {
	let v = b();
	return Ft(Nt, _(Nt, {
		value: e,
		defaultValue: t,
		onValueChange: n,
		granularity: r,
		hourCycle: i,
		min: a,
		max: o,
		unavailable: s,
		locale: c,
		disabled: l || v?.disabled,
		readOnly: u,
		required: d,
		name: f ?? v?.name,
		form: p,
		controller: m,
		debug: h
	}), v, g, Rt);
}
function Rt(e) {
	return Pt(Nt, e);
}
// node_modules/@ui-sdk/core/dist/components/date-input/time-input.js
function zt() {
	return h();
}
var { unavailable: Bt, ...Vt } = yt, Ht = /* @__PURE__ */ v({
	name: "time-input",
	options: Vt,
	state: (e) => _t("time", e),
	sync: (e) => vt("time", e),
	api: St,
	slots: (e) => jt(e),
	agent: { actions: ["setValue", "clear"] }
}), Ut = Ht;
function Wt({ value: e, defaultValue: t, onValueChange: n, granularity: r, hourCycle: i, min: a, max: o, locale: s, disabled: c, readOnly: l, required: u, name: d, form: f, controller: p, debug: m, ...h }) {
	let g = b();
	return Ft(Ut, _(Ht, {
		value: e,
		defaultValue: t,
		onValueChange: n,
		granularity: r,
		hourCycle: i,
		min: a,
		max: o,
		locale: s,
		disabled: c || g?.disabled,
		readOnly: l,
		required: u,
		name: d ?? g?.name,
		form: f,
		controller: p,
		debug: m
	}), g, h, Gt);
}
function Gt(e) {
	return Pt(Ut, e);
}
// src/components/liquid-glass/glass-date-reel.tsx
var J = {
	row: 36,
	angle: 20 * Math.PI / 180,
	radius: 3.36,
	depth: 4,
	fade: 1.5,
	drag: 42,
	friction: 3,
	spring: {
		omega: 17.5,
		zeta: 1.04
	},
	set: {
		omega: 12.75,
		zeta: 1.04
	},
	stretch: {
		limit: 3,
		resistance: .5
	},
	wheel: 60,
	wheelSpring: {
		omega: 52.5,
		zeta: 1.18
	},
	stagger: .07,
	intro: 6,
	reveal: {
		duration: .36,
		ease: "cubic-bezier(.22,1,.36,1)",
		turn: .12
	}
}, Kt = 5, Y = 11, qt = (e) => {
	let t = new MutationObserver(e);
	return t.observe(document.documentElement, {
		attributes: !0,
		attributeFilter: ["lang"]
	}), () => t.disconnect();
}, Jt = (e) => `opacity ${J.reveal.duration}s ${J.reveal.ease} ${e * J.stagger}s`, X = (e, t) => (e % t + t) % t, Z = (e) => String(e).padStart(2, "0"), Yt = (e, t) => new Date(Date.UTC(e, t, 0)).getUTCDate(), Q = (e, t) => Math.round((t - e.min) / e.step), $ = (e, t) => e.min + (e.cyclic ? X(t, e.count) : Math.max(0, Math.min(e.count - 1, t))) * e.step;
function Xt(e, t, n) {
	let r = /* @__PURE__ */ new Date(), i = {};
	for (let t of e) t.editable && (i[t.type] = n[t.type] ?? t.value ?? void 0);
	let a = (t) => e.some((e) => e.type === t), o = a("dayPeriod"), s = `${Z(a("hour") ? o ? (i.hour ?? (r.getHours() % 12 || 12)) % 12 + ((i.dayPeriod ?? +(r.getHours() >= 12)) === 1 ? 12 : 0) : i.hour ?? r.getHours() : 0)}:${Z(i.minute ?? 0)}`;
	if (a("second") && (s += `:${Z(i.second ?? 0)}`), t === "time") return s;
	let c = i.year ?? r.getFullYear(), l = i.month ?? r.getMonth() + 1, u = Math.min(i.day ?? r.getDate(), Yt(c, l)), d = `${String(c).padStart(4, "0")}-${Z(l)}-${Z(u)}`;
	return t === "date" ? d : `${d}T${s}`;
}
function Zt(e, t) {
	let n = /* @__PURE__ */ new Date();
	n.setMinutes(Math.round(n.getMinutes() / t) * t, 0, 0);
	let r = `${Z(n.getHours())}:${Z(n.getMinutes())}`, i = `${n.getFullYear()}-${Z(n.getMonth() + 1)}-${Z(n.getDate())}`;
	return e === "time" ? r : e === "date" ? i : `${i}T${r}`;
}
var Qt = class {
	reels = /* @__PURE__ */ new Map();
	raf = 0;
	last = 0;
	reduced = !1;
	commit = () => {};
	keyAt = -1e400;
	wake() {
		this.raf || typeof window > "u" || (this.last = performance.now(), this.raf = requestAnimationFrame(this.frame));
	}
	stop() {
		cancelAnimationFrame(this.raf), this.raf = 0;
	}
	frame = (e) => {
		this.raf = 0;
		let t = Math.min(.05, Math.max(0, (e - this.last) / 1e3));
		this.last = e;
		let n = !1;
		for (let e of this.reels.values()) this.step(e, t) && (n = !0), this.draw(e);
		n && this.wake();
	};
	settle(e, t, { commit: n = !1, wait: r = 0, pace: i = J.spring } = {}) {
		e.target = t, e.pace = i, e.commit = n, e.wait = r, e.motion = "spring", e.spring.x = e.pos, this.reduced && (e.wait = 0), this.wake();
	}
	land(e, t) {
		let n = Math.round(t);
		return e.spec.cyclic ? n : Math.max(0, Math.min(e.spec.count - 1, n));
	}
	step(e, t) {
		if (e.motion === "rest" || e.motion === "drag") return !1;
		if (e.wait > 0) return e.wait -= t, !0;
		if (this.reduced) return e.pos = e.target, this.rest(e);
		if (e.motion === "glide") {
			let n = (e.target - e.pos) * Math.exp(-e.rate * t);
			return e.pos = e.target - n, e.spring.v = e.rate * n, Math.abs(n) < .002 ? (e.pos = e.target, this.rest(e)) : !0;
		}
		if (e.motion === "wheel") {
			e.wheelIdle += t, e.wheelIdle > .15 && (e.wheelTarget = this.land(e, e.wheelTarget));
			let n = w(e.spring, e.wheelTarget, J.wheelSpring, t);
			return e.pos = e.spring.x, !n && e.wheelIdle > .15 ? (e.target = e.wheelTarget, this.rest(e)) : !0;
		}
		let n = w(e.spring, e.target, e.pace, t);
		return e.pos = e.spring.x, n || !this.rest(e);
	}
	rest(e) {
		let { spec: t } = e;
		if (e.motion = "rest", e.spring.v = 0, t.cyclic) {
			let n = X(e.target, t.count);
			e.pos += n - e.target, e.target = n;
		}
		if (e.spring.x = e.pos, e.commit) {
			e.commit = !1;
			let n = $(t, e.target);
			n !== e.value && (e.value = n, this.commit(t.type, n));
		}
		return !1;
	}
	draw(e) {
		let { row: t, angle: n, radius: r, depth: i, fade: a } = J, o = r * t, s = i * o, c = Math.round(e.pos);
		for (let t = -5; t <= Kt; t++) {
			let r = c + t, i = X(r, Y), l = (r - e.pos) * n, u = e.spec.cyclic || r >= 0 && r < e.spec.count ? e.spec.label($(e.spec, r)) : "", d = Math.abs(l) < Math.PI / 2 - .001, f = Math.cos(l), p = s / (s + o * (1 - f)), m = d ? `translate3d(0px, ${(o * Math.sin(l)).toFixed(2)}px, 0px) scale(${p.toFixed(4)}, ${(p * f).toFixed(4)})` : "scale(0)", h = d ? (f ** +a).toFixed(3) : "0";
			for (let [t, n] of [[e.drum, !1], [e.lens, !0]]) {
				let r = t[i];
				r && (e.shown[i + (n ? Y : 0)] !== u && (r.textContent = u, e.shown[i + (n ? Y : 0)] = u), r.style.transform = m, r.style.opacity = n ? d ? "1" : "0" : h);
			}
		}
	}
};
function $t(e, t, n, r) {
	let { type: i } = e;
	if (i === "month") {
		let e = new Intl.DateTimeFormat(t, {
			month: "short",
			timeZone: "UTC"
		}), n = Array.from({ length: 12 }, (t, n) => e.format(Date.UTC(2001, n, 1)));
		return {
			type: i,
			min: 1,
			count: 12,
			step: 1,
			cyclic: !0,
			label: (e) => n[e - 1] ?? ""
		};
	}
	if (i === "year") return {
		type: i,
		min: r[0],
		count: r[1] - r[0] + 1,
		step: 1,
		cyclic: !1,
		label: String
	};
	if (i === "dayPeriod") {
		let e = new Intl.DateTimeFormat(t, {
			hour: "numeric",
			hour12: !0,
			timeZone: "UTC"
		}), n = (t) => e.formatToParts(Date.UTC(2001, 0, 1, t)).find((e) => e.type === "dayPeriod")?.value ?? (t < 12 ? "AM" : "PM"), r = [n(9), n(21)];
		return {
			type: i,
			min: 0,
			count: 2,
			step: 1,
			cyclic: !1,
			label: (e) => r[e] ?? ""
		};
	}
	let a = i === "minute" ? n : 1, o = i === "minute" || i === "second" || i === "hour" && e.min === 0;
	return {
		type: i,
		min: e.min,
		count: Math.floor((e.max - e.min) / a) + 1,
		step: a,
		cyclic: !0,
		label: (e) => o ? Z(e) : String(e)
	};
}
function en({ mode: e = "datetime", value: t, defaultValue: n, onValueChange: r, min: i, max: a, hourCycle: o, locale: s, unavailable: c, minuteStep: l = 1, intro: u = !0, controller: d, className: f = "", ...p }) {
	let m = (0, K.useMemo)(() => e === "time" ? zt() : Mt(), [e]), h = d ?? m, g = (0, K.useMemo)(() => new Qt(), []), _ = (0, K.useSyncExternalStore)(qt, () => s ?? (document.documentElement.lang || navigator.language), () => s ?? "en-US"), [v] = (0, K.useState)(() => t === void 0 && n === void 0 ? Zt(e, l) : n), y = (0, K.useRef)([]), b = (0, K.useRef)(null), [x, S] = (0, K.useState)(u ? "wait" : "done");
	g.commit = (t, n) => {
		let r = Xt(y.current, e, { [t]: n });
		h.setValue(r);
	}, (0, K.useEffect)(() => {
		let e = window.matchMedia("(prefers-reduced-motion: reduce)"), t = () => g.reduced = e.matches;
		return t(), e.addEventListener("change", t), () => {
			e.removeEventListener("change", t), g.stop();
		};
	}, [g]), (0, K.useEffect)(() => {
		if (x !== "wait" || !b.current) return;
		let e = b.current, t = new IntersectionObserver((e) => {
			if (!e.some((e) => e.isIntersecting)) return;
			t.disconnect();
			let n = 0;
			for (let e of g.reels.values()) {
				let { spec: t } = e, r = e.target, i = r - J.intro - n;
				!t.cyclic && i < 0 && (i = r + J.intro + n < t.count ? r + J.intro + n : r === 0 ? Math.min(t.count - 1, 1) : 0), e.pos = i, e.motion = "glide", e.rate = J.friction, e.wait = n * J.stagger + J.reveal.turn, e.commit = !1, g.draw(e), n++;
			}
			S("play"), g.wake();
		}, { threshold: .5 });
		return t.observe(e), () => t.disconnect();
	}, [x, g]);
	let C = (/* @__PURE__ */ new Date()).getFullYear(), w = [i && Number(i.slice(0, 4)) || C - 100, a && Number(a.slice(0, 4)) || C + 20], T = {
		value: t,
		defaultValue: v,
		onValueChange: r,
		min: i,
		max: a,
		hourCycle: o,
		locale: _,
		controller: h,
		className: "relative isolate flex",
		...p
	}, E = ({ segments: t, disabled: n, readOnly: r }) => (y.current = t, /* @__PURE__ */ (0, q.jsx)(tn, {
		segments: t,
		disabled: n,
		readOnly: r,
		reels: g,
		locale: _,
		step: l,
		years: w,
		mode: e,
		ctl: h,
		playing: x === "play"
	}));
	return /* @__PURE__ */ (0, q.jsx)("div", {
		ref: b,
		"data-reel-intro": x === "wait" ? "" : void 0,
		className: `relative inline-flex select-none ${f}`,
		children: e === "time" ? /* @__PURE__ */ (0, q.jsx)(Wt, {
			...T,
			children: E
		}) : /* @__PURE__ */ (0, q.jsx)(Lt, {
			...T,
			granularity: e === "date" ? "day" : "minute",
			unavailable: c,
			children: E
		})
	});
}
function tn({ segments: e, disabled: t, readOnly: n, reels: r, locale: i, step: a, years: o, mode: s, ctl: c, playing: l }) {
	let u = e.filter((e) => e.editable), d = 2 * J.radius * J.row;
	return (0, K.useLayoutEffect)(() => {
		let e = performance.now() - r.keyAt < 250 ? J.spring : J.set, t = 0;
		for (let n of u) {
			let i = r.reels.get(n.type);
			if (!i || n.value === null) continue;
			let a = i.spec.cyclic ? Q(i.spec, n.value) : Math.max(0, Math.min(i.spec.count - 1, Q(i.spec, n.value))), o = i.spec.cyclic ? X(i.target, i.spec.count) : i.target;
			if (i.value = n.value, a === o || i.motion === "drag") continue;
			let s = a;
			if (i.spec.cyclic) {
				let e = i.spec.count, t = X(a - o, e);
				t > e / 2 && (t -= e), s = i.target + t;
			}
			r.settle(i, s, {
				wait: t * J.stagger,
				pace: e
			}), t++;
		}
	}), /* @__PURE__ */ (0, q.jsxs)(q.Fragment, { children: [
		/* @__PURE__ */ (0, q.jsx)("div", {
			"aria-hidden": !0,
			className: "pointer-events-none absolute inset-x-0 z-[1] rounded-xl bg-black/[0.05] dark:bg-white/[0.1]",
			style: {
				top: d / 2 - J.row / 2,
				height: J.row
			}
		}),
		u.map((e, u) => /* @__PURE__ */ (0, q.jsx)(rn, {
			segment: e,
			disabled: t,
			readOnly: n,
			order: u,
			reels: r,
			locale: i,
			step: a,
			years: o,
			mode: s,
			ctl: c,
			height: d,
			playing: l
		}, e.type)),
		e.filter((e) => !e.editable).map((e) => /* @__PURE__ */ (0, q.jsx)(nn, {
			mode: s,
			segment: e,
			className: "hidden"
		}, e.key))
	] });
}
function nn({ mode: e, ...t }) {
	return e === "time" ? /* @__PURE__ */ (0, q.jsx)(Gt, { ...t }) : /* @__PURE__ */ (0, q.jsx)(Rt, { ...t });
}
function rn({ segment: e, disabled: t, readOnly: n, order: r, reels: i, locale: a, step: o, years: s, mode: c, ctl: l, height: u, playing: d }) {
	let f = (0, K.useRef)(null), p = (0, K.useRef)(null), m = (0, K.useRef)(null), h = (0, K.useMemo)(() => $t(e, a, o, s), [
		e.type,
		e.min,
		e.max,
		a,
		o,
		s[0],
		s[1]
	]);
	(0, K.useLayoutEffect)(() => {
		let t = i.reels.get(e.type), n = e.value === null ? 0 : Q(h, e.value), r = h.cyclic ? n : Math.max(0, Math.min(h.count - 1, n));
		if (!t) t = {
			spec: h,
			pos: r,
			target: r,
			value: e.value,
			motion: "rest",
			spring: {
				x: r,
				v: 0
			},
			pace: J.spring,
			rate: J.friction,
			wait: 0,
			commit: !1,
			wheelTarget: r,
			wheelIdle: 0,
			drag: null,
			el: null,
			drum: [],
			lens: [],
			shown: []
		}, i.reels.set(e.type, t);
		else if (t.spec !== h) {
			let e = t.motion === "rest";
			t.spec = h, e && (t.pos = t.target = t.spring.x = r);
		}
		t.el = f.current, t.drum = Array.from(p.current?.children ?? []), t.lens = Array.from(m.current?.children ?? []), t.shown = [], i.draw(t);
	}, [
		i,
		e.type,
		h
	]), (0, K.useEffect)(() => () => void i.reels.delete(e.type), [i, e.type]), (0, K.useEffect)(() => {
		let r = f.current;
		if (!r) return;
		let a = (a) => {
			let o = i.reels.get(e.type);
			if (!o || t || n) return;
			a.preventDefault();
			let s = a.deltaMode === 1 ? a.deltaY * 16 : a.deltaMode === 2 ? a.deltaY * r.clientHeight : a.deltaY;
			o.motion !== "wheel" && (o.wheelTarget = o.motion === "rest" ? o.target : o.pos, o.spring.x = o.pos), o.motion = "wheel", o.commit = !0, o.wait = 0, o.wheelIdle = 0, o.wheelTarget += s / J.wheel, h.cyclic || (o.wheelTarget = Math.max(0, Math.min(h.count - 1, o.wheelTarget))), i.wake();
		};
		return r.addEventListener("wheel", a, { passive: !1 }), () => r.removeEventListener("wheel", a);
	}, [
		i,
		e.type,
		t,
		n,
		h
	]);
	let g = J.drag, _ = (r) => {
		let a = i.reels.get(e.type);
		if (!a || t || r.button !== 0) return;
		r.preventDefault();
		let o = r.currentTarget.querySelector("input");
		o && (o.dataset.pressed = "", o.focus({ preventScroll: !0 })), n || (r.currentTarget.setPointerCapture(r.pointerId), a.motion = "drag", a.wait = 0, a.drag = {
			y0: r.clientY,
			pos0: a.pos,
			samples: [{
				t: performance.now(),
				y: r.clientY
			}],
			moved: 0,
			pointer: r.pointerId
		}, r.currentTarget.closest("[data-slot]")?.setAttribute("data-dragging", ""));
	}, v = (t) => {
		let n = i.reels.get(e.type), r = n?.drag;
		if (!n || !r || r.pointer !== t.pointerId) return;
		r.moved = Math.max(r.moved, Math.abs(t.clientY - r.y0)), r.samples.push({
			t: performance.now(),
			y: t.clientY
		}), r.samples.length > 8 && r.samples.shift();
		let a = r.pos0 - (t.clientY - r.y0) / g, { limit: o, resistance: s } = J.stretch, c = n.spec.count - 1;
		n.pos = n.spec.cyclic ? a : a < 0 ? -T(-a, o, s) : a > c ? c + T(a - c, o, s) : a, i.draw(n);
	}, y = (t) => {
		let n = i.reels.get(e.type), r = n?.drag;
		if (!n || !r || r.pointer !== t.pointerId) return;
		n.drag = null, t.currentTarget.closest("[data-slot]")?.removeAttribute("data-dragging");
		let { spec: a } = n;
		if (r.moved < 4 && t.type === "pointerup") {
			let e = t.currentTarget.getBoundingClientRect(), r = J.radius * J.row, a = Math.max(-1, Math.min(1, (t.clientY - (e.top + e.height / 2)) / r)), o = Math.asin(a) / J.angle;
			i.settle(n, i.land(n, n.pos + o), { commit: !0 });
			return;
		}
		let o = performance.now(), s = r.samples.filter((e) => o - e.t < 60), c = s[0], l = s[s.length - 1], u = c && l ? (l.t - c.t) / 1e3 : 0, d = u > .004 ? -((l.y - c.y) / g) / u : 0;
		if (n.spring.v = d, !(!a.cyclic && (n.pos < 0 || n.pos > a.count - 1)) && Math.abs(d) > .5) {
			let e = i.land(n, n.pos + d / J.friction), t = d / (e - n.pos);
			if (t > 1 && t < 8) {
				n.target = e, n.rate = t, n.motion = "glide", n.commit = !0, n.wait = 0, i.wake();
				return;
			}
			i.settle(n, e, { commit: !0 }), n.spring.v = d;
		} else i.settle(n, i.land(n, n.pos), { commit: !0 });
	}, b = (r) => {
		if (i.keyAt = performance.now(), r.key !== "Shift" && r.target instanceof HTMLElement && delete r.target.dataset.pressed, n || t || e.value === null) return;
		let a = Q(h, e.value), o = null;
		if (h.type === "year") {
			let e = {
				ArrowUp: 1,
				ArrowDown: -1,
				PageUp: 5,
				PageDown: -5
			}[r.key];
			r.key === "Home" ? o = 0 : r.key === "End" ? o = h.count - 1 : e && (o = Math.max(0, Math.min(h.count - 1, a + e)));
		} else if (h.step > 1) {
			let e = {
				ArrowUp: 1,
				ArrowDown: -1,
				PageUp: 3,
				PageDown: -3
			}[r.key];
			e && (o = a + e);
		}
		o !== null && (r.preventDefault(), r.stopPropagation(), l.setValue(Xt(an(i), c, { [h.type]: $(h, o) })));
	}, x = (t) => {
		delete t.currentTarget.dataset.pressed, h.step !== 1 && e.value !== null && e.value % h.step !== 0 && l.setValue(Xt(an(i), c, { minute: $(h, Q(h, e.value)) }));
	}, S = (0, K.useMemo)(() => Array.from({ length: Math.min(h.count, 400) }, (e, t) => h.label(h.min + t * h.step)), [h]), C = "absolute inset-x-0 top-1/2 text-center whitespace-nowrap will-change-transform", w = {
		height: J.row,
		marginTop: -J.row / 2,
		lineHeight: `${J.row}px`,
		opacity: 0
	};
	return /* @__PURE__ */ (0, q.jsxs)("div", {
		ref: f,
		"data-reel": e.type,
		onPointerDown: _,
		onPointerMove: v,
		onPointerUp: y,
		onPointerCancel: y,
		onKeyDownCapture: b,
		className: "relative cursor-grab touch-none px-2 text-lg tabular-nums in-data-dragging:cursor-grabbing in-data-disabled:cursor-default in-data-disabled:opacity-50",
		style: {
			height: u,
			"--reel-i": r
		},
		children: [
			/* @__PURE__ */ (0, q.jsx)("span", {
				"aria-hidden": !0,
				className: "invisible grid font-medium",
				style: {
					height: J.row,
					lineHeight: `${J.row}px`,
					marginTop: u / 2 - J.row / 2
				},
				children: S.map((e, t) => /* @__PURE__ */ (0, q.jsx)("span", {
					className: "col-start-1 row-start-1 whitespace-nowrap",
					children: e
				}, t))
			}),
			/* @__PURE__ */ (0, q.jsx)("span", {
				ref: p,
				"aria-hidden": !0,
				"data-reel-drum": "",
				className: "pointer-events-none absolute inset-x-2 inset-y-0 z-0 text-neutral-500 in-data-reel-intro:opacity-0 dark:text-neutral-400",
				style: { transition: Jt(d ? r : 0) },
				children: Array.from({ length: Y }, (e, t) => /* @__PURE__ */ (0, q.jsx)("span", {
					"data-reel-item": "",
					className: C,
					style: w
				}, t))
			}),
			/* @__PURE__ */ (0, q.jsx)("span", {
				ref: m,
				"aria-hidden": !0,
				"data-reel-drum": "",
				"data-reel-window": "",
				className: "pointer-events-none absolute inset-x-2 z-[2] overflow-hidden font-medium text-neutral-900 in-data-reel-intro:opacity-0 in-data-invalid:text-[#FF3B30] dark:text-white dark:in-data-invalid:text-[#FF453A]",
				style: {
					top: u / 2 - J.row / 2,
					height: J.row,
					transition: Jt(d ? r : 0)
				},
				children: Array.from({ length: Y }, (e, t) => /* @__PURE__ */ (0, q.jsx)("span", {
					"data-reel-item": "",
					className: C,
					style: {
						...w,
						top: J.row / 2
					}
				}, t))
			}),
			/* @__PURE__ */ (0, q.jsx)(nn, {
				mode: c,
				segment: e,
				inputMode: "none",
				onBlur: x,
				className: "absolute inset-0 z-[3] size-full cursor-[inherit] appearance-none rounded-xl bg-transparent text-transparent caret-transparent outline-none! selection:bg-transparent data-pressed:opacity-0 focus-visible:not-data-pressed:ring-2 focus-visible:not-data-pressed:ring-[#3291FF]"
			})
		]
	});
}
function an(e) {
	return Array.from(e.reels.values()).map((e) => ({
		type: e.spec.type,
		value: e.value,
		editable: !0,
		key: e.spec.type,
		text: "",
		min: e.spec.min,
		max: e.spec.min + (e.spec.count - 1) * e.spec.step,
		empty: e.value === null,
		label: ""
	}));
}
export { en as GlassDateReel, en as default };
