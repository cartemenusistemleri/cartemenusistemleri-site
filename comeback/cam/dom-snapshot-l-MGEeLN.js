// src/components/liquid-glass/dom-snapshot.ts
var e = (e) => !!e && e !== "transparent" && !/rgba\(.*,\s*0\)$/.test(e) && !/\/\s*0\)$/.test(e);
function t(e, t) {
	let n = [], r = 0, i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a];
		o === "(" ? r++ : o === ")" ? r-- : o === t && r === 0 && (n.push(e.slice(i, a)), i = a + 1);
	}
	return n.push(e.slice(i)), n.map((e) => e.trim()).filter(Boolean);
}
var n = (e, t) => e.endsWith("%") ? t * parseFloat(e) / 100 : parseFloat(e) || 0;
function r(e, t) {
	if (!e) return t / 2;
	let r = /^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);
	return r ? t * Number(r[1]) / 100 + (r[2] === "-" ? -1 : 1) * Number(r[3]) : /^-?[\d.]/.test(e) ? n(e, t) : e === "left" || e === "top" ? 0 : e === "right" || e === "bottom" ? t : t / 2;
}
function i(e, n, i) {
	let [a, o, s, c] = t(e, " ");
	return c ? [a === "right" ? n - r(o, n) : r(o, n), s === "bottom" ? i - r(c, i) : r(c, i)] : ((a === "top" || a === "bottom" || o === "left" || o === "right") && ([a, o] = [o, a]), [r(a, n), r(o, i)]);
}
var a = /* @__PURE__ */ new WeakMap();
function o(e, t = "") {
	let n = a.get(e);
	if (n && n.key === t) return n.ok;
	let r = !1;
	try {
		let t = document.createElement("canvas");
		t.width = t.height = 1;
		let n = t.getContext("2d", { willReadFrequently: !0 });
		n && (n.drawImage(e, 0, 0, 1, 1), n.getImageData(0, 0, 1, 1), r = !0);
	} catch {}
	return a.set(e, {
		key: t,
		ok: r
	}), r;
}
var s = /* @__PURE__ */ new WeakMap();
function c(e, t) {
	if (e.complete) return e.naturalWidth > 0;
	if (!t) return !1;
	let n = s.get(e);
	if (!n) {
		let t = n = /* @__PURE__ */ new Set();
		s.set(e, t), e.addEventListener("load", () => {
			s.delete(e), t.forEach((e) => e());
		}, { once: !0 });
	}
	return n.add(t), !1;
}
var l = (e) => {
	try {
		let t = new URL(e, location.href);
		return t.protocol === "data:" || t.protocol === "blob:" || t.origin === location.origin;
	} catch {
		return !1;
	}
}, u = /* @__PURE__ */ new Map();
function d(e) {
	let t = u.get(e);
	return t || (u.size > 200 && u.clear(), t = new Image(), l(e) || (t.crossOrigin = "anonymous"), t.decoding = "async", t.src = e, u.set(e, t)), t;
}
function f(e, t, n, r, a, o, s) {
	let c = s.objectFit, l = a.w, u = a.h;
	if (c !== "fill") {
		let e = Math.min(a.w / n, a.h / r), t = c === "cover" ? Math.max(a.w / n, a.h / r) : c === "none" ? 1 : c === "scale-down" ? Math.min(1, e) : e;
		l = n * t, u = r * t;
	}
	let [d, f] = i(s.objectPosition, a.w - l, a.h - u), p = o > 0 || l > a.w + .5 || u > a.h + .5;
	p && (e.save(), e.beginPath(), e.roundRect(a.x, a.y, a.w, a.h, o), e.clip()), e.drawImage(t, a.x + d, a.y + f, l, u), p && e.restore();
}
var p = /* @__PURE__ */ new WeakMap(), m = !1;
function h(e, t, n, r, i, a) {
	if (m) return;
	let s = `${n}|${a}|${Math.round(r.w)}x${Math.round(r.h)}`, l = p.get(t);
	if (!l || l.key !== s) {
		let e = t.cloneNode(!0), i = [t, ...t.querySelectorAll("*")], a = [e, ...e.querySelectorAll("*")];
		i.forEach((e, t) => {
			let n = getComputedStyle(e), r = a[t];
			r.removeAttribute("class"), r.style.fill = n.fill, r.style.stroke = n.stroke, r.style.animation = "none";
		}), e.setAttribute("xmlns", "http://www.w3.org/2000/svg"), e.setAttribute("width", String(r.w)), e.setAttribute("height", String(r.h)), e.style.color = n;
		let o = new Image();
		o.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(e))}`, l = {
			key: s,
			image: o
		}, p.set(t, l);
	}
	c(l.image, i) && (o(l.image) ? e.drawImage(l.image, r.x, r.y, r.w, r.h) : m = !0);
}
function g(e, n) {
	let r = [];
	for (let i of e) {
		let e = t(i, " "), a = [];
		for (; e.length && /^-?[\d.]+(%|px)$/.test(e[e.length - 1]);) a.unshift(e.pop());
		if (!e.length) continue;
		let o = e.join(" ").replace(/currentcolor/gi, n);
		a.length || r.push({
			color: o,
			at: null,
			px: !1
		});
		for (let e of a) r.push({
			color: o,
			at: parseFloat(e),
			px: e.endsWith("px")
		});
	}
	return r.length > 1 ? r : null;
}
function _(e, n) {
	let r = /^url\((['"]?)(.*)\1\)$/.exec(e);
	if (r) return {
		kind: "url",
		src: r[2]
	};
	let i = /^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);
	if (!i) return null;
	let a = !!i[1], o = t(i[3], ","), s = o[0] ?? "", c = s.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i, "").trim(), l = c === "" && s !== "";
	if (i[2] === "linear") {
		let e = Math.PI, t = "", r = l;
		if (/^to\s/.test(c)) {
			let n = /top/.test(c) ? "t" : /bottom/.test(c) ? "b" : "", i = /left/.test(c) ? "l" : /right/.test(c) ? "r" : "";
			n && i ? t = n + i : e = {
				t: 0,
				r: Math.PI / 2,
				b: Math.PI,
				l: Math.PI * 1.5
			}[n || i] ?? Math.PI, r = !0;
		} else if (/^-?[\d.]+(deg|grad|rad|turn)$/.test(c)) {
			let t = parseFloat(c);
			e = c.endsWith("turn") ? t * Math.PI * 2 : c.endsWith("grad") ? t * Math.PI / 200 : c.endsWith("rad") ? t : t * Math.PI / 180, r = !0;
		}
		let i = g(r ? o.slice(1) : o, n);
		return i && {
			kind: "linear",
			repeating: a,
			stops: i,
			angle: e,
			corner: t
		};
	}
	let u = l || /^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(c), [d = "", f = "center"] = u ? c.split(/\s*\bat\s+/) : [], p = d.match(/-?[\d.]+(px|%)/g) ?? [], m = g(u ? o.slice(1) : o, n);
	return m && {
		kind: "radial",
		repeating: a,
		stops: m,
		circle: /circle/.test(d) || p.length === 1,
		extent: /(closest|farthest)-(side|corner)/.exec(d)?.[0] ?? "farthest-corner",
		size: p,
		at: f
	};
}
var v = /* @__PURE__ */ new Map();
function y(e) {
	let n = e.backgroundImage, r = /currentcolor/i.test(n) ? `${n}|${e.color}` : n, i = v.get(r);
	return i || (v.size > 300 && v.clear(), i = t(n, ",").map((t) => _(t, e.color)), v.set(r, i)), i;
}
function b(e) {
	let t = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);
	if (t) return `rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;
	let n = /^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);
	return n ? `${n[1]} / 0)` : e;
}
function x(t, n, r, i = 1) {
	let a = t.map((e) => e.at === null ? null : e.px ? e.at / Math.max(n, 1e-6) : e.at / 100);
	a[0] === null && (a[0] = 0), a[a.length - 1] === null && (a[a.length - 1] = 1);
	for (let e = 1; e < a.length; e++) {
		if (a[e] === null) {
			let t = e;
			for (; a[t] === null;) t++;
			let n = a[e - 1], r = Math.max(a[t], n);
			for (let i = e; i < t; i++) a[i] = n + (r - n) * (i - e + 1) / (t - e + 1);
		}
		a[e] = Math.max(a[e], a[e - 1]);
	}
	let o = [];
	t.forEach((n, r) => {
		let i = a[r], s = t[r - 1], c = t[r + 1], l = !e(n.color), u = l && !!s && e(s.color), d = l && !!c && e(c.color);
		u && o.push([i, b(s.color)]), d && o.push([i, b(c.color)]), !u && !d && o.push([i, n.color]);
	});
	let s = o[0][0], c = o[o.length - 1][0], l = c - s;
	if (r && l > 1e-4) {
		let e = Math.floor(-s / l), t = Math.ceil((i - s) / l) - e;
		if (t > 200) return null;
		let n = o;
		o = [];
		for (let r = e; r < e + t; r++) for (let [e, t] of n) o.push([e + r * l, t]);
		s += e * l, c = s + t * l;
	}
	let u = Math.max(c - s, .02 / Math.max(n, 1e-6));
	return {
		from: s,
		to: s + u,
		stops: o.map(([e, t]) => [Math.min(1, Math.max(0, (e - s) / u)), t])
	};
}
function S(e, t, r, a) {
	if (t.kind === "linear") {
		let n = t.angle;
		if (t.corner) {
			let e = Math.atan2(a, r);
			n = {
				tr: e,
				br: Math.PI - e,
				bl: Math.PI + e,
				tl: -e
			}[t.corner] ?? e;
		}
		let i = Math.sin(n), o = Math.cos(n), s = Math.abs(r * i) + Math.abs(a * o), c = x(t.stops, s, t.repeating);
		if (!c) return;
		let l = (e) => r / 2 + i * s * (e - .5), u = (e) => a / 2 - o * s * (e - .5), d = e.createLinearGradient(l(c.from), u(c.from), l(c.to), u(c.to));
		for (let [e, t] of c.stops) d.addColorStop(e, t);
		e.fillStyle = d, e.fillRect(0, 0, r, a);
		return;
	}
	let [o, s] = i(t.at, r, a), c = [Math.abs(o), Math.abs(r - o)], l = [Math.abs(s), Math.abs(a - s)], u = t.extent.startsWith("closest") ? Math.min : Math.max, d = u(...c), f = u(...l);
	if (t.size.length ? (d = n(t.size[0], r), f = t.size[1] ? n(t.size[1], a) : d) : t.circle ? d = f = t.extent.endsWith("corner") ? Math.hypot(d, f) : u(d, f) : t.extent.endsWith("corner") && (d *= Math.SQRT2, f *= Math.SQRT2), d < .01 || f < .01) return;
	let p = x(t.stops, d, t.repeating, Math.hypot(Math.max(...c) / d, Math.max(...l) / f));
	if (!p) return;
	let m = Math.max(0, d * p.from), h = e.createRadialGradient(0, 0, m, 0, 0, Math.max(d * p.to, m + .001));
	for (let [e, t] of p.stops) h.addColorStop(e, t);
	e.save(), e.translate(o, s), e.scale(1, f / d), e.fillStyle = h, e.fillRect(-o, -s * d / f, r, a * d / f), e.restore();
}
function C(e, r, a, s, l) {
	let u = y(r), f = t(r.backgroundSize, ","), p = t(r.backgroundPosition, ","), m = t(r.backgroundRepeat, ",");
	for (let r = u.length - 1; r >= 0; r--) {
		let h = u[r];
		if (!h) continue;
		let g = null, _ = a.w, v = a.h;
		if (h.kind === "url") {
			if (g = d(h.src), !c(g, l) || !o(g)) continue;
			_ = g.naturalWidth, v = g.naturalHeight;
		}
		let y = f[r % f.length] ?? "auto";
		if (y === "cover" || y === "contain") {
			let e = (y === "cover" ? Math.max : Math.min)(a.w / _, a.h / v);
			_ *= e, v *= e;
		} else {
			let [e = "auto", r = "auto"] = t(y, " "), i = _ / v;
			e !== "auto" && (_ = n(e, a.w)), r !== "auto" && (v = n(r, a.h)), g && e !== "auto" && r === "auto" && (v = _ / i), g && e === "auto" && r !== "auto" && (_ = v * i);
		}
		if (!(_ >= .5 && v >= .5)) continue;
		let [b, x] = i(p[r % p.length] ?? "0% 0%", a.w - _, a.h - v), C = m[r % m.length] ?? "repeat", [w, T = w] = C.split(" "), E = C !== "repeat-y" && w !== "no-repeat", D = C !== "repeat-x" && T !== "no-repeat", O = a.x + b, k = a.y + x, A = E ? Math.floor((s.x - O) / _) : 0, j = E ? Math.floor((s.x + s.w - O - .01) / _) : 0, M = D ? Math.floor((s.y - k) / v) : 0, N = D ? Math.floor((s.y + s.h - k - .01) / v) : 0;
		if (!((j - A + 1) * (N - M + 1) > 400)) try {
			for (let t = M; t <= N; t++) for (let n = A; n <= j; n++) e.save(), e.translate(O + n * _, k + t * v), g ? e.drawImage(g, 0, 0, _, v) : S(e, h, _, v), e.restore();
		} catch {
			e.restore();
		}
	}
}
function w(e, t, n, r, i, a, o, s) {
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
var T;
function E(e, t, n, r) {
	let i = e.getTransform(), a = i.a, o = i.d, s = Math.max(0, Math.floor(t.x * a + i.e)), c = Math.max(0, Math.floor(t.y * o + i.f)), l = Math.min(e.canvas.width, Math.ceil((t.x + t.w) * a + i.e)) - s, u = Math.min(e.canvas.height, Math.ceil((t.y + t.h) * o + i.f)) - c;
	if (l < 1 || u < 1) return;
	let d = Math.ceil(r * a * 3);
	T ??= document.createElement("canvas"), T.width = l + 2 * d, T.height = u + 2 * d;
	let f = T.getContext("2d");
	f && (f.imageSmoothingEnabled = !1, f.drawImage(e.canvas, s, c, l, u, d, d, l, u), f.drawImage(T, d, d, 1, u, 0, d, d, u), f.drawImage(T, d + l - 1, d, 1, u, d + l, d, d, u), f.drawImage(T, 0, d, l + 2 * d, 1, 0, 0, l + 2 * d, d), f.drawImage(T, 0, d + u - 1, l + 2 * d, 1, 0, d + u, l + 2 * d, d), e.save(), e.beginPath(), e.roundRect(t.x, t.y, t.w, t.h, n), e.clip(), e.setTransform(1, 0, 0, 1, 0, 0), e.globalAlpha = 1, e.clearRect(s, c, l, u), e.filter = `blur(${r * a}px)`, e.drawImage(T, s - d, c - d), e.restore());
}
function D(e, t) {
	let n = e.position !== "static", r = (n || t) && e.zIndex !== "auto" && parseInt(e.zIndex, 10) || 0;
	return r ? [r < 0 ? 0 : 3, r] : [n || e.opacity !== "1" || e.transform !== "none" || e.filter !== "none" || e.isolation === "isolate" || (e.backdropFilter || "none") !== "none" ? 2 : 1, 0];
}
function O(e, t) {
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
var k = (e) => e.width <= 0 || e.height <= 0 || e.width <= 1 && e.height <= 1, A;
function j(e) {
	if (A?.of === e) return A.is;
	let t;
	try {
		t = Intl.getCanonicalLocales(e)[0];
	} catch {}
	return A = {
		of: e,
		is: t
	}, t;
}
function M(t, n, r) {
	let { origin: i, region: a, pinnedIn: s, skip: l, onStale: u, cacheKey: p = document.documentElement.className, found: m } = r, g = i.left, _ = i.top, v = [], y = (e) => !a || e.right > a.left && e.left < a.right && e.bottom > a.top && e.top < a.bottom, b = j(document.documentElement.lang), x = document.createRange(), S = (e, r, i = !1, a = getComputedStyle(e), o) => {
		if (l?.(e) || a.display === "none" || a.visibility === "hidden") return;
		let s = r * Number(a.opacity);
		if (s < .01) return;
		if (!i && e !== n && (a.position === "fixed" || a.position === "sticky")) {
			v.push({
				element: e,
				opacity: r
			}), m?.pinned.push(e);
			return;
		}
		let c = () => {
			let n = /flex|grid/.test(a.display), r = [];
			for (let t of e.childNodes) {
				if (!(t instanceof Element)) {
					r.push({
						node: t,
						childStyle: null,
						layer: 1,
						z: 0
					});
					continue;
				}
				let e = getComputedStyle(t), i;
				if (e.position !== "fixed" && e.position !== "sticky" && e.display !== "contents" && (i = t.getBoundingClientRect(), k(i) || !y(i))) continue;
				let [a, o] = D(e, n);
				r.push({
					node: t,
					childStyle: e,
					layer: a,
					z: o,
					rect: i
				});
			}
			r.sort((e, t) => e.layer - t.layer || e.z - t.z);
			for (let { node: e, childStyle: n, rect: i } of r) n ? S(e, s, !1, n, i) : e.nodeType === Node.TEXT_NODE && (t.globalAlpha = s, w(t, e, a, g, _, b, y, x));
		};
		if (a.display === "contents") {
			c();
			return;
		}
		let u = o ?? e.getBoundingClientRect();
		if (k(u) || !y(u)) return;
		if (m) {
			if (i) m.touched = !0;
			else if (!m.loose) {
				let t = e.style;
				m.loose = a.animationName !== "none" || a.backgroundImage !== "none" && a.backgroundAttachment.includes("fixed") || !!t && !!(t.transform || t.translate || t.rotate || t.scale);
			}
		}
		let d = {
			x: u.left - g,
			y: u.top - _,
			w: u.width,
			h: u.height
		}, f = O(a.clipPath, d);
		f && (t.save(), t.clip(f));
		try {
			T(e, a, u, d, s, c);
		} finally {
			f && t.restore();
		}
	}, T = (r, i, s, l, m, v) => {
		let y = Math.min(parseFloat(i.borderTopLeftRadius) || 0, s.width / 2, s.height / 2), b = /blur\(([\d.]+)px\)/.exec(i.backdropFilter);
		b && E(t, l, y, Number(b[1])), t.globalAlpha = m;
		let x = i.backgroundClip !== "text";
		if (x && e(i.backgroundColor) && (t.beginPath(), t.roundRect(l.x, l.y, l.w, l.h, y), t.fillStyle = i.backgroundColor, t.fill()), x && i.backgroundImage !== "none") {
			let e = { ...l };
			a && (e.x = Math.max(l.x, a.left - g), e.y = Math.max(l.y, a.top - _), e.w = Math.min(l.x + l.w, a.right - g) - e.x, e.h = Math.min(l.y + l.h, a.bottom - _) - e.y);
			let n = i.backgroundAttachment.includes("fixed") ? {
				x: -g,
				y: -_,
				w: innerWidth,
				h: innerHeight
			} : l;
			t.save(), t.beginPath(), t.roundRect(l.x, l.y, l.w, l.h, y), t.clip(), C(t, i, n, e, u), t.restore();
		}
		let S = parseFloat(i.borderTopWidth) || 0;
		if (S > 0 && i.borderTopStyle !== "none" && e(i.borderTopColor) && (t.beginPath(), t.roundRect(l.x + S / 2, l.y + S / 2, l.w - S, l.h - S, Math.max(0, y - S / 2)), t.lineWidth = S, t.strokeStyle = i.borderTopColor, t.setLineDash(i.borderTopStyle === "dashed" ? [4, 3] : []), t.stroke(), t.setLineDash([])), r instanceof SVGSVGElement) {
			h(t, r, i.color, l, u, p);
			return;
		}
		if (r instanceof HTMLCanvasElement) {
			r.width && r.height && o(r) && t.drawImage(r, l.x, l.y, l.w, l.h);
			return;
		}
		if (r instanceof HTMLImageElement) {
			let e = r.currentSrc || r.src;
			if (!e) return;
			let n = r.complete && r.naturalWidth && o(r, e) ? r : d(e);
			c(n, u) && o(n, e) && f(t, n, n.naturalWidth, n.naturalHeight, l, y, i);
			return;
		}
		if (r instanceof HTMLVideoElement) {
			r.readyState >= 2 && r.videoWidth && o(r, r.currentSrc) && f(t, r, r.videoWidth, r.videoHeight, l, y, i);
			return;
		}
		let w = r !== n && i.overflow !== "visible" && r !== document.body && r !== document.documentElement;
		w && (t.save(), t.beginPath(), t.roundRect(l.x, l.y, l.w, l.h, y), t.clip()), v(), w && t.restore();
	};
	S(n, 1);
	for (let e = 0; e < v.length; e++) {
		if (s) {
			let t = v[e].element.getBoundingClientRect();
			if (!(t.right > s.left && t.left < s.right && t.bottom > s.top && t.top < s.bottom)) continue;
		}
		S(v[e].element, v[e].opacity, !0);
	}
	t.globalAlpha = 1;
}
function N(e, t, n, r, i) {
	M(e, t, {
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
export { M as n, N as t };
