import { n as e } from "./dom-snapshot-l-MGEeLN.js";
import { C as t, _ as n, h as r } from "./engine-BdFdZUdL.js";
// src/components/liquid-glass/glass-gather.ts
var i = {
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
}, a = 120, o = "#version 300 es\nin vec2 aPos;\nout vec2 vUV;\nvoid main() {\n  vUV = aPos * 0.5 + 0.5;\n  vUV.y = 1.0 - vUV.y;\n  gl_Position = vec4(aPos, 0.0, 1.0);\n}", s = "#version 300 es\nprecision highp float;\nin vec2 vUV;\nout vec4 outColor;\nuniform sampler2D uPage;\nuniform vec2  uRes;     // the field, CSS px\nuniform float uDpr;\nuniform vec2  uO;       // the point, CSS px from the field's top left\nuniform float uSpan;    // the length the lean is measured by, CSS px\nuniform float uReach;   // where the field ends, CSS px from the point\nuniform float uScale;   // 0..1, how hard the page moves, by the span\nuniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)\nuniform float uHaze;    // 0..1, how much the gather softens\nuniform float uFront;   // the crest, CSS px from the point\nuniform float uWidth;   // crest half-width, CSS px\nuniform float uRing;    // 0..1, ripple strength (fades as it travels)\nuniform vec2  uLean;    // the pull at the point, and the share of the span it fades over\nuniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px\nuniform float uSplit;   // how far apart the colours are read at the crest, CSS px\nuniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)\nuniform float uKeepR;   // its corner radius, CSS px\n\nvec4 page(vec2 p, float lod) {\n  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);\n}\n\nvec4 soft(vec2 p, float r) {\n  if (r < 0.4) return page(p, 0.0);\n  float lod = max(0.0, log2(r * uDpr / 5.0));\n  vec4 acc = page(p, lod);\n  for (int i = 1; i < 16; i++) {\n    float fi = float(i);\n    float a = fi * 2.39996;\n    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);\n  }\n  return acc / 16.0;\n}\n\nvoid main() {\n  vec2 px = vUV * uRes;\n  vec2 d = px - uO;\n  float dist = length(d);\n  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);\n  // The field ends where nothing is moved any more: past it the page itself shows.\n  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);\n\n  // Gather: read further out near the point, so the page there is drawn in towards it. The\n  // softening rings it: the point is where something is about to stand, and the blur comes in around it.\n  float near = exp(-dist / (uLean.y * uSpan));\n  vec2 move = d * uGather * uLean.x * near;\n  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);\n\n  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the\n  // surface ripples and springs flat. It runs out of the point, every way alike.\n  float u = (dist - uFront) / uWidth;\n  float crest = exp(-u * u);\n  float trough = exp(-pow((u + 2.6) / 1.4, 2.0));\n  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;\n  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.\n  blur += uWave.w * uScale * uRing * exp(-pow((u * 0.5 + 0.2) / 0.9, 2.0));\n\n  move *= within;\n  blur *= within;\n\n  // The picture shows only where it differs from the page under it.\n  float shown = smoothstep(0.2, 1.2, length(move) + blur);\n  // What was pressed is left as it is, live: the page leans in around it.\n  if (uKeep.z > 0.0) {\n    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;\n    shown *= smoothstep(-0.5, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);\n  }\n  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as\n  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three\n  // exponentials a pixel, and the compiler then rounds one value in two million another way.)\n  if (shown <= 0.0) {\n    outColor = vec4(0.0);\n    return;\n  }\n\n  vec2 sp = px + move;\n  vec4 col = soft(sp, blur);\n\n  // A hairline of colour either side of the crest, as soft as the page around it.\n  float split = crest * uRing * uSplit * uScale * within;\n  if (split > 0.3) {\n    float lod = max(0.0, log2(blur * uDpr / 5.0));\n    col.r = page(sp + dir * split, lod).r;\n    col.b = page(sp - dir * split, lod).b;\n  }\n\n  outColor = vec4(col.rgb * shown, shown);\n}", c = .19;
function l(e, t, n, r) {
	let i = (r) => r * e * Math.exp(-r / n) + t * Math.exp(-2 * r / n);
	if (e * n / Math.E + t * Math.exp(-96 / n) < c) return 0;
	if (i(r) >= c) return r;
	let a = Math.min(n, r);
	if (i(a) < c) return a;
	let o = r;
	for (let e = 0; e < 24; e++) {
		let e = (a + o) / 2;
		i(e) >= c ? a = e : o = e;
	}
	return o;
}
var u;
function d() {
	if (u !== void 0) return u;
	u = null;
	let e = document.createElement("canvas"), t = e.getContext("webgl2", {
		alpha: !0,
		premultipliedAlpha: !0,
		antialias: !1
	}), n = document.createElement("canvas"), r = n.getContext("2d");
	if (!t || !r) return null;
	let i = (e, n) => {
		let r = t.createShader(e);
		return r ? (t.shaderSource(r, n), t.compileShader(r), r) : null;
	}, a = i(t.VERTEX_SHADER, o), c = i(t.FRAGMENT_SHADER, s), l = t.createProgram();
	if (!a || !c || !l) return null;
	if (t.attachShader(l, a), t.attachShader(l, c), t.linkProgram(l), !t.getProgramParameter(l, t.LINK_STATUS)) {
		for (let e of [a, c]) t.getShaderParameter(e, t.COMPILE_STATUS) || console.warn("[liquid-glass] gather shader failed to compile", t.getShaderInfoLog(e));
		return null;
	}
	t.useProgram(l), t.bindBuffer(t.ARRAY_BUFFER, t.createBuffer()), t.bufferData(t.ARRAY_BUFFER, new Float32Array([
		-1,
		-1,
		3,
		-1,
		-1,
		3
	]), t.STATIC_DRAW);
	let d = t.getAttribLocation(l, "aPos");
	t.enableVertexAttribArray(d), t.vertexAttribPointer(d, 2, t.FLOAT, !1, 0, 0), t.uniform1i(t.getUniformLocation(l, "uPage"), 0);
	let p = {};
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
	]) p[e] = t.getUniformLocation(l, e);
	return e.setAttribute("aria-hidden", "true"), e.setAttribute("data-glass-skip", ""), e.setAttribute("data-glass-gather", ""), e.style.cssText = "position:fixed;z-index:2147482999;pointer-events:none;margin:0", e.addEventListener("webglcontextlost", () => {
		f?.end(), u = null;
	}), u = {
		canvas: e,
		gl: t,
		at: p,
		tex: null,
		tw: 0,
		th: 0,
		picture: n,
		ctx: r
	}, u;
}
var f = null, p = (e) => e * e * (3 - 2 * e);
function m(o, s, c, u) {
	if (!h()) return null;
	let p = n(), m = d();
	if (!p || !m) return null;
	let { canvas: g, gl: _, at: v, picture: y, ctx: b } = m, x = Math.max(120, s.span ?? i.span), S = x * i.reach, C = Math.max(0, Math.floor(o.x - S)), w = Math.max(0, Math.ceil(s.above ?? 0), Math.floor(o.y - S)), T = Math.min(innerWidth, Math.ceil(o.x + S)), E = Math.min(innerHeight, Math.ceil(o.y + S)), D = T - C, O = E - w;
	if (D < 8 || O < 8) return null;
	let k = Math.min(2, devicePixelRatio || 1), A = f?.gather ?? 0;
	f?.end();
	let j = (e) => e.hasAttribute("data-glass-skip") || !!s.skip?.(e), M = !1, N = () => {
		M = !1, b.setTransform(k, 0, 0, k, 0, 0), b.fillStyle = t(document.body), b.fillRect(0, 0, D, O), e(b, document.body, {
			origin: {
				left: C,
				top: w
			},
			region: {
				left: C,
				top: w,
				right: T,
				bottom: E
			},
			skip: j,
			onStale: () => void (M = !0)
		}), _.texSubImage2D(_.TEXTURE_2D, 0, 0, 0, _.RGBA, _.UNSIGNED_BYTE, y), _.generateMipmap(_.TEXTURE_2D);
	}, P = () => document.getAnimations().some((e) => {
		if (e.playState !== "running") return !1;
		let t = e.effect?.target;
		if (!t) return !1;
		for (let e = t; e; e = e.parentElement) if (j(e)) return !1;
		let n = t.getBoundingClientRect();
		return n.width > 0 && n.height > 0 && n.right > C && n.left < T && n.bottom > w && n.top < E;
	});
	y.width = Math.round(D * k), y.height = Math.round(O * k), g.width = y.width, g.height = y.height, g.style.left = `${C}px`, g.style.top = `${w}px`, g.style.width = `${D}px`, g.style.height = `${O}px`, _.viewport(0, 0, g.width, g.height), _.activeTexture(_.TEXTURE0), !m.tex || m.tw !== y.width || m.th !== y.height ? (m.tex && _.deleteTexture(m.tex), m.tex = _.createTexture(), _.bindTexture(_.TEXTURE_2D, m.tex), _.texParameteri(_.TEXTURE_2D, _.TEXTURE_WRAP_S, _.CLAMP_TO_EDGE), _.texParameteri(_.TEXTURE_2D, _.TEXTURE_WRAP_T, _.CLAMP_TO_EDGE), _.texParameteri(_.TEXTURE_2D, _.TEXTURE_MAG_FILTER, _.LINEAR), _.texParameteri(_.TEXTURE_2D, _.TEXTURE_MIN_FILTER, _.LINEAR_MIPMAP_LINEAR), _.texStorage2D(_.TEXTURE_2D, Math.floor(Math.log2(Math.max(y.width, y.height))) + 1, _.RGBA8, y.width, y.height), m.tw = y.width, m.th = y.height) : _.bindTexture(_.TEXTURE_2D, m.tex), N();
	let F = performance.now(), I = r(x / 600, .25, 1), L = .5 * S / Math.sqrt(i.tight);
	_.uniform2f(v.uRes, D, O), _.uniform1f(v.uDpr, k), _.uniform2f(v.uO, o.x - C, o.y - w), _.uniform1f(v.uSpan, x), _.uniform1f(v.uReach, S), _.uniform1f(v.uScale, I), _.uniform1f(v.uWidth, L);
	let R = i.pull, z = i.falloff * x, B = (s.haze ?? i.haze) * I;
	_.uniform2f(v.uLean, R, i.falloff), _.uniform4f(v.uWave, s.haze ?? i.haze, i.crest, i.trough, i.wake), _.uniform1f(v.uSplit, i.split);
	let V = s.keep && parseFloat(getComputedStyle(s.keep).borderTopLeftRadius) || 0, H = "", U = () => {
		let e = s.keep?.getBoundingClientRect(), t = e ? `${e.left},${e.top},${e.width},${e.height}` : "";
		e && t !== H && (H = t, _.uniform4f(v.uKeep, e.left + e.width / 2 - C, e.top + e.height / 2 - w, e.width / 2, e.height / 2), _.uniform1f(v.uKeepR, Math.min(e.width / 2, e.height / 2, V)));
	};
	_.uniform4f(v.uKeep, 0, 0, 0, 0), _.uniform1f(v.uKeepR, 0), U();
	let W = performance.now(), G = !1, K = () => {}, q = () => {
		G || (G = !0, K(), removeEventListener("scroll", J, { capture: !0 }), removeEventListener("resize", q), g.remove(), f === Y && (f = null));
	}, J = () => {
		u?.() || q();
	}, Y = {
		end: q,
		gather: A
	};
	f = Y;
	let X = !0;
	return addEventListener("scroll", J, {
		capture: !0,
		passive: !0
	}), addEventListener("resize", q), _.clearColor(0, 0, 0, 0), _.clear(_.COLOR_BUFFER_BIT), document.body.appendChild(g), K = p.drive(() => {
		if (G) return !1;
		let e = performance.now();
		u?.() || (M ? N() : e - F >= a && (F = e, P() && N())), s.keep?.isConnected && !u?.() && U();
		let t = c(e - W, A, S);
		if (!t) return q(), !1;
		Y.gather = t.gather;
		let n = t.ring > 0 ? S : l(Math.abs(t.gather) * R, Math.abs(t.haze) * B, z, S);
		if (n <= 0) return X || (X = !0, _.clearColor(0, 0, 0, 0), _.clear(_.COLOR_BUFFER_BIT)), !0;
		X = !1, _.uniform1f(v.uGather, t.gather), _.uniform1f(v.uHaze, t.haze), _.uniform1f(v.uFront, t.front), _.uniform1f(v.uRing, t.ring), _.clearColor(0, 0, 0, 0), _.clear(_.COLOR_BUFFER_BIT);
		let r = Math.max(0, Math.floor((o.x - C - n - 1) * k)), i = Math.min(g.width, Math.ceil((o.x - C + n + 1) * k)), d = Math.max(0, Math.floor((o.y - w - n - 1) * k)), f = Math.min(g.height, Math.ceil((o.y - w + n + 1) * k)), p = i - r < g.width || f - d < g.height;
		return p && (_.enable(_.SCISSOR_TEST), _.scissor(r, g.height - f, Math.max(0, i - r), Math.max(0, f - d))), _.drawArrays(_.TRIANGLES, 0, 3), p && _.disable(_.SCISSOR_TEST), !0;
	}), {
		end: q,
		canvas: g
	};
}
function h() {
	return typeof window > "u" || document.hidden || matchMedia("(prefers-reduced-motion: reduce)").matches ? !1 : !!n() && !!d();
}
function g(e, t = {}) {
	let n = 1, a = m(e, t, (e, t, a) => {
		if (e < i.in) {
			let r = e / i.in;
			return n = t + (1 - t) * p(r) * r, {
				gather: n,
				haze: n,
				front: 0,
				ring: 0
			};
		}
		let o = e - i.in, s = r(o / i.run);
		if (s >= 1) return null;
		let c = n * Math.max(0, 1 - o / i.release) ** 2;
		return {
			gather: c,
			haze: c,
			front: (i.peek + (1 - i.peek) * (1 - (1 - s) ** 2.4)) * a,
			ring: (1 - s) ** 1.2 * p(r(o / i.ramp)) * p(r(o / i.ringIn))
		};
	});
	return a && a.end;
}
var _ = 2;
function v(e, t = {}) {
	let n = 0, i = 0, a = 0, o = 0, s = !1, c = m(e, t, (e, t, r) => ({
		gather: n,
		haze: i,
		front: a * r,
		ring: o
	}), () => s);
	return c && {
		lean: (e, t = e) => {
			n = r(e, 0, _), i = r(t);
		},
		ripple: (e, t) => {
			a = r(e), o = r(t, 0, _);
		},
		still: () => void (s = !0),
		end: c.end,
		canvas: c.canvas
	};
}
export { v as i, h as n, g as r, i as t };
