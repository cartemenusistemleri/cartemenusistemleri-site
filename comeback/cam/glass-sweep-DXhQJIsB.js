import { n as e } from "./dom-snapshot-l-MGEeLN.js";
import { C as t, _ as n, h as r } from "./engine-BdFdZUdL.js";
import { i, t as a } from "./glass-gather-CIV7AdSN.js";
// src/components/liquid-glass/glass-wave-model.ts
var o = {
	colorful: {
		colors: [
			[
				255,
				201,
				21
			],
			[
				126,
				196,
				255
			],
			[
				180,
				40,
				230
			],
			[
				235,
				100,
				160
			],
			[
				255,
				176,
				122
			],
			[
				154,
				160,
				255
			],
			[
				127,
				217,
				238
			]
		],
		ahead: [
			255,
			122,
			182
		],
		behind: [
			90,
			190,
			255
		]
	},
	green: {
		colors: [
			[
				53,
				186,
				0
			],
			[
				140,
				235,
				90
			],
			[
				0,
				196,
				110
			],
			[
				190,
				250,
				130
			],
			[
				40,
				160,
				60
			],
			[
				110,
				225,
				160
			],
			[
				90,
				210,
				40
			]
		],
		ahead: [
			196,
			255,
			120
		],
		behind: [
			0,
			150,
			70
		]
	},
	ocean: {
		colors: [
			[
				40,
				120,
				255
			],
			[
				90,
				200,
				255
			],
			[
				20,
				80,
				200
			],
			[
				120,
				230,
				240
			],
			[
				60,
				150,
				255
			],
			[
				150,
				180,
				255
			],
			[
				0,
				180,
				220
			]
		],
		ahead: [
			150,
			230,
			255
		],
		behind: [
			30,
			70,
			220
		]
	},
	sunset: {
		colors: [
			[
				255,
				140,
				60
			],
			[
				255,
				90,
				120
			],
			[
				255,
				200,
				80
			],
			[
				240,
				70,
				90
			],
			[
				255,
				170,
				120
			],
			[
				220,
				90,
				200
			],
			[
				255,
				120,
				80
			]
		],
		ahead: [
			255,
			220,
			120
		],
		behind: [
			200,
			60,
			160
		]
	},
	mono: {
		colors: [
			[
				240,
				240,
				245
			],
			[
				200,
				205,
				215
			],
			[
				255,
				255,
				255
			],
			[
				170,
				175,
				190
			],
			[
				225,
				228,
				235
			],
			[
				190,
				195,
				205
			],
			[
				245,
				245,
				250
			]
		],
		ahead: [
			255,
			255,
			255
		],
		behind: [
			160,
			165,
			180
		]
	}
};
function s(e) {
	let t = {
		type: e,
		anticipation: .5,
		travel: 2.28,
		launchGap: 0,
		linger: -.35,
		rimFade: 3.03,
		returnSpeed: 1.45,
		pull: 24,
		inhale: 56,
		gatherGlow: .33,
		gatherDots: 1,
		amplitude: 34,
		lensWidth: 150,
		aberration: .78,
		swell: 22,
		blur: 18,
		blurAhead: 90,
		blurBehind: 240,
		lead: 130,
		tail: 300,
		strength: .92,
		rimWidth: 14,
		rimUnevenness: 1,
		rimStrength: .82,
		rimSoftness: 343,
		cornerRadius: 62,
		rimPulse: .6,
		hairlineWidth: 1.5,
		hairlineOpacity: .9,
		hairlineWhite: .95,
		hairlineLinger: .47,
		hairlineFade: 3,
		orientation: .5,
		particleCount: 64,
		particleSize: 1.8,
		particleReach: 150,
		particleFlight: 30,
		particleGap: 24,
		particleLife: 2.19,
		particleSpread: 1,
		palette: o.colorful
	};
	return e === "center" ? {
		...t,
		anticipation: .25,
		travel: 3.43,
		rimFade: 2.51,
		hairlineLinger: .96,
		strength: .6,
		rimStrength: .6,
		aberration: 0,
		gatherGlow: 0,
		gatherDots: 0,
		particleCount: 89,
		particleLife: 3.93,
		particleSpread: .64,
		palette: o.green,
		cornerRadius: 48,
		pull: 14.4,
		inhale: 33.6,
		amplitude: 20.4,
		lensWidth: 90,
		swell: 13.2,
		blur: 10.8,
		blurAhead: 54,
		blurBehind: 144,
		lead: 78,
		tail: 180,
		rimSoftness: 205.8,
		particleReach: 90,
		particleFlight: 18,
		particleGap: 11
	} : t;
}
function c(e) {
	return e.anticipation + Math.max(e.travel * .6, e.linger + e.rimFade, e.linger + e.hairlineLinger + e.hairlineFade, e.particleLife);
}
function l(e, t, n, r) {
	let i = (e, t, n) => {
		let r = 1 - e;
		return 3 * r * r * e * t + 3 * r * e * e * n + e * e * e;
	};
	return (a) => {
		if (a <= 0) return 0;
		if (a >= 1) return 1;
		let o = 0, s = 1;
		for (let t = 0; t < 24; t++) {
			let t = (o + s) / 2;
			i(t, e, n) < a ? o = t : s = t;
		}
		return i((o + s) / 2, t, r);
	};
}
var u = l(.22, 1, .36, 1), d = [
	.22,
	1,
	.36,
	1
], f = u;
function p(e) {
	let t = e.easeX1 ?? .22, n = e.easeY1 ?? 1, r = e.easeX2 ?? .36, i = e.easeY2 ?? 1;
	return t === .22 && n === 1 && r === .36 && i === 1 ? u : ((t !== d[0] || n !== d[1] || r !== d[2] || i !== d[3]) && (d = [
		t,
		n,
		r,
		i
	], f = l(Math.min(Math.max(t, 0), 1), n, Math.min(Math.max(r, 0), 1), i)), f);
}
var m = l(.42, 0, .58, 1), h = (e, t, n) => {
	let r = Math.min(Math.max((n - e) / (t - e), 0), 1);
	return r * r * (3 - 2 * r);
};
function g() {
	return {
		ox: 0,
		oy: 0,
		tilt: 0,
		spine: 0,
		radius: 0,
		moved: 0,
		squash: 1,
		time: 0,
		energy: 0,
		swell: 0,
		width: 0,
		height: 0,
		gravity: 0,
		glow: 0,
		clearRadius: 0,
		hairClearRadius: 0,
		rim: 0,
		sparkle: 0,
		flying: 0,
		launched: !1,
		hasCleared: !1,
		ring: !1,
		sideways: !1,
		hold: 0
	};
}
var _ = 1.4, v = .22, y = .5, ee = 100, b = .45, x = .2, S = .55;
function C(e, t, n, r, i, a, o) {
	let s = c(i), l = Math.min(Math.max(e, 0), 1) * s, u = l - i.anticipation, d = h(0, Math.max(i.anticipation, .001), l), f = Math.min(Math.max(u / i.travel, 0), 1), C = p(i)(f), w = i.type === "center", T = i.type === "horizontal", E = w ? 1 : _, D = t.x + t.w / 2, O = t.y + t.h / 2, k = Math.min(t.w, t.h) / 2, te = T ? t.h : t.w, ne = w ? 0 : Math.max(0, te / 2 - k), A = T ? Math.PI / 2 : 0, j = Math.cos(A), M = Math.sin(A), N = 0;
	if (!w && a) {
		let e = T ? a.y - O : a.x - D;
		N = Math.min(Math.max(e / Math.max(te / 2, 1), -1), 1);
	}
	let re = N * te / 2 * i.orientation, ie = N * i.orientation * b, ae = A + ie, P = h(0, .45, C), F = Math.cos(ae), I = Math.sin(ae), L = 0;
	for (let e = 0; e < 4; e++) {
		let t = (e & 1 ? n : 0) - D - re * j, i = (e & 2 ? r : 0) - O - re * M;
		L = Math.max(L, Math.hypot((F * t + I * i) * E, -I * t + F * i));
	}
	let R = L + (i.swell + 60) * E, z = 1 - h(x, S, f), oe = k + Math.max(i.launchGap, 0), se = u < 0 ? oe + i.inhale * (1 - d) : oe + (R + ee - oe) * C, B = Math.min(y * Math.max(i.gatherGlow, 0), 1), ce = k - i.rimSoftness, le = L + (i.rimSoftness + i.swell) * E, V = o ?? g(), H = h(0, .1, C);
	return V.ox = D + re * H * j, V.oy = O + re * H * M, V.tilt = A + ie * H, V.spine = ne * (1 - P), V.radius = se, V.moved = C, V.squash = 1 + (E - 1) * h(0, .5, C), V.time = l, V.energy = h(0, .05, f) * z, V.swell = i.swell * h(0, .3, C), V.width = n, V.height = r, V.gravity = i.pull * d * (1 - h(0, v, u)), V.glow = u < 0 ? B * d : (B + (1 - B) * h(0, .07, f)) * z, V.clearRadius = ce + (le - ce) * m((u - i.linger) / Math.max(i.rimFade, .01)), V.hairClearRadius = ce + (le - ce) * m((u - i.linger - i.hairlineLinger) / Math.max(i.hairlineFade, .01)), V.rim = i.rimStrength * h(0, .1, f) * (1 - h(.9, 1, l / s)), V.sparkle = h(0, Math.max(i.anticipation, .001) * .35, l), V.flying = Math.max(u, 0), V.launched = u > 0, V.hasCleared = se > R, V.ring = w, V.sideways = T, V.hold = w ? k : 0, V;
}
var w = /* @__PURE__ */ new Float32Array(21), T = (e, t, n) => {
	let r = Math.sin(e * t + n) * 43758.5453;
	return r - Math.floor(r);
};
function E(e, t, n, r, i) {
	let a = 4 * (Math.max(t / 2 - r, 0) + Math.max(n / 2 - r, 0) + .5 * Math.PI * r), o = w;
	for (let t = 0; t < 7; t++) {
		let n = T(t, 12.9898, 1.3), r = T(t, 78.233, 4.1), s = T(t, 39.425, 2.7), c = a * (t + .35 * n) / 7 + e * (-22 + 44 * r) * (1 + 2 * i), l = a / 7 * (.2 + .25 * s), u = (.25 + .3 * i) * Math.sin(e * (1.1 + 1.2 * n) * (1 + i) + t * 2.4);
		o[t * 3] = c, o[t * 3 + 1] = l, o[t * 3 + 2] = (.2 + 2.6 * r) * (1 + u);
	}
	return o;
}
var D = .22, O = .3, k = (e, t, n) => {
	let r = Math.sin(e * 12.9898 + t * 78.233 + n * 37.719) * 43758.5453;
	return r - Math.floor(r);
};
function te(e) {
	let t = [];
	for (let n = 0; n < Math.round(e.particleCount); n++) {
		let r = n + 1, i = (e) => r * e % 1, a = i(.5497004779);
		t.push({
			index: r,
			column: (i(.7548776662) * 2 - 1) * .92,
			heading: i(.7548776662) * 2 * Math.PI,
			pace: .35 + .72 * Math.sqrt(i(.8191725134)),
			drift: 15 + 50 * i(.6710436067),
			sway: 3 + 11 * i(.4142135624),
			swayRate: 2.5 + 3.5 * i(.7320508076),
			twinkleRate: 8 + 12 * i(.2360679775),
			phase: i(.6180339887) * 2 * Math.PI,
			life: e.particleLife * (.4 + .6 * i(.6457513111)),
			size: e.particleSize * (.55 + .45 * a * a),
			brightness: .3 + .7 * i(.6055512755),
			hop: .16 + .14 * i(.1231056256),
			hopOffset: i(.472135955)
		});
	}
	return t;
}
function ne(e, t, n, r, i = {
	x: 0,
	y: 0,
	a: 0
}) {
	let a = .5 + .5 * Math.sin(t.time * e.twinkleRate + e.phase), o = e.brightness * (.7 + .3 * a), s = Math.min(Math.max(r.particleSpread, 0), 1), c = n.x + n.w / 2, l = n.y + n.h / 2;
	if (!t.launched) {
		let a = t.time / e.hop + e.hopOffset, s = Math.floor(a), u = a - s, d = h(0, .25, u) * (1 - h(.55, 1, u)), f = 1 - h(r.anticipation * .75, r.anticipation, t.time), p = t.sparkle * d * f * o * r.gatherDots;
		if (t.ring) {
			let t = k(e.index, s, 1) * 2 * Math.PI, a = Math.min(n.w, n.h) / 2 + r.particleGap + r.particleFlight, o = a + Math.max(r.particleReach - a, 0) * k(e.index, s, 2) - r.particleFlight * u * u;
			return i.x = c + Math.cos(t) * o, i.y = l + Math.sin(t) * o, i.a = p, i;
		}
		let m = (t.sideways ? n.h : n.w) / 2, g = (t.sideways ? n.w : n.h) / 2, _ = (k(e.index, s, 1) * 2 - 1) * (m + 24), v = r.particleGap + r.particleFlight, y = v + Math.max(r.particleReach - v, 0) * k(e.index, s, 2), ee = Math.min(n.w, n.h) / 2, b = g + y, x = Math.min(Math.max(_, -m + ee), m - ee), S = t.sideways ? c + b : c + _, C = t.sideways ? l + _ : l - b, w = (t.sideways ? c + g : c + x) - S, T = (t.sideways ? l + x : l - g) - C, E = Math.max(Math.hypot(w, T), 1), D = r.particleFlight * u * u;
		return i.x = S + w / E * D, i.y = C + T / E * D, i.a = p, i;
	}
	let u = (1 - h(e.life * .55, e.life, t.flying)) * o, d = e.sway * Math.sin(e.swayRate * t.flying + e.phase) * Math.min(t.flying / .25, 1);
	if (t.ring) {
		let r = Math.min(n.w, n.h) / 2, a = r + ((t.radius - r) * e.pace + e.drift * t.flying) * s, o = Math.cos(e.heading), c = Math.sin(e.heading);
		return i.x = t.ox + o * a - c * d, i.y = t.oy + c * a + o * d, i.a = u, i;
	}
	let f = Math.min(n.w, n.h) / 2, p = 1 + D * t.moved * e.pace * s, m = e.column * (t.sideways ? n.h : n.w) / 2 * p + d, g = (f + (t.radius - f) * e.pace * s) * (1 - O * e.column * e.column) + e.drift * t.flying * s, _ = Math.cos(t.tilt), v = Math.sin(t.tilt);
	return i.x = t.ox + _ * m + v * g, i.y = t.oy + v * m - _ * g, i.a = u, i;
}
function A(e) {
	let t = (e) => {
		let t = e / 255;
		return t <= .04045 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}, [n, r, i] = [
		t(e[0]),
		t(e[1]),
		t(e[2])
	], a = Math.cbrt(.4122214708 * n + .5363325363 * r + .0514459929 * i), o = Math.cbrt(.2119034982 * n + .6806995451 * r + .1073969566 * i), s = Math.cbrt(.0883024619 * n + .2817188376 * r + .6299787005 * i);
	return [
		.2104542553 * a + .793617785 * o - .0040720468 * s,
		1.9779984951 * a - 2.428592205 * o + .4505937099 * s,
		.0259040371 * a + .7827717662 * o - .808675766 * s
	];
}
// src/components/liquid-glass/glass-wave-renderer.ts
var j = "#version 300 es\nin vec2 aPos;\nout vec2 vUv;\nvoid main() {\n  vUv = aPos * 0.5 + 0.5;\n  gl_Position = vec4(aPos, 0.0, 1.0);\n}", M = "#version 300 es\nprecision highp float;\nin vec2 vUv;\nuniform sampler2D uTex;\nuniform vec2 uStep;\nuniform float uSigma;\nout vec4 outColor;\nvoid main() {\n  float r = ceil(uSigma * 3.0);\n  vec4 acc = vec4(0.0);\n  float wsum = 0.0;\n  for (float i = -48.0; i <= 48.0; i += 1.0) {\n    if (abs(i) > r) continue;\n    float w = exp(-0.5 * i * i / (uSigma * uSigma));\n    acc += texture(uTex, vUv + uStep * i) * w;\n    wsum += w;\n  }\n  outColor = acc / wsum;\n}", N = "#version 300 es\nprecision highp float;\nin vec2 vUv;\nuniform sampler2D uTex;\nuniform float uLod;\nout vec4 outColor;\nvoid main() { outColor = textureLod(uTex, vUv, uLod); }", re = `#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform vec3 uLumps[7];
out vec4 outColor;

const float coverZone = ${60 .toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < 7; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // ─── The two screens, through the swell (waveLens) ───
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // ─── The colour (waveBand) ───
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow((d - 30.0) / 50.0, 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow((d + 84.0) / 72.0, 2.0)));
  lab.yz *= 1.22;
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * exp(-pow((d + 8.0) / 26.0, 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    vec3 hair = mix(oklabToSRGB(rimLab), vec3(1.0), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition —
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`, ie = "#version 300 es\nin vec3 aDot;\nuniform vec2 uSize;\nuniform float uPoint;\nout float vA;\nvoid main() {\n  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);\n  gl_Position = vec4(clip, 0.0, 1.0);\n  gl_PointSize = uPoint;\n  vA = aDot.z;\n}", ae = "#version 300 es\nprecision highp float;\nin float vA;\nuniform float uScale;\nuniform float uPoint;\nout vec4 outColor;\nvoid main() {\n  float a = fract(vA);\n  float size = floor(vA) / 10.0;\n  float r = length(gl_PointCoord - 0.5) * uPoint;\n  float edge = size * uScale * 0.5;\n  float cov = clamp(edge - r + 0.5, 0.0, 1.0);\n  outColor = vec4(vec3(1.0) * a * cov, a * cov);\n}";
function P(e, t, n) {
	let r = e.createShader(t);
	if (e.shaderSource(r, n), e.compileShader(r), !e.getShaderParameter(r, e.COMPILE_STATUS)) throw Error(`${t === e.VERTEX_SHADER ? "vertex" : "fragment"} shader: ${e.isContextLost() ? "context lost" : e.getShaderInfoLog(r)}`);
	return r;
}
function F(e, t, n) {
	let r = e.createProgram();
	if (e.attachShader(r, P(e, e.VERTEX_SHADER, t)), e.attachShader(r, P(e, e.FRAGMENT_SHADER, n)), e.bindAttribLocation(r, 0, "aPos"), e.bindAttribLocation(r, 0, "aDot"), e.linkProgram(r), !e.getProgramParameter(r, e.LINK_STATUS)) throw Error(e.getProgramInfoLog(r) || "link");
	let i = /* @__PURE__ */ new Map();
	return {
		p: r,
		loc: (t) => (i.has(t) || i.set(t, e.getUniformLocation(r, t)), i.get(t))
	};
}
var I = [
	"uC0",
	"uC1",
	"uC2",
	"uR0",
	"uR1",
	"uR2"
], L = 7;
function R(e) {
	let t = e;
	return {
		w: t.naturalWidth || t.videoWidth || t.displayWidth || t.width || 1,
		h: t.naturalHeight || t.videoHeight || t.displayHeight || t.height || 1
	};
}
var z = class {
	canvas;
	gl;
	quad;
	dots;
	main;
	blur;
	copy;
	dot;
	screens = {
		content: null,
		revealed: null
	};
	blank = null;
	sizePt = {
		w: 1,
		h: 1
	};
	farBlur = -1;
	field = /* @__PURE__ */ new Float32Array(19);
	dotsSize = 0;
	pal = /* @__PURE__ */ new Float32Array(27);
	palKey = null;
	ahead = /* @__PURE__ */ new Float32Array(3);
	behind = /* @__PURE__ */ new Float32Array(3);
	alpha;
	ok;
	constructor(e, t = {}) {
		this.canvas = e, this.alpha = !!t.alpha;
		let n = e.getContext("webgl2", {
			antialias: !1,
			premultipliedAlpha: !0,
			alpha: this.alpha,
			depth: !1,
			stencil: !1,
			preserveDrawingBuffer: !1
		});
		this.ok = !!n, this.gl = n, n ? (this.main = F(n, j, re), this.blur = F(n, j, M), this.copy = F(n, j, N), this.dot = F(n, ie, ae), this.quad = n.createBuffer(), n.bindBuffer(n.ARRAY_BUFFER, this.quad), n.bufferData(n.ARRAY_BUFFER, new Float32Array([
			-1,
			-1,
			1,
			-1,
			-1,
			1,
			1,
			1
		]), n.STATIC_DRAW), this.dots = n.createBuffer()) : (this.quad = this.dots = null, this.main = this.blur = this.copy = this.dot = null);
	}
	get lost() {
		return !this.ok || this.gl.isContextLost();
	}
	get maxTextureSize() {
		return this.ok ? this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE) : 0;
	}
	has(e) {
		return !!this.screens[e];
	}
	texture(e, t, n, r = !1) {
		let i = this.gl, a = i.createTexture();
		return i.bindTexture(i.TEXTURE_2D, a), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), n ? i.texImage2D(i.TEXTURE_2D, 0, i.RGBA, i.RGBA, i.UNSIGNED_BYTE, n) : i.texImage2D(i.TEXTURE_2D, 0, i.RGBA, e, t, 0, i.RGBA, i.UNSIGNED_BYTE, null), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, r ? i.LINEAR_MIPMAP_LINEAR : i.LINEAR), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MAG_FILTER, i.LINEAR), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_S, i.CLAMP_TO_EDGE), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_T, i.CLAMP_TO_EDGE), r && i.generateMipmap(i.TEXTURE_2D), a;
	}
	target(e, t) {
		let n = this.gl, r = this.texture(e, t), i = n.createFramebuffer();
		return n.bindFramebuffer(n.FRAMEBUFFER, i), n.framebufferTexture2D(n.FRAMEBUFFER, n.COLOR_ATTACHMENT0, n.TEXTURE_2D, r, 0), {
			tex: r,
			fb: i,
			w: e,
			h: t
		};
	}
	drop(e) {
		e && (this.gl.deleteTexture(e.tex), this.gl.deleteFramebuffer(e.fb));
	}
	quadDraw(e) {
		let t = this.gl;
		t.useProgram(e.p), t.bindBuffer(t.ARRAY_BUFFER, this.quad), t.enableVertexAttribArray(0), t.vertexAttribPointer(0, 2, t.FLOAT, !1, 0, 0), t.drawArrays(t.TRIANGLE_STRIP, 0, 4);
	}
	blurred(e, t, n, r, i) {
		let a = this.gl, o = r * (t / this.sizePt.w), s = Math.max(1, Math.round(o / 5)), c = Math.max(1, Math.round(t / s)), l = Math.max(1, Math.round(n / s)), u = i;
		u && u.w === c && u.h === l || (this.drop(u), u = this.target(c, l));
		let d = this.scratch(c, l);
		a.viewport(0, 0, c, l), a.bindFramebuffer(a.FRAMEBUFFER, u.fb), a.activeTexture(a.TEXTURE0), a.bindTexture(a.TEXTURE_2D, e), a.useProgram(this.copy.p), a.uniform1i(this.copy.loc("uTex"), 0), a.uniform1f(this.copy.loc("uLod"), Math.log2(s)), this.quadDraw(this.copy);
		let f = o / s;
		return a.useProgram(this.blur.p), a.uniform1i(this.blur.loc("uTex"), 0), a.uniform1f(this.blur.loc("uSigma"), Math.max(f, .01)), a.bindFramebuffer(a.FRAMEBUFFER, d.fb), a.bindTexture(a.TEXTURE_2D, u.tex), a.uniform2f(this.blur.loc("uStep"), 1 / c, 0), this.quadDraw(this.blur), a.bindFramebuffer(a.FRAMEBUFFER, u.fb), a.bindTexture(a.TEXTURE_2D, d.tex), a.uniform2f(this.blur.loc("uStep"), 0, 1 / l), this.quadDraw(this.blur), a.bindFramebuffer(a.FRAMEBUFFER, null), u;
	}
	scratches = /* @__PURE__ */ new Map();
	scratch(e, t) {
		let n = `${e}x${t}`, r = this.scratches.get(n);
		return r || (r = this.target(e, t), this.scratches.set(n, r)), r;
	}
	setScreen(e, t, n, r, i = "content") {
		if (!this.ok) return;
		let a = this.gl, { w: o, h: s } = R(e);
		this.sizePt.w = t, this.sizePt.h = n;
		let c = this.screens[i];
		c && (c.w !== o || c.h !== s) && (this.dropScreen(c), c = null), c ? (a.bindTexture(a.TEXTURE_2D, c.sharp), a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), a.texImage2D(a.TEXTURE_2D, 0, a.RGBA, a.RGBA, a.UNSIGNED_BYTE, e), a.generateMipmap(a.TEXTURE_2D)) : c = {
			sharp: this.texture(o, s, e, !0),
			near: null,
			far: null,
			w: o,
			h: s
		}, c.near = this.blurred(c.sharp, c.w, c.h, L, c.near), c.far = this.blurred(c.sharp, c.w, c.h, Math.max(r, L), c.far), this.screens[i] = c, this.farBlur = r;
	}
	setSize(e, t) {
		this.sizePt.w = Math.max(e, 1), this.sizePt.h = Math.max(t, 1);
	}
	clearScreen(e) {
		this.ok && (this.dropScreen(this.screens[e]), this.screens[e] = null);
	}
	dropScreen(e) {
		e && (this.gl.deleteTexture(e.sharp), this.drop(e.near), this.drop(e.far));
	}
	patchScreen(e, t, n, r) {
		if (!this.ok) return;
		let i = this.screens[e];
		if (!i) return;
		let { w: a, h: o } = R(t);
		if (n < 0 || r < 0 || n + a > i.w || r + o > i.h) return;
		let s = this.gl;
		s.bindTexture(s.TEXTURE_2D, i.sharp), s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), s.texSubImage2D(s.TEXTURE_2D, 0, n, r, s.RGBA, s.UNSIGNED_BYTE, t), s.generateMipmap(s.TEXTURE_2D);
	}
	reblur(e) {
		if (!this.ok) return;
		let t = this.screens[e];
		t && (t.near = this.blurred(t.sharp, t.w, t.h, L, t.near), t.far = this.blurred(t.sharp, t.w, t.h, Math.max(this.farBlur, L), t.far));
	}
	setBlur(e) {
		if (this.ok && e !== this.farBlur) {
			this.farBlur = e;
			for (let t of [this.screens.content, this.screens.revealed]) t && (t.far = this.blurred(t.sharp, t.w, t.h, Math.max(e, L), t.far));
		}
	}
	clear() {
		if (!this.ok) return;
		let e = this.gl;
		e.bindFramebuffer(e.FRAMEBUFFER, null), e.viewport(0, 0, this.canvas.width, this.canvas.height), e.clearColor(0, 0, 0, 0), e.clear(e.COLOR_BUFFER_BIT);
	}
	blankTexture() {
		if (!this.blank) {
			let e = this.gl;
			this.blank = e.createTexture(), e.bindTexture(e.TEXTURE_2D, this.blank), e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, 1, 1, 0, e.RGBA, e.UNSIGNED_BYTE, /* @__PURE__ */ new Uint8Array(4)), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.NEAREST), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.NEAREST);
		}
		return this.blank;
	}
	render(e, t, n, r, i = {}) {
		if (!this.ok) return;
		let a = this.screens.content;
		if (!a && !this.alpha) return;
		if (!e && this.alpha) {
			this.clear();
			return;
		}
		let o = i.same ? a : this.screens.revealed ?? a, s = this.gl, c = this.canvas.width, l = this.canvas.height;
		s.bindFramebuffer(s.FRAMEBUFFER, null), s.viewport(0, 0, c, l), s.disable(s.BLEND);
		let u = this.main;
		s.useProgram(u.p);
		let d = a ? null : this.blankTexture();
		for (let e = 0; e < 6; e++) {
			let t = e < 3 ? a : o, n = t ? e % 3 == 0 ? t.sharp : e % 3 == 1 ? t.near.tex : t.far.tex : d;
			s.activeTexture(s.TEXTURE0 + e), s.bindTexture(s.TEXTURE_2D, n), s.uniform1i(u.loc(I[e]), e);
		}
		s.uniform2f(u.loc("uSize"), this.sizePt.w, this.sizePt.h), s.uniform2f(u.loc("uPx"), c, l);
		let f = !!e;
		if (s.uniform1i(u.loc("uLive"), +!!f), !e) {
			s.uniform1i(u.loc("uRevealed"), 0), this.quadDraw(u);
			return;
		}
		let p = a ? Math.min(Math.max(i.gain ?? 1, 0), 1) : 0, m = e.energy * p, h = e.gravity * p, g = this.field;
		g[0] = e.ox, g[1] = e.oy, g[2] = e.spine, g[3] = e.radius, g[4] = e.squash, g[5] = e.time, g[6] = m, g[7] = e.swell, g[8] = e.width, g[9] = e.height, g[10] = h, g[11] = e.glow, g[12] = e.clearRadius, g[13] = e.rim, g[14] = e.tilt, g[15] = +!!e.ring, g[16] = e.hold, g[17] = +!!e.launched, g[18] = e.hairClearRadius, s.uniform1fv(u.loc("uF"), g);
		let _ = m > 0;
		s.uniform1i(u.loc("uContent"), +!e.hasCleared), s.uniform1i(u.loc("uRevealed"), +!!e.launched), s.uniform1i(u.loc("uLens"), _ || h > 0 ? 1 : 0), s.uniform1i(u.loc("uSame"), i.same || o === a ? 1 : 0), s.uniform1i(u.loc("uRound"), +!!i.round), s.uniform1f(u.loc("uFloor"), Math.min(Math.max(i.floor ?? +!this.alpha, 0), 1)), s.uniform1f(u.loc("uRelease"), Math.max(i.release ?? 0, 0)), s.uniform1f(u.loc("uAmplitude"), t.amplitude), s.uniform1f(u.loc("uLensWidth"), t.lensWidth), s.uniform1f(u.loc("uAberration"), t.aberration), s.uniform1f(u.loc("uBlur"), _ ? Math.max(t.blur, L) : 0), s.uniform1f(u.loc("uBlurAhead"), t.blurAhead), s.uniform1f(u.loc("uBlurBehind"), t.blurBehind), s.uniform1f(u.loc("uNear"), L);
		let v = Math.min(t.palette.colors.length, 9);
		if (this.palKey !== t.palette) {
			this.palKey = t.palette;
			for (let e = 0; e < v; e++) this.pal.set(A(t.palette.colors[e]), e * 3);
			this.ahead.set(A(t.palette.ahead)), this.behind.set(A(t.palette.behind));
		}
		if (s.uniform3fv(u.loc("uPal"), this.pal), s.uniform1i(u.loc("uPalCount"), Math.max(v, 1)), s.uniform3fv(u.loc("uAhead"), this.ahead), s.uniform3fv(u.loc("uBehind"), this.behind), s.uniform1f(u.loc("uLead"), t.lead), s.uniform1f(u.loc("uTail"), t.tail), s.uniform1f(u.loc("uStrength"), t.strength), s.uniform1f(u.loc("uRimWidth"), t.rimWidth), s.uniform1f(u.loc("uRimSoftness"), t.rimSoftness), s.uniform1f(u.loc("uCorner"), t.cornerRadius), s.uniform1f(u.loc("uUneven"), t.rimUnevenness), s.uniform1f(u.loc("uPulse"), t.rimPulse), s.uniform1f(u.loc("uHairW"), t.hairlineWidth), s.uniform1f(u.loc("uHairO"), t.hairlineOpacity), s.uniform1f(u.loc("uHairWhite"), t.hairlineWhite), s.uniform3fv(u.loc("uLumps"), n), this.quadDraw(u), r && r.count > 0) {
			let e = this.dot;
			s.enable(s.BLEND), s.blendFunc(s.ONE, s.ONE_MINUS_SRC_ALPHA), s.useProgram(e.p), s.uniform2f(e.loc("uSize"), this.sizePt.w, this.sizePt.h);
			let n = c / this.sizePt.w;
			s.uniform1f(e.loc("uScale"), n), s.uniform1f(e.loc("uPoint"), Math.ceil((t.particleSize + 1) * n) + 2), s.bindBuffer(s.ARRAY_BUFFER, this.dots), this.dotsSize < r.data.length && (s.bufferData(s.ARRAY_BUFFER, r.data.byteLength, s.DYNAMIC_DRAW), this.dotsSize = r.data.length), s.bufferSubData(s.ARRAY_BUFFER, 0, r.data, 0, r.count * 3), s.enableVertexAttribArray(0), s.vertexAttribPointer(0, 3, s.FLOAT, !1, 0, 0), s.drawArrays(s.POINTS, 0, r.count), s.disable(s.BLEND);
		}
	}
	prime(e, t, n, r, i = {}) {
		if (!this.ok) return;
		let a = this.gl;
		a.enable(a.SCISSOR_TEST), a.scissor(0, 0, 1, 1), this.render(e, t, n, r, i), a.disable(a.SCISSOR_TEST), this.clear();
	}
	dispose() {
		if (!this.ok) return;
		let e = this.gl;
		this.dropScreen(this.screens.content), this.dropScreen(this.screens.revealed), this.screens = {
			content: null,
			revealed: null
		}, this.blank && e.deleteTexture(this.blank), this.blank = null;
		for (let e of this.scratches.values()) this.drop(e);
		this.scratches.clear();
		for (let t of [
			this.main,
			this.blur,
			this.copy,
			this.dot
		]) e.deleteProgram(t.p);
		e.deleteBuffer(this.quad), e.deleteBuffer(this.dots);
	}
}, oe = [
	"top",
	"bottom",
	"left",
	"right",
	"center"
], se = {
	look: "wave",
	wave: {},
	letGo: 240,
	from: "top",
	colors: null,
	edge: 0,
	tones: 1,
	soft: 0,
	dusk: 0,
	wake: 600,
	line: 30,
	dots: .5,
	linger: .5,
	drag: .2,
	dragCurve: 3,
	dragHaze: 1,
	warm: 3e3,
	gather: 1500,
	hold: 1.35,
	strike: 1.8,
	sink: 0,
	beat: 0,
	snap: 700,
	ripple: 1,
	rippleRun: 900,
	release: 1200,
	run: 1700,
	ramp: 140,
	peek: .08,
	tight: 15,
	curve: .4,
	alpha: 1.1,
	brightness: 1.8,
	dim: 1.8,
	swell: .3,
	palette: {
		a: [
			.3868,
			.4775,
			.9051
		],
		b: [
			.3987,
			.2431,
			.0931
		],
		c: [
			.5,
			.5,
			.5
		],
		d: [
			.4333,
			.0268,
			.7671
		]
	}
}, B = "\nhtml[data-sweep] { view-transition-name: root !important; }\nhtml[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }\nhtml[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }\nhtml[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }\nhtml[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }\n@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }\nhtml[data-sweep]::view-transition { pointer-events: none; }\nhtml[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }\nhtml[data-sweep]::view-transition-image-pair(*) { isolation: auto; }\nhtml[data-sweep]::view-transition-old(*),\nhtml[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }\nhtml[data-sweep]::view-transition-old(root) { z-index: 2; }\nhtml[data-sweep]::view-transition-new(root) { z-index: 1; }\nhtml[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }\nhtml[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }\nhtml[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }\nhtml[data-sweep]::view-transition-old(sweep-lean),\nhtml[data-sweep]::view-transition-old(sweep-band),\nhtml[data-sweep]::view-transition-old(sweep-keep) { display: none; }\nhtml[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }\n", ce = 200, le = [
	"pointerdown",
	"wheel",
	"keydown"
], V = "\nattribute vec2 a;\nvoid main() { gl_Position = vec4(a, 0.0, 1.0); }", H = "\nprecision mediump float;\nuniform vec2  uRes;\nuniform float uTime;\nuniform float uProgress;    // 0..1 along the travel\nuniform float uAlpha;\nuniform float uTight;\nuniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves\nuniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin\nuniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner\nuniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)\nuniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)\nuniform float uLine;        // how thick the pale line at the front is, in pixels\nuniform float uDots;        // how many specks of light the wake carries, 0..1\nuniform float uDpr;\nuniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens\nuniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)\nuniform float uUnderR;      // its corner radius, in pixels\nuniform float uUnderA;      // 0..1, how much of it is still kept clear of the band\nuniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)\nuniform float uTones;       // how far the colours run across the band and along it\nuniform float uStops;       // 1: four colours of its own, 0: the palette\nuniform vec3  uC0;\nuniform vec3  uC1;\nuniform vec3  uC2;\nuniform vec3  uC3;\nuniform float uHue;\nuniform float uBrightness;\nuniform float uSwell;\nuniform float uCurve;       // how far the ends trail the middle, in screen heights\nuniform float uCenter;      // where the curve centres, 0..1 across\nuniform vec3  uPalA;\nuniform vec3  uPalB;\nuniform vec3  uPalC;\nuniform vec3  uPalD;\n\n#define PI 3.14159265359\n\nvec3 pal(float t) {\n  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));\n  // Four colours in a ring, each run into the next.\n  float f = fract(t) * 4.0;\n  float k = smoothstep(0.0, 1.0, fract(f));\n  if (f < 1.0) return mix(uC0, uC1, k);\n  if (f < 2.0) return mix(uC1, uC2, k);\n  if (f < 3.0) return mix(uC2, uC3, k);\n  return mix(uC3, uC0, k);\n}\n\n// The page under the band darkens a little while it leans in, least at the point it leans towards.\nvec4 dusked(vec4 c) {\n  if (uDusk <= 0.0) return c;\n  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);\n  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));\n  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));\n}\n\nvoid main() {\n  vec2 uv = gl_FragCoord.xy / uRes;\n  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner\n  // What a ring comes out from under is left clear: the band is drawn around it, not over it.\n  float clear = 1.0;\n  if (uUnder.z > 0.0) {\n    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;\n    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;\n    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);\n  }\n  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);\n  float cross = s.x;\n  float unit = uRes.y;   // what d is measured in, in pixels\n  float d;\n  if (uFrom > 3.5) {\n    // A ring: how far out from where it opened, in screen heights.\n    d = distance(s * uRes, uOrigin) / uRes.y - pos;\n  } else {\n    // A band: away from the side it leaves, down the screen from the top.\n    bool sideways = uFrom > 1.5;\n    float axis = sideways ? s.x : s.y;\n    if (sideways) cross = s.y;\n    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;\n    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;\n    if (sideways) unit = uRes.x;\n\n    // The ends trail the middle on a parabola.\n    float c = (cross - uCenter) / 0.5;\n    float cc = clamp(c, -1.0, 1.0);\n    d = axis - pos + uCurve * cc * cc;\n    // Measured square to the band, not along its travel: its slanted ends would come out thinner.\n    // Past the end of the curve (a band centred on something near a side of the screen runs\n    // straight from there on) the measure is let go over a quarter of the screen, not at once:\n    // the band would change its width along a line.\n    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;\n    d /= sqrt(1.0 + bend * bend);\n  }\n  if (uWake > 0.5 && uStops > 0.5) {\n    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,\n    // then the deep one thinning out; ahead of it, a faint dark haze.\n    float far = d * unit;\n    vec2 at = s * uRes;\n    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;\n    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);\n    float b = max(-far, 0.0) / (uWake * uneven);\n    float a = max(far, 0.0) / (uWake * 0.3);\n    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));\n    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);\n    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);\n    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;\n    float alpha = hazeA + wakeA;\n\n    // Specks of light in the wake, each in a cell of its own, coming and going.\n    vec2 cell = floor(at / (16.0 * uDpr));\n    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);\n    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;\n    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));\n    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));\n    rgb = rgb * (1.0 - speck) + vec3(speck);\n    alpha = alpha * (1.0 - speck) + speck;\n\n    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.\n    float behindIt = max(-d, 0.0);\n    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);\n    float age = clamp(behindIt / uLinger, 0.0, 1.0);\n    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);\n    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));\n    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);\n    rgb = rgb * (1.0 - rimA) + rimCol * rimA;\n    alpha = alpha * (1.0 - rimA) + rimA;\n\n    // The line at the front, over all of it.\n    float line = 0.85 * exp(-far * far / (uLine * uLine));\n    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;\n    alpha = alpha * (1.0 - line) + line;\n\n    float k = min(uAlpha, 1.0);\n    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);\n    return;\n  }\n\n  float band = exp(-d * d * uTight);\n\n  // The slope of the crest, as if it stood up from the page: the colours turn with it.\n  float slope = -2.0 * d * uTight * band;\n  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));\n\n  // A short, faint wake behind the crest, and a halo while it is mid-screen.\n  float behind = max(-d, 0.0);\n  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;\n  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);\n  // The colour it leaves on the edges of the screen, where it has passed.\n  vec2 px = s * uRes;\n  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);\n  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);\n  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);\n\n  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;\n  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;\n  // Several tones at once: the colours run across the band, front to back, and drift along it.\n  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;\n  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);\n  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).\n  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));\n  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;\n\n  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));\n  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);\n  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);\n\n  // Weaker as it comes on and as it leaves the screen.\n  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));\n  float bodyA = intensity * uAlpha * entry;\n  float high = band * uAlpha * entry * uSwell;\n  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;\n  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);\n}", U;
function W() {
	if (U !== void 0) return U;
	U = null;
	let e = document.createElement("canvas"), t = e.getContext("webgl", {
		alpha: !0,
		antialias: !1,
		premultipliedAlpha: !0
	});
	if (!t) return null;
	let n = (e, n) => {
		let r = t.createShader(e);
		return r ? (t.shaderSource(r, n), t.compileShader(r), r) : null;
	}, r = n(t.VERTEX_SHADER, V), i = n(t.FRAGMENT_SHADER, H), a = t.createProgram();
	if (!r || !i || !a) return null;
	if (t.attachShader(a, r), t.attachShader(a, i), t.linkProgram(a), !t.getProgramParameter(a, t.LINK_STATUS)) return console.warn("[sweep] the band shader failed to compile", t.getShaderInfoLog(i)), null;
	t.useProgram(a), t.bindBuffer(t.ARRAY_BUFFER, t.createBuffer()), t.bufferData(t.ARRAY_BUFFER, new Float32Array([
		-1,
		-1,
		1,
		-1,
		-1,
		1,
		1,
		1
	]), t.STATIC_DRAW);
	let o = t.getAttribLocation(a, "a");
	t.enableVertexAttribArray(o), t.vertexAttribPointer(o, 2, t.FLOAT, !1, 0, 0);
	let s = {};
	for (let e of /* @__PURE__ */ "uRes.uTime.uProgress.uAlpha.uTight.uTravel.uHue.uBrightness.uSwell.uCurve.uCenter.uFrom.uOrigin.uEdge.uWake.uLine.uDots.uDpr.uLinger.uUnder.uUnderR.uUnderA.uDusk.uTones.uStops.uC0.uC1.uC2.uC3.uPalA.uPalB.uPalC.uPalD".split(".")) s[e] = t.getUniformLocation(a, e);
	return e.setAttribute("aria-hidden", "true"), e.setAttribute("data-glass-skip", ""), e.setAttribute("data-sweep-band", ""), e.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0", e.addEventListener("webglcontextlost", () => {
		e.remove(), U = void 0;
	}), G(), U = {
		canvas: e,
		gl: t,
		at: s,
		hue: Math.random() * .4,
		born: performance.now()
	}, U;
}
function G() {
	if (document.querySelector("style[data-sweep-css]")) return;
	let e = document.createElement("style");
	e.setAttribute("data-sweep-css", ""), e.textContent = B, document.head.appendChild(e);
}
function ue(e) {
	let t = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_ELEMENT), n = t.nextNode();
	for (; n;) {
		let r = !0;
		if (!e.has(n) && !n.hasAttribute("data-glass-gather") && !n.hasAttribute("data-sweep-band")) {
			let t = getComputedStyle(n), i = t.getPropertyValue("view-transition-name");
			i && i !== "none" && (n.setAttribute("data-sweep-unnamed", ""), e.add(n)), r = t.display !== "none";
		}
		n = r ? t.nextNode() : de(t);
	}
}
function de(e) {
	do
		if (e.nextSibling()) return e.currentNode;
	while (e.parentNode());
	return null;
}
function fe(e) {
	for (let t of e) t.removeAttribute("data-sweep-unnamed");
	e.clear();
}
var K, pe = 334836, me = 9e6, he = {
	anticipation: 0,
	pull: 0,
	inhale: 0,
	gatherGlow: 0,
	gatherDots: 0
};
function ge() {
	if (K !== void 0) return K;
	K = null;
	let e = document.createElement("canvas"), t = new z(e, { alpha: !0 });
	if (!t.ok) return null;
	e.setAttribute("aria-hidden", "true"), e.setAttribute("data-glass-skip", ""), e.setAttribute("data-sweep-band", ""), e.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";
	let n = () => {
		let e = document.createElement("canvas");
		return e.setAttribute("aria-hidden", "true"), e.setAttribute("data-glass-skip", ""), e.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none", e;
	}, r = {
		canvas: e,
		renderer: t,
		pictures: [n(), n()],
		cut: null
	};
	e.addEventListener("webglcontextlost", () => {
		e.remove();
		for (let e of r.pictures) e.remove();
		K = void 0;
	}), G();
	try {
		let e = document.createElement("style");
		e.setAttribute("data-sweep-cut", ""), document.head.appendChild(e);
		let t = e.sheet;
		t && (t.insertRule("html[data-sweep]::view-transition-old(root) {}", 0), t.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}", 1), r.cut = [t.cssRules[0], t.cssRules[1]]);
	} catch {}
	return K = r, r;
}
var q = (e) => {
	let [t, n, r] = be(e);
	return [
		t * 255,
		n * 255,
		r * 255
	];
}, J = (e, t, n) => [
	e[0] + (t[0] - e[0]) * n,
	e[1] + (t[1] - e[1]) * n,
	e[2] + (t[2] - e[2]) * n
];
function _e(e, t) {
	if (e) {
		let [t, n, r, i] = [
			0,
			1,
			2,
			3
		].map((t) => q(e[t % e.length]));
		return {
			colors: [
				n,
				r,
				t,
				i,
				n,
				J(r, i, .5),
				J(n, t, .5)
			],
			ahead: i,
			behind: t
		};
	}
	let n = (e) => [
		0,
		1,
		2
	].map((n) => r(t.a[n] + t.b[n] * Math.cos(2 * Math.PI * (t.c[n] * e + t.d[n]))) * 255);
	return {
		colors: [
			0,
			1,
			2,
			3,
			4,
			5,
			6
		].map((e) => n(e / 7)),
		ahead: J(n(.2), [
			255,
			255,
			255
		], .45),
		behind: J(n(.7), [
			0,
			0,
			0
		], .3)
	};
}
function ve({ point: n, keep: i, under: a, span: o, above: l, work: u, change: d, S: f, from: p, colors: m, taken: h, engine: _, w: v }) {
	we = !0;
	let y = i instanceof HTMLElement ? i : null, ee = y?.contains(document.activeElement) ? document.activeElement : null;
	y && (y.inert = !0);
	let b = () => {
		y && y.inert && (y.inert = !1, ee?.isConnected && document.activeElement === document.body && ee.focus({ preventScroll: !0 }));
	}, { canvas: x, renderer: S, pictures: w } = v, T = document.documentElement, D = innerWidth, O = innerHeight, k = h?.lean.canvas.isConnected ? h : null, A = k ? k.lean : Ee(n, o, i, l), j = k?.gather ?? 0, M = k?.haze ?? 0, N = De(i, n, f.sink, j), re = () => f.beat > 0 ? xe(f.beat) : void 0, ie = p === "center", ae = ie ? "center" : p === "left" || p === "right" ? "horizontal" : "vertical", P = p === "right", F = p === "top", I = r(Math.sqrt(D * O / pe), .6, 2.2), L = D / I, R = O / I, z = s(ae), oe = z;
	for (let [e, t] of Object.entries({
		...he,
		...f.wave
	})) typeof t == "number" && Number.isFinite(t) && (oe[e] = t);
	z.palette = _e(m, f.palette), z.cornerRadius = 0, z.hairlineWidth /= Math.sqrt(I), z.particleSize /= Math.sqrt(I);
	let se = c(z), B = te(z), V = {
		data: new Float32Array(B.length * 3),
		count: 0
	}, H = g(), U = {
		x: 0,
		y: 0,
		a: 0
	}, W = ie && a?.isConnected ? a.getBoundingClientRect() : null, G = P ? D - n.x : n.x, de = F ? O - n.y : n.y, K;
	if (ie) K = W && W.width > 0 ? {
		x: W.left,
		y: W.top,
		w: W.width,
		h: W.height
	} : {
		x: G - 29 * I,
		y: de - 29 * I,
		w: 58 * I,
		h: 58 * I
	};
	else if (ae === "horizontal") {
		let e = Math.min(O * .5, 240 * I);
		K = {
			x: -20 * I,
			y: de - e / 2,
			w: 40 * I,
			h: e
		};
	} else {
		let e = Math.min(D - 48 * I, 345 * I);
		K = {
			x: G - e / 2,
			y: O - 20 * I,
			w: e,
			h: 40 * I
		};
	}
	let ge = {
		x: K.x / I,
		y: K.y / I,
		w: K.w / I,
		h: K.h / I
	}, q = Math.min(2, devicePixelRatio || 1, Math.sqrt(me / (D * O))), J = Math.max(1, Math.round(D * q)), ve = Math.max(1, Math.round(O * q)), be = (e) => e.hasAttribute("data-glass-skip") || e === i, Ce = (n, r) => {
		let i = w[n];
		i.isConnected || document.body.appendChild(i), (i.width !== J || i.height !== ve) && (i.width = J, i.height = ve);
		let a = i.getContext("2d");
		return a ? (a.setTransform(P ? -q : q, 0, 0, F ? -q : q, P ? J : 0, F ? ve : 0), a.globalAlpha = 1, a.fillStyle = t(document.body), a.fillRect(0, 0, D, O), e(a, document.body, {
			origin: {
				left: 0,
				top: 0
			},
			region: {
				left: 0,
				top: 0,
				right: D,
				bottom: O
			},
			skip: be
		}), S.setScreen(i, L, R, z.blur, r), !0) : !1;
	};
	x.width = J, x.height = ve, x.style.width = `${D}px`, x.style.height = `${O}px`, x.style.transform = P || F ? `scale(${P ? -1 : 1}, ${F ? -1 : 1})` : "", S.clear();
	let Te = (e = 0, t = 0) => {
		let n = H.radius - 60;
		if (n <= 0) return "none";
		let r = [], i = (n, i) => r.push(`${(n - e).toFixed(1)}px ${(i - t).toFixed(1)}px`);
		for (let [e, t] of [
			[-.02, -.02],
			[1.02, -.02],
			[1.02, 1.02],
			[-.02, 1.02],
			[-.02, -.02]
		]) i(e * D, t * O);
		let a = Math.cos(H.tilt), o = Math.sin(H.tilt);
		for (let e = 0; e <= 56; e++) {
			let t = e / 56 * Math.PI * 2, r = ((Math.cos(t) >= 0 ? H.spine : -H.spine) + n * Math.cos(t)) / H.squash, s = n * Math.sin(t), c = (H.ox + a * r - o * s) * I, l = (H.oy + o * r + a * s) * I;
			i(P ? D - c : c, F ? O - l : l);
		}
		return `polygon(evenodd, ${r.join(", ")})`;
	}, Oe = 60 + z.swell + 12, X = "waiting", Z = performance.now(), ke = 0, Ae = 0, je = 0, Me = 1, Ne = {
		gather: j,
		haze: M
	}, Pe = !1, Q = null, $ = null, Fe = /* @__PURE__ */ new Set(), Ie = () => {
		for (let e of v.cut ?? []) e.style.clipPath = "";
	}, Le = () => {
		let e = !!Q && !H.hasCleared;
		Q?.skipTransition(), A?.end(), A = null, b(), e && Pe && (Pe = !1, Ce(1, "content"));
	}, Re = (e) => {
		Le(), e instanceof PointerEvent && e.isPrimary && e.button === 0 && Se(e);
	}, ze = () => {
		Q = null, $?.cancel(), $ = null, Ie();
		for (let e of le) removeEventListener(e, Re, !0);
		T.removeAttribute("data-sweep"), fe(Fe), i?.removeAttribute("data-sweep-kept"), X === "run" && Le();
	}, Be = () => {
		je = performance.now(), Me = Ne.gather, X = "run";
	}, Ve = (e) => e.catch(() => {}).then(() => {
		Le(), Pe = !1, Ce(0, "content"), requestAnimationFrame(Be);
	}), He = () => {
		X = "turn", A?.still(), Ce(0, "content"), document.body.appendChild(x), ue(Fe), T.setAttribute("data-sweep", ""), W && i?.setAttribute("data-sweep-kept", "");
		let e = Promise.resolve(), t = !1, n = document.startViewTransition(async () => {
			e = Promise.resolve().then(d), t = !await Promise.race([e.then(() => !0, () => !0), xe(ce).then(() => !1)]), t || (Pe = Ce(1, "revealed"), ue(Fe));
		});
		Q = n, n.finished.catch(() => {}).then(ze), n.ready.then(() => {
			if (t) n.skipTransition(), Ve(e);
			else {
				if (W) try {
					$ = T.animate({ opacity: [1, 0] }, {
						duration: 1e3,
						fill: "both",
						easing: "linear",
						pseudoElement: "::view-transition-old(sweep-keep)"
					}), $.pause();
				} catch {}
				for (let e of le) addEventListener(e, Re, {
					capture: !0,
					passive: !0
				});
				Be();
			}
		}, () => void Ve(e));
	}, Ue = () => {
		A?.end(), A = null, N.end(), Q?.skipTransition(), Ie(), S.lost || S.clear(), x.remove(), we = !1, b();
	};
	Promise.all([u, xe(f.gather)]).then(re).then(() => {
		ke = performance.now(), Ae = Ne.gather, X = "snap";
	}, Ue);
	let We = W ? Math.max(...[W.left, W.right].flatMap((e) => [W.top, W.bottom].map((t) => Math.hypot(e - (W.left + W.width / 2), t - (W.top + W.height / 2))))) : 0;
	return _.drive(() => {
		if (!we) return !1;
		let e = performance.now(), { gather: t, haze: n } = Ne;
		if (X === "waiting" || X === "snap") {
			let i = r((e - Z) / (f.gather + f.beat));
			if (t = j + Math.max(0, f.hold - j) * Y(i) * i, n = M, X === "snap") {
				let i = Math.max(f.strike, Ae), a = i > 0 ? f.snap * (1 - Ae / i) : 0, o = a > 0 ? r((e - ke) / a) : 1;
				if (t = Ae + (i - Ae) * ye(o), n = M + (1 - M) * Y(o), o >= 1) return Ne = {
					gather: t,
					haze: n
				}, A?.lean(t, n), N.to(t), He(), !0;
			}
		} else if (X === "run") {
			if (S.lost) return Ue(), !1;
			let i = e - je, a = r(i / (se * 1e3)), o = Math.max(0, 1 - i / Math.max(1, f.letGo)) ** 2;
			if (t = Me * o, n = Math.min(1, Me) * o, a >= 1) return Ue(), !1;
			if (C(a, ge, L, R, z, null, H), Q) {
				if (H.hasCleared) Le();
				else if (v.cut) {
					v.cut[0].style.clipPath = Te();
					let e = A?.canvas.getBoundingClientRect();
					v.cut[1].style.clipPath = e ? Te(e.left, e.top) : "";
				}
				$ && ($.currentTime = Y(r((H.radius * I - We - 24) / (.3 * O))) * 1e3);
			}
			let s = 0;
			for (let e of B) ne(e, H, ge, z, U), U.a <= .002 || (V.data[s * 3] = U.x, V.data[s * 3 + 1] = U.y, V.data[s * 3 + 2] = Math.floor(e.size * 10) + Math.min(U.a, .999), s++);
			V.count = s, S.setSize(L, R), S.setBlur(z.blur), S.render(H, z, E(a * se, L, R, 0, z.rimPulse), V, {
				floor: 0,
				gain: 1,
				round: !0,
				same: !Pe,
				release: Pe ? Oe : 0
			});
		}
		return Ne = {
			gather: t,
			haze: n
		}, A?.lean(t, n), N.to(t), !0;
	}), !0;
}
var Y = (e) => e * e * (3 - 2 * e), ye = (e) => 1 - (1 - e) ** 3, be = (e) => {
	let t = e.replace("#", ""), n = parseInt(t.length === 3 ? t.replace(/./g, "$&$&") : t, 16) || 0;
	return [
		(n >> 16) / 255,
		(n >> 8 & 255) / 255,
		(n & 255) / 255
	];
}, xe = (e) => new Promise((t) => setTimeout(t, e));
function Se(e) {
	let t = (t) => {
		if (r(), t.target !== document.documentElement) return;
		let n = document.elementFromPoint(e.clientX, e.clientY);
		n instanceof HTMLElement && n !== document.documentElement && (t.stopImmediatePropagation(), n.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({ preventScroll: !0 }), n.click());
	}, n = setTimeout(() => r(), 1500), r = () => {
		clearTimeout(n), removeEventListener("click", t, !0);
	};
	addEventListener("click", t, !0);
}
function Ce({ zone: e, along: t, lag: n, center: i, sideways: a, far: o }) {
	let s = n + e, c = Math.ceil((s + e + 1.5 * t) / 4), l = c * 4, u = document.createElement("canvas");
	u.width = a ? c : 96, u.height = a ? 96 : c;
	let d = u.getContext("2d");
	if (!d) return null;
	let f = d.createImageData(u.width, u.height);
	for (let t = 0; t < 96; t++) {
		let l = r(((t + .5) / 96 - i) / .5, -1, 1), d = s - n * l * l;
		for (let n = 0; n < c; n++) {
			let i = r(((n + .5) * 4 - d + e) / (2 * e)), s = o ? c - 1 - n : n;
			f.data[(a ? t * u.width + s : s * u.width + t) * 4 + 3] = Math.round(255 * i * i * (3 - 2 * i));
		}
	}
	d.putImageData(f, 0, 0);
	let p = u.toDataURL("image/png"), m = new Image();
	return m.src = p, m.decode?.().catch(() => {}), {
		url: p,
		length: l,
		crest: s,
		read: m
	};
}
var we = !1, Te = () => typeof document < "u" && !document.hidden && typeof document.startViewTransition == "function" && !matchMedia("(prefers-reduced-motion: reduce)").matches, Ee = (e, t, n, r) => i(e, {
	span: t ?? Math.min(innerWidth, innerHeight),
	keep: n,
	above: r,
	skip: n && ((e) => e === n)
});
function De(e, t, n, r) {
	let i = n > 0 && e instanceof HTMLElement ? e : null;
	if (!i) return {
		to: (e) => {},
		end: () => {}
	};
	let o = i.getBoundingClientRect(), s = {
		origin: i.style.transformOrigin,
		transform: i.style.transform
	};
	return i.style.transformOrigin = `${t.x - o.left}px ${t.y - o.top}px`, {
		to: (e) => void (i.style.transform = `scale(${(1 / (1 + n * a.pull * Math.max(0, e - r))).toFixed(4)})`),
		end: () => {
			i.style.transformOrigin = s.origin, i.style.transform = s.transform;
		}
	};
}
var Oe = null;
function X({ at: e, keep: t, under: i = t, span: o, above: s, tune: c, work: l, change: u, ...d }) {
	let f = {
		...se,
		...c
	}, p = d.from ?? f.from, m = d.colors === void 0 ? f.colors : d.colors, h = Oe;
	Oe = null;
	let g = Te() && !we ? n() : null, _ = g && f.look === "wave" ? ge() : null;
	if (g && _) return ve({
		point: e,
		keep: t,
		under: i,
		span: o,
		above: s,
		work: l,
		change: u,
		S: f,
		from: p,
		colors: m?.length ? m : null,
		taken: h,
		engine: g,
		w: _
	});
	let v = g && W();
	if (!g || !v) return h?.lean.end(), !1;
	we = !0;
	let y = t instanceof HTMLElement ? t : null, ee = y?.contains(document.activeElement) ? document.activeElement : null;
	y && (y.inert = !0);
	let { canvas: b, gl: x, at: S } = v, C = document.documentElement, w = innerWidth, T = innerHeight, E = Math.min(2, devicePixelRatio || 1), D = h?.lean.canvas.isConnected ? h : null, O = D ? D.lean : Ee(e, o, t, s), k = D?.gather ?? 0, te = D?.haze ?? 0, ne = De(t, e, f.sink, k), A = () => f.beat > 0 ? xe(f.beat) : void 0, j = m?.length ? m : null, M = p === "center", N = p === "left" || p === "right", re = p === "bottom" || p === "right", ie = f.wake > 0 && !!j, ae = Math.max(.2, f.linger), P = ie ? ae : Math.max(.2, Math.sqrt(4.6 / f.tight)), F = Math.hypot(Math.max(e.x, w - e.x), Math.max(e.y, T - e.y)) / T, I = M ? {
		start: 0,
		end: F + P
	} : {
		start: -.2,
		end: 1 + P + f.curve
	}, L = r(N ? e.y / T : e.x / w), R = (e, t) => {
		let n = re ? 1 - t : t;
		return N ? [n * w, e * T] : [e * w, n * T];
	}, z = (t, n = 0, i = 0) => {
		let a = I.start + (I.end - I.start) * t, o = [], s = (e, t) => o.push(`${(e - n).toFixed(1)}px ${(t - i).toFixed(1)}px`);
		if (M) {
			for (let [e, t] of [
				[-.02, -.02],
				[1.02, -.02],
				[1.02, 1.02],
				[-.02, 1.02],
				[-.02, -.02]
			]) s(e * w, t * T);
			for (let t = 0; t <= 48; t++) {
				let n = t / 48 * Math.PI * 2;
				s(e.x + Math.cos(n) * a * T, e.y + Math.sin(n) * a * T);
			}
			return `polygon(evenodd, ${o.join(", ")})`;
		}
		for (let e = 0; e <= 32; e++) {
			let t = -.02 + 1.04 * e / 32, n = r((t - L) / .5, -1, 1);
			s(...R(t, a - f.curve * n * n));
		}
		return s(...R(1.02, a + 3)), s(...R(-.02, a + 3)), `polygon(${o.join(", ")})`;
	}, B = N ? w : T, V = M ? 0 : Math.max(0, f.soft) * .5 * B / Math.sqrt(f.tight), H = V > 0 ? Ce({
		zone: V,
		along: B,
		lag: f.curve * B,
		center: L,
		sideways: N,
		far: re
	}) : null, U = ((M ? F : 1 + f.curve + V / B) - I.start) / (I.end - I.start);
	b.width = Math.round(w * E), b.height = Math.round(T * E), b.style.width = `${w}px`, b.style.height = `${T}px`, x.viewport(0, 0, b.width, b.height), x.uniform2f(S.uRes, b.width, b.height), x.uniform1f(S.uTight, f.tight), x.uniform2f(S.uTravel, I.start, I.end), x.uniform1f(S.uHue, v.hue), x.uniform1f(S.uBrightness, C.getAttribute("data-theme") === "dark" ? f.dim : f.brightness), x.uniform1f(S.uSwell, f.swell), x.uniform1f(S.uCurve, f.curve), x.uniform1f(S.uCenter, L), x.uniform1f(S.uFrom, oe.indexOf(p)), x.uniform2f(S.uOrigin, e.x * E, e.y * E), x.uniform1f(S.uEdge, f.edge * E), x.uniform1f(S.uTones, f.tones), x.uniform1f(S.uWake, f.wake * E), x.uniform1f(S.uLine, Math.max(.5, f.line) * E), x.uniform1f(S.uDots, f.dots), x.uniform1f(S.uDpr, E), x.uniform1f(S.uLinger, ae);
	let G = M && i ? i.getBoundingClientRect() : null, de = () => {
		let e = i?.isConnected ? i.getBoundingClientRect() : null;
		if (!i || !e || e.width <= 0) return;
		let t = Math.min(e.width / 2, e.height / 2, parseFloat(getComputedStyle(i).borderTopLeftRadius) || 0);
		x.uniform4f(S.uUnder, (e.left + e.width / 2) * E, (e.top + e.height / 2) * E, e.width / 2 * E, e.height / 2 * E), x.uniform1f(S.uUnderR, t * E);
	};
	x.uniform4f(S.uUnder, 0, 0, 0, 0), G && de();
	let K = G ? Math.max(Math.hypot(G.left - e.x, G.top - e.y), Math.hypot(G.right - e.x, G.top - e.y), Math.hypot(G.left - e.x, G.bottom - e.y), Math.hypot(G.right - e.x, G.bottom - e.y)) : 0, pe = [(K + 24) / (I.end * T), (K + 24) / (I.end * T) + .3 / I.end].map((e) => r(e, 0, .98)), me = (e) => 1 - Y(r((e - pe[0]) / Math.max(.001, pe[1] - pe[0])));
	if (x.uniform1f(S.uStops, +!!j), j) for (let e = 0; e < 4; e++) x.uniform3f(S[`uC${e}`], ...be(j[e % j.length]));
	let { a: he, b: q, c: J, d: _e } = f.palette;
	x.uniform3f(S.uPalA, he[0], he[1], he[2]), x.uniform3f(S.uPalB, q[0], q[1], q[2]), x.uniform3f(S.uPalC, J[0], J[1], J[2]), x.uniform3f(S.uPalD, _e[0], _e[1], _e[2]), x.clearColor(0, 0, 0, 0), x.clear(x.COLOR_BUFFER_BIT), document.body.appendChild(b);
	let X = f.hold >= f.strike, Z = "waiting", ke = performance.now(), Ae = 0, je = 0, Me = 0, Ne = 1, Pe = 1, Q = {
		gather: k,
		haze: te,
		progress: 0,
		strength: 0
	}, $ = null, Fe = [], Ie = /* @__PURE__ */ new Set(), Le = () => {
		$?.skipTransition(), O?.end(), O = null;
	}, Re = (e) => {
		Le(), e instanceof PointerEvent && e.isPrimary && e.button === 0 && Se(e);
	}, ze = () => {
		$ = null;
		for (let e of Fe) e.cancel();
		Fe = [];
		for (let e of le) removeEventListener(e, Re, !0);
		C.removeAttribute("data-sweep"), fe(Ie), t?.removeAttribute("data-sweep-kept"), Z === "run" && Le();
	}, Be = () => {
		Me = performance.now(), Ne = Q.strength, Pe = Q.gather, Z = "run";
	}, Ve = () => {
		Z = "turn", O?.still(), ue(Ie), C.setAttribute("data-sweep", ""), G && t?.setAttribute("data-sweep-kept", "");
		let e = Promise.resolve(), n = !1, r = document.startViewTransition(async () => {
			e = Promise.resolve().then(u), n = !await Promise.race([e.then(() => !0, () => !0), xe(ce).then(() => !1)]), n || ue(Ie);
		});
		$ = r, r.finished.catch(() => {}).then(ze), r.ready.then(() => {
			if (n) {
				r.skipTransition(), e.catch(() => {}).then(() => {
					Le(), requestAnimationFrame(Be);
				});
				return;
			}
			let t = (e, t = 0, n = 0) => {
				try {
					let r = C.animate({ clipPath: [z(0, t, n), z(1, t, n)] }, {
						duration: 1e3,
						fill: "both",
						easing: "linear",
						pseudoElement: e
					});
					r.pause(), Fe.push(r);
				} catch {}
			}, i = (e, t = 0, n = 0) => {
				if (!H) return !1;
				try {
					let r = (e) => {
						let r = (I.start + (I.end - I.start) * e) * B - H.crest, i = re ? B - r - H.length : r;
						return N ? `${(i - t).toFixed(1)}px ${-n}px` : `${-t}px ${(i - n).toFixed(1)}px`;
					}, i = N ? `${H.length}px ${T}px` : `${w}px ${H.length}px`, a = `url("${H.url}")`, o = C.animate({
						maskImage: [a, a],
						maskSize: [i, i],
						maskRepeat: ["no-repeat", "no-repeat"],
						maskPosition: [r(0), r(1)]
					}, {
						duration: 1e3,
						fill: "both",
						easing: "linear",
						pseudoElement: e
					});
					return o.pause(), Fe.push(o), !0;
				} catch {
					return !1;
				}
			}, a = (e, n = 0, r = 0) => void (i(e, n, r) || t(e, n, r));
			a("::view-transition-old(root)");
			let o = O?.canvas.getBoundingClientRect();
			if (o && a("::view-transition-new(sweep-lean)", o.left, o.top), G) try {
				let e = C.animate({
					opacity: [
						1,
						1,
						0,
						0
					],
					offset: [
						0,
						pe[0],
						pe[1],
						1
					]
				}, {
					duration: 1e3,
					fill: "both",
					easing: "linear",
					pseudoElement: "::view-transition-old(sweep-keep)"
				});
				e.pause(), Fe.push(e);
			} catch {}
			for (let e of le) addEventListener(e, Re, {
				capture: !0,
				passive: !0
			});
			Be();
		}, () => e.catch(() => {}).then(() => {
			Le(), Be();
		}));
	}, He = () => {
		O?.end(), O = null, ne.end(), $?.skipTransition(), b.remove(), we = !1, y && (y.inert = !1, ee?.isConnected && document.activeElement === document.body && ee.focus({ preventScroll: !0 }));
	};
	return Promise.all([l, xe(f.gather)]).then(A).then(() => {
		Ae = performance.now(), je = Q.gather, Z = "snap";
	}, He), g.drive(() => {
		if (!we) return !1;
		let e = performance.now(), { gather: t, haze: n, progress: i, strength: o } = Q, s = {
			along: 0,
			ring: 0
		};
		if (Z === "waiting" || Z === "snap") {
			let a = r((e - ke) / (f.gather + f.beat));
			if (t = k + Math.max(0, f.hold - k) * Y(a) * a, n = X ? Math.max(te, Math.min(1, t)) : te, o = (X ? 1 : .55) * Y(a), i = f.peek * Y(a), Z === "snap") {
				let i = Math.max(f.strike, je), a = i > 0 ? f.snap * (1 - je / i) : 0, s = a > 0 ? r((e - Ae) / a) : 1;
				t = je + (i - je) * ye(s), n = te + (1 - te) * Y(s), o = Math.max(o, Y(s)), s >= 1 && Ve();
			}
		} else if (Z === "run") {
			let c = e - Me, l = r(c / f.run), u = Math.max(0, 1 - c / f.release) ** 2;
			t = Pe * u, n = Math.min(1, Pe) * u;
			let d = f.rippleRun > 0 ? r(c / f.rippleRun) : 1;
			s = {
				along: a.peek + (1 - a.peek) * (1 - (1 - d) ** 2.4),
				ring: f.ripple * (1 - d) ** 1.2 * Y(r(c / f.ramp))
			}, i = f.peek + (1 - f.peek) * (1 - (1 - l) ** 2.4), o = (ie ? 1 - Y(r((l - .7) / .3)) : (1 - l) ** 1.2) * (Ne + (1 - Ne) * Y(r(c / f.ramp)));
			for (let e of Fe) e.currentTime = r(i) * 1e3;
			if ($ && i >= U && Le(), l >= 1) return He(), !1;
		}
		return Q = {
			gather: t,
			haze: n,
			progress: i,
			strength: o
		}, O?.lean(t, n), ne.to(t), O?.ripple(s.along, s.ring), x.uniform1f(S.uTime, (e - v.born) / 1e3), x.uniform1f(S.uProgress, i), x.uniform1f(S.uAlpha, r(o * f.alpha, 0, 1.5)), x.uniform1f(S.uUnderA, Z === "run" ? me(i) : 1), x.uniform1f(S.uDusk, r(f.dusk) * r(t)), G && de(), x.clear(x.COLOR_BUFFER_BIT), x.drawArrays(x.TRIANGLE_STRIP, 0, 4), !0;
	}), !0;
}
function Z(e, t = se.from) {
	let n = e.getBoundingClientRect(), r = t === "center" && e.matches("[role=\"slider\"]"), i = {
		x: r ? n.right - n.height / 2 : n.left + n.width / 2,
		y: n.top + n.height / 2
	}, o = 0;
	for (let e of document.querySelectorAll("[data-sweep-above]")) o = Math.max(o, e.getBoundingClientRect().bottom);
	let s = o < i.y ? o : 0, c = t === "top" ? {
		x: i.x,
		y: s
	} : t === "bottom" ? {
		x: i.x,
		y: innerHeight
	} : t === "left" ? {
		x: 0,
		y: i.y
	} : t === "right" ? {
		x: innerWidth,
		y: i.y
	} : i, l = t === "center" && o < i.y ? (i.y - o) / a.reach : 1e400, u = r && e.querySelector("[data-glass-slide=\"disc\"]") || e;
	return {
		at: c,
		keep: e.closest("[data-sweep-keep]") ?? e,
		under: u,
		span: Math.min(innerWidth, innerHeight, l),
		above: s,
		from: t
	};
}
export { Z as sweepFrom, X as sweepPage };
