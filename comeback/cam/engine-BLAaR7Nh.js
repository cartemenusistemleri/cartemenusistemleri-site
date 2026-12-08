// src/components/liquid-glass/engine.ts
function e(e, t, { omega: n, zeta: r }, i) {
	let a = e.x - t;
	if (r > .9995) {
		let r = e.v + n * a, o = Math.exp(-n * i);
		e.x = t + (a + r * i) * o, e.v = (e.v - n * r * i) * o;
	} else {
		let o = n * Math.sqrt(1 - r * r), s = (e.v + r * n * a) / o, c = Math.exp(-r * n * i), l = Math.cos(o * i), u = Math.sin(o * i), d = (a * l + s * u) * c;
		e.x = t + d, e.v = c * o * (s * l - a * u) - r * n * d;
	}
	let o = Math.max(1, Math.abs(t)), s = Math.abs(e.x - t) < 5e-4 * o && Math.abs(e.v) < .005 * o;
	return s && (e.x = t, e.v = 0), !s;
}
var t = {
	amount: 3.55,
	stack: 3,
	select: .45,
	selectReach: 1.6,
	selectSpread: 1.2,
	selectLeave: .5,
	reach: 1.65,
	spread: 3,
	hold: .2,
	riseSpeed: 60,
	fadeSpeed: 5.5,
	spreadSpeed: 5,
	cover: .9,
	coverUntil: .1,
	coverFadeSpeed: 10,
	halo: .35
}, n = {
	line: 1,
	band: .7,
	depth: .58,
	fall: 1,
	soft: 1,
	gain: 1.8,
	dim: .65,
	under: .08,
	underFull: .24,
	reach: .55,
	reachMin: 24,
	reachMax: 96,
	near: .25,
	mid: .35,
	far: .4,
	bounce: .6,
	tint: 1
}, r = {
	...t,
	reach: .7,
	spread: .7,
	riseSpeed: 24,
	coverUntil: .5
}, i = {
	hold: .05,
	riseSpeed: 90,
	fadeSpeed: 11,
	spreadSpeed: 10
}, a = {
	...t,
	stack: 3.5,
	hold: .5
}, o = {
	...r,
	stack: a.stack,
	hold: a.hold
}, s = {
	on: !0,
	strength: .3,
	strengthDark: .16,
	press: 1,
	size: .9,
	sizeMin: 36,
	sizeMax: 180,
	rise: .24,
	riseBounce: .2,
	fade: .42
}, c = {
	press: {
		omega: 16,
		zeta: .6
	},
	hoverX: {
		omega: 17,
		zeta: .42
	},
	hoverY: {
		omega: 12,
		zeta: .34
	},
	dropletOut: {
		omega: 5,
		zeta: .72
	},
	dropletIn: {
		omega: 13,
		zeta: .7
	},
	budBody: {
		omega: 9,
		zeta: .6
	},
	budOut: {
		omega: 10.8,
		zeta: .75
	},
	budIn: {
		omega: 31.46,
		zeta: 1
	},
	slide: {
		omega: 14,
		zeta: .75
	},
	drag: {
		omega: 40,
		zeta: .999
	}
}, l = {
	on: !0,
	smallUntil: 72,
	smallReach: 4,
	smallReachPerPx: .15,
	reach: 3,
	reachPerPx: .04,
	reachMax: 10,
	resistance: .55,
	follow: .18,
	followPerPx: 5e-4,
	release: .5,
	releaseBounce: .42,
	stretch: .5,
	stretchPerSpeed: 7e-5,
	stretchPerDrift: 5e-5,
	smallStretchMax: .2,
	stretchMax: .12,
	driftIn: 12,
	driftOut: 10
}, u = {
	on: !0,
	reach: 1.2,
	reachMin: 2,
	reachMax: 6,
	light: .07,
	lightFade: 1
};
function d(e) {
	return u.on ? Math.min(Math.max(u.reach * e, u.reachMin), Math.max(u.reachMin, u.reachMax)) : 0;
}
var f = {
	wait: .117,
	lead: .05,
	stagger: .02,
	from: .5,
	seed: .35,
	grown: .55,
	grownStep: .05,
	overshoot: .06,
	softness: .26
}, p = /* @__PURE__ */ new WeakSet(), m = {
	stretch: {
		open: 2.12,
		close: 1.12
	},
	morph: {
		open: 3.4,
		close: 2.08
	},
	menu: {
		open: .4,
		close: .27
	}
}, h = "default", g = (e) => e ?? h, _ = "[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}\n[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}";
function v(e, t, n = .55) {
	return t > 0 ? Math.sign(e) * t * (1 - 1 / (Math.abs(e) * n / t + 1)) : 0;
}
var y = {
	weight: 6,
	openSpeed: 11,
	openDamping: 1,
	closeSpeed: 26,
	detachAt: .1,
	snapSpeed: 5.6,
	neckSoftness: 50,
	neckPull: 11,
	kick: 6,
	recoilSpeed: 4,
	recoilDamping: 1,
	triggerJolt: 0,
	panelJolt: 0,
	triggerSag: 6,
	itemsAt: .85,
	itemsGap: .06,
	itemsFade: .22,
	smallNeckSoftness: 14,
	smallEdgeFade: 1,
	smallEdgeReach: .5,
	smallNeck: .6,
	smallNeckWide: 1.2
}, b = {
	openSpeed: 30,
	openDamping: 1,
	crossSpeed: 16,
	crossDamping: .58,
	pinch: 0,
	calmSpeed: 12,
	closePace: 1.7,
	labelOut: .02,
	contentFade: .75,
	labelBlur: 0,
	contentBlur: 5.5,
	zoom: 1,
	gooey: 0,
	softness: 40,
	seed: 1,
	cornersFrom: .3,
	weight: 8,
	kick: 8,
	swingSpeed: 17.5,
	swingDamping: .6,
	throw: 80,
	openDelay: .1,
	drop: 60,
	dropDelay: .2,
	dropSpeed: 9,
	dropDamping: 1,
	closeDelay: 0,
	closeSoft: 1,
	closeSpeed: 14,
	closeFade: .12,
	closeGlowReach: 1,
	closeKick: 1,
	frostFrom: 0,
	frostTo: .05
}, x = {
	open: .94,
	openBounce: .18,
	close: .56,
	closeBounce: .1,
	lead: 1.6,
	follow: 1.4,
	round: .34,
	roundFrom: .35,
	roundUntil: .8,
	labelFrom: .02,
	labelTo: .3,
	labelBlur: 3,
	contentFrom: .4,
	contentTo: .9,
	closeFade: .12,
	contentBlur: 6,
	frostFrom: 0,
	frostTo: .3
}, S = (e, t, n) => e + (t - e) * n, C = (e, t = 0, n = 1) => Math.max(t, Math.min(n, e)), w = (e, t, n) => {
	let r = C((n - e) / (t - e));
	return r * r * (3 - 2 * r);
}, ee = (e, t, n) => [
	S(e[0], t[0], n),
	S(e[1], t[1], n),
	S(e[2], t[2], n)
], te = (e) => `rgb(${Math.round(e[0] * 255)} ${Math.round(e[1] * 255)} ${Math.round(e[2] * 255)})`, ne = (e) => !!e && e !== "transparent" && !/rgba\(.*,\s*0\)$/.test(e) && !/\/\s*0\)$/.test(e), T = (e) => /^rgba\(/i.test(e) || /\/\s*(?:0?\.\d+|0)\s*\)$/.test(e), E;
function re(e) {
	let t = [];
	for (let n = e; n; n = n.parentElement) {
		let e = getComputedStyle(n).backgroundColor;
		if (ne(e) && (t.push(e), !T(e))) break;
	}
	let n = getComputedStyle(document.documentElement).colorScheme.includes("dark") ? "black" : "white";
	if (!t.length) return n;
	if (t.length === 1 && !T(t[0])) return t[0];
	if (E === void 0) {
		let e = document.createElement("canvas");
		e.width = e.height = 1, E = e.getContext("2d", { willReadFrequently: !0 });
	}
	let r = E;
	if (!r) return t[0];
	r.globalCompositeOperation = "source-over", r.fillStyle = n, r.fillRect(0, 0, 1, 1);
	for (let e = t.length - 1; e >= 0; e--) r.fillStyle = t[e], r.fillRect(0, 0, 1, 1);
	let i = r.getImageData(0, 0, 1, 1).data;
	return `rgb(${i[0]}, ${i[1]}, ${i[2]})`;
}
var ie = [
	"uDrops[0]",
	"uDrops[1]",
	"uDrops[2]",
	"uDrops[3]"
], D = "#version 300 es\nin vec2 a;\nvoid main() { gl_Position = vec4(a, 0.0, 1.0); }\n", O = "#version 300 es\nprecision highp float;\nuniform vec2 uSize, uCenter, uHalf, uLightDir;\nuniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;\n// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom\n// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each\n// (as uRadius and uFieldRadius, which all four equal on every other glass).\nuniform vec4 uCorners, uFieldCorners;\nuniform vec3 uDrop;\n// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.\nuniform vec4 uDrops[4];\nuniform float uDropCount;\nuniform vec4 uBlob;\nuniform vec2 uBlobShape, uBlobNeck, uBlobFade;\nuniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;\nuniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;\nuniform float uLightMix, uEdgeClear;\nuniform vec3 uSurface, uColor, uBorder;\nuniform float uBorderWidth, uBorderAlpha;\n// An outline (GlassLens.outline): its colour and opacity, and its width.\nuniform vec4 uOutline;\nuniform float uOutlineWidth;\nuniform sampler2D uBack, uFront;\nuniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;\nuniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;\nuniform vec2 uRadial;\nuniform vec4 uBezel;\nuniform float uBezelShine;\nuniform vec4 uGlow;\nuniform vec2 uGlowHalo;\nuniform float uGlowBlob;\nuniform vec4 uLight;\nuniform vec4 uBlobMat;\nuniform vec4 uBlobLine;\nuniform vec4 uBlobLook;\n// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the\n// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw\n// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each\n// way, and 1 / (that x the picture's size), to find a pixel in it.\nuniform sampler2D uFrostPic;\nuniform vec4 uFrostPass;\n// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its\n// mip levels are read that many lower.\nuniform float uBackSkip;\nuniform float uCssPx;\nuniform sampler2D uAround;\nuniform vec4 uAroundBox;\nuniform float uAroundScale, uReach;\nuniform vec4 uMirror, uSeen;\nuniform vec2 uBounce;\nuniform float uFall, uSoft;\nuniform vec2 uUnder;\n// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre\n// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as\n// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint\n// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine\n// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),\n// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as\n// uMirror.z, uReach and uSoft, and how much it mirrors, × this glass's) and the light of a press,\n// uNearGlow and uNearLight (as uGlow and uLight).\n// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =\n// the bridge between them has some body: the light of a press on either fills both).\nuniform float uNearCount;\nuniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];\nuniform vec2 uNearPair[4];\n// How far the light of a press runs into the glass it reaches before it has faded (× its half height).\nuniform float uNearFade;\nout vec4 outColor;\n\n// design units -> texture uv (textures are uploaded flipped: top row at v = 1)\nvec2 toUv(vec2 d) {\n  vec2 q = d * uUnit;\n  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));\n}\nvec3 backdrop(vec2 st, float lod) {\n  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));\n  return c.rgb + (1.0 - c.a) * uSurface;\n}\n// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and\n// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.\nvec3 around(vec2 d, float spread) {\n  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));\n  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));\n  return c.rgb + (1.0 - c.a) * uSurface;\n}\n// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),\n// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a\n// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.\nvec3 frosted(vec2 p, float sigma) {\n  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);\n  vec3 sum = vec3(0.0);\n  float total = 0.0;\n  for (int i = 0; i < 32; i++) {\n    float f = float(i) + 0.5;\n    float r = sqrt(f / 32.0) * 2.5 * sigma;\n    float a = f * 2.39996323;\n    float w = exp(-0.5 * r * r / (sigma * sigma));\n    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;\n    total += w;\n  }\n  return sum / total;\n}\n// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.\nvec3 bent(vec2 p, vec2 bend, float split, float lod) {\n  return vec3(\n    backdrop(toUv(p + bend * (1.0 + split)), lod).r,\n    backdrop(toUv(p + bend), lod).g,\n    backdrop(toUv(p + bend * (1.0 - split)), lod).b);\n}\nfloat roundRect(vec2 p, vec2 b, float r) {\n  vec2 q = abs(p) - b + r;\n  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;\n}\n// The body: a rounded box with a radius of its own in each corner. (The four distances agree\n// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)\nfloat bodyRect(vec2 p, vec4 r) {\n  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));\n}\nfloat melt(float a, float b, float k) {\n  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);\n  return mix(a, b, h) - k * h * (1.0 - h);\n}\n// The glass shape: a pill body, smoothly unioned with a separating droplet.\nfloat bodyShape(vec2 p) {\n  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);\n  if (uDrop.y > 0.0) {\n    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;\n    float k = max(uDrop.z, 1e-3);\n    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);\n    body = mix(d, body, h) - k * h * (1.0 - h);\n  }\n  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.\n  for (int i = 0; i < 4; i++) {\n    if (float(i) >= uDropCount) break;\n    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));\n  }\n  return body;\n}\n// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).\nfloat blobSoft(vec2 p) {\n  float k = uBlobShape.y;\n  if (uBlobNeck.y > 0.0) {\n    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;\n    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.\n    k *= exp(0.2 - sqrt(n * n + 0.04));\n  }\n  // On a small body the bridge belongs to the side that faces the second box: towards the far\n  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.\n  if (uBlobFade.x > 0.0) {\n    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));\n    k *= mix(1.0, back, uBlobFade.x);\n  }\n  return max(k, 1e-3);\n}\n// The glass's own shape: the body, its droplet and its blob.\nfloat selfShape(vec2 p) {\n  float s = bodyShape(p);\n  if (uBlobShape.y <= 0.0) return s;\n  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));\n}\n// A glass this one melts into (COHESION): a rounded box.\nfloat nearBox(int i, vec2 p) {\n  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);\n}\n// The shape: its own, melted into every glass within reach.\nfloat shape(vec2 p) {\n  float s = selfShape(p);\n  for (int i = 0; i < 4; i++) {\n    if (float(i) >= uNearCount) break;\n    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));\n  }\n  return s;\n}\n// What casts the drop shadow: the body alone once a blob has a glass of its own.\nfloat caster(vec2 p) {\n  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);\n}\n// The body with corners at least as round as the bend is deep (see uBand in main).\nfloat field(vec2 p) {\n  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);\n  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));\n  for (int i = 0; i < 4; i++) {\n    if (float(i) >= uNearCount) break;\n    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));\n  }\n  return f;\n}\n// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).\nfloat dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }\nvec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }\nfloat height(vec2 p, float bevel) {\n  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);\n  return sqrt(1.0 - (1.0 - t) * (1.0 - t));\n}\n// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the\n// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.\nfloat radialRatio(float d) {\n  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);\n}\n// d = shape(q): the caller has it already.\nvec2 radialBend(vec2 q, float d) {\n  vec2 c = q - vec2(uBodyX, 0.0);\n  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);\n  return -c / max(length(c), 1e-4) * k * uRadial;\n}\n// Frost after the bend: every tap is bent on its own, and taps outside the glass are left\n// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.\nvec3 frostedRadial(vec2 q, float dq, float sigma) {\n  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);\n  vec3 sum = vec3(0.0);\n  float total = 0.0;\n  for (int i = 0; i < 32; i++) {\n    float f = float(i) + 0.5;\n    float r = sqrt(f / 32.0) * 2.5 * sigma;\n    float a = f * 2.39996323;\n    vec2 t = q + r * vec2(cos(a), sin(a));\n    // One shape per tap: it masks the tap and bends it.\n    float dt = shape(t);\n    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);\n    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;\n    total += w;\n  }\n  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);\n}\n// How much of the frost this deep in the glass is read from the picture (0 = worked out here).\n// Within four of the picture's texels of the rim it is worked out in full: it changes too fast\n// there for a smaller picture. The picture fades in over the inner half of that band.\nfloat frostDeep(float d) {\n  if (uFrostPass.x < 1.5) return 0.0;\n  float band = 4.0 * uFrostPass.y * uDevicePx;\n  return 1.0 - smoothstep(-band, -0.5 * band, d);\n}\nvec3 frostPicture() {\n  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;\n}\n\nvoid main() {\n  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little\n  // past the rim, so that a pixel on the rim finds its neighbours in the picture.\n  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;\n  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;\n  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;\n  vec2 px = vec2(fc.x, uSize.y - fc.y);\n  vec2 local = px / uUnit - uCenter;\n  float dist = shape(local);\n\n  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line\n  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What\n  // the look depends on is shared across the bridge: a neighbour takes r / (1 + Σ r) of it, none\n  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out\n  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.\n  float side = -1.0;\n  float share = 1.0;\n  float mine = dist;\n  float nearTotal = 1.0;\n  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);\n  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);\n  float scale = 1.0;\n  float bevel = uBevel;\n  float refract = uRefract;\n  float blurShift = uBlurShift;\n  float shadowAmount = uShadow;\n  float shadowSoft = uShadowSoft;\n  float shadowOffset = uShadowOffset;\n  float ny = local.y / uHalf.y;\n  float nx = (local.x - uBodyX) / uHalf.x;\n  float ly = local.y;\n  vec2 lightDir = uLightDir;\n  vec3 lineColor = uBorder;\n  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;\n  float lineWidth = uBorderWidth;\n  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);\n  float glowNear = 0.0;\n  float lightNear = 0.0;\n  float ownLight = 1.0;\n  if (uNearCount > 0.0) {\n    mine = selfShape(local);\n    float nearest = 1e9;\n    float sumScale = 1.0;\n    float sumBevel = uBevel;\n    float sumRefract = uRefract;\n    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);\n    vec3 sumPlace = vec3(ny, nx, ly);\n    vec2 sumDir = uLightDir;\n    vec3 sumLine = uBorder * lineAlpha;\n    float sumAlpha = lineAlpha;\n    float sumWidth = uBorderWidth * lineAlpha;\n    vec3 sumMirror = mirrorShape;\n    float apartAll = 0.0;\n    float glowJoined = 0.0;\n    float lightJoined = 0.0;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      float d = nearBox(i, local);\n      nearD[i] = d;\n      nearest = min(nearest, d);\n      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.\n      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);\n      nearT[i] = t;\n      float r = t / max(1.0 - t, 1e-4);\n      nearTotal += r;\n      vec4 n = uNear[i];\n      sumScale += r * uNearShade[i].w;\n      sumBevel += r * uNearShape[i].w;\n      sumRefract += r * uNearLook[i].x;\n      sumShadow += r * uNearShade[i].xyz;\n      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);\n      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));\n      float a = uNearLine[i].w;\n      sumLine += r * a * uNearLine[i].rgb;\n      sumAlpha += r * a;\n      sumWidth += r * a * uNearLook[i].z;\n      sumMirror += r * uNearMirror[i].xyz;\n      // The light of a press on either glass: shared like the rest while they are apart, and all of\n      // it everywhere once they are joined, so it runs on through the whole body.\n      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.\n      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));\n      float apart = r * (1.0 - join);\n      apartAll += apart;\n      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);\n      float glow = uNearGlow[i].w * exp(-dot(gd, gd));\n      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);\n      glowNear += apart * glow;\n      lightNear += apart * light;\n      glowJoined += join * glow;\n      lightJoined += join * light;\n    }\n    side = mine - nearest;\n    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);\n    // Lengths built into the look (in design units) follow the shared design unit.\n    scale = sumScale / nearTotal;\n    bevel = sumBevel / nearTotal;\n    refract = sumRefract / nearTotal;\n    blurShift = uBlurShift + log2(max(scale, 1e-3));\n    shadowAmount = sumShadow.x / nearTotal;\n    shadowSoft = sumShadow.y / nearTotal;\n    shadowOffset = sumShadow.z / nearTotal;\n    ny = sumPlace.x / nearTotal;\n    nx = sumPlace.y / nearTotal;\n    ly = sumPlace.z / nearTotal;\n    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);\n    lineAlpha = sumAlpha / nearTotal;\n    if (sumAlpha > 1e-4) {\n      lineColor = sumLine / sumAlpha;\n      lineWidth = sumWidth / sumAlpha;\n    }\n    mirrorShape = sumMirror / nearTotal;\n    glowNear = glowNear / nearTotal + glowJoined;\n    lightNear = lightNear / nearTotal + lightJoined;\n    ownLight = 1.0 - apartAll / nearTotal;\n  }\n\n  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.\n  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;\n  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)\n  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);\n  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));\n  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));\n  float border = min(min(px.x, px.y), min(uSize.x - px.x, uSize.y - px.y));\n  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);\n  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));\n\n  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for\n  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).\n  float glowAt = 0.0;\n  if (uGlow.w > 0.0) {\n    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);\n    glowAt = uGlow.w * exp(-dot(gd, gd));\n    if (uGlowHalo.x > 0.5) {\n      // Past that edge it brightens the page the same way: the page's own colour at its\n      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).\n      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);\n      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);\n      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);\n      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);\n      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);\n      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));\n    }\n  }\n\n  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas\n  // stops here, before the bevel, the bend and the light are worked out.\n  float aa = max(fwidth(dist), 1e-4);\n  float mask = 1.0 - smoothstep(-aa, aa, dist);\n  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the\n  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the\n  // one beneath draws its glass a little past the line, and the one above fades in over it, so\n  // what little the two pictures differ by (each blurs its own picture of the page) does not show\n  // as a line. cover: how much of the glass this canvas draws here.\n  float cover = 1.0;\n  if (uNearCount > 0.0) {\n    outsideCol *= share;\n    float fade = 4.0 * uCssPx;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      float s = mine - nearD[i];\n      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);\n      else cover *= smoothstep(fade, -fade, s);\n    }\n    if (cover <= 0.0 && !pre) {\n      outColor = outsideCol * (1.0 - mask);\n      return;\n    }\n  }\n  if (mask <= 0.0 && !pre) {\n    outColor = outsideCol;\n    return;\n  }\n\n  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner\n  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.\n  float lit = 1.0;\n  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));\n  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.\n  float own = (1.0 - lit) * uBlobLine.z;\n  float frostCover = mix(uFrost, uBlobMat.x, own);\n  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);\n  float bendCurve = mix(uBendCurve, uBlobMat.z, own);\n  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);\n\n  // Surface normal from the bevel height field.\n  float e = 1.25 * scale;\n  float h = height(local, bevel);\n  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;\n  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));\n  float depth = clamp(1.0 - h, 0.0, 1.0);\n  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);\n  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);\n\n  vec3 glass;\n  if (uTextured > 0.5 && uBezel.x > 0.0) {\n    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge\n    // (design units), the zoom, and how far apart the colours are read along the pull.\n    // The way in from the rim turns smoothly round each corner: that of a shape whose corners\n    // are at least as round as the bevel is wide (the field; see uFieldRadius).\n    float fd = field(local);\n    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);\n    float x = clamp(-dist / uBezel.x, 0.0, 1.0);\n    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));\n    vec2 middle = uCenter + vec2(uBodyX, 0.0);\n    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;\n    vec2 spread = way * pull * uBezel.w;\n    // (Read apart by under a fifth of a device px, the colours are one reading.)\n    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;\n    if (frostBlur > 0.0 && dist < frostReach) {\n      // Frosted: each colour gathers its own patch, where the weight of its readings lies.\n      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)\n      float deep = frostDeep(dist);\n      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);\n      if (deep < 1.0) {\n        vec3 here = split\n          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)\n          : frosted(base, frostBlur);\n        frost = mix(here, frost, deep);\n      }\n      if (pre) {\n        outColor = vec4(frost, 1.0);\n        return;\n      }\n      glass = frost;\n    } else if (split) {\n      // Seven readings along the bend: red weighted to the far end, blue to the near, green\n      // between, each as soft as the readings are apart, so the colours run into each other.\n      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);\n      vec3 a = backdrop(toUv(base + spread), wide);\n      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);\n      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);\n      vec3 d = backdrop(toUv(base), wide);\n      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);\n      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);\n      vec3 k = backdrop(toUv(base - spread), wide);\n      glass = vec3(\n        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,\n        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,\n        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);\n    } else {\n      glass = backdrop(toUv(base), 0.0);\n    }\n    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);\n  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {\n    // Radial bend, then frost: the old SVG card's rim.\n    float ratio = radialRatio(dist);\n    float sharpLod = max(uBlurShift, 0.0);\n    if (uFrostBlur > 0.0 && dist < frostReach) {\n      float deep = frostDeep(dist);\n      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);\n      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);\n      if (pre) {\n        outColor = vec4(frost, 1.0);\n        return;\n      }\n      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;\n    } else {\n      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);\n    }\n    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);\n  } else if (uTextured > 0.5) {\n    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.\n    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The\n    // bend then follows a shape whose corners are at least that round: on the real\n    // shape its direction would break along the diagonals. Mask and light keep the real shape.\n    float bendEdge = edge;\n    vec2 bendDir = dir;\n    if (uBand > 0.0) {\n      float fd = field(local);\n      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);\n      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);\n    }\n    vec2 magnified = local / (uMag * h + 1.0);\n    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);\n    float split = uDisp * 0.35 * (1.0 - own);\n    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);\n    vec2 at = uCenter + magnified;\n    if (frostBlur > 0.0 && dist < frostReach) {\n      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the\n      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.\n      float deep = frostDeep(dist);\n      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);\n      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);\n      if (pre) {\n        outColor = vec4(frost, 1.0);\n        return;\n      }\n      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;\n    } else {\n      glass = bent(at, bend, split, lod);\n    }\n    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.\n    float vivid = mix(uSaturation, uBlobLook.w, own);\n    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);\n  } else {\n    // Tinted glass: its own colour in the middle, thinning towards the rim.\n    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);\n  }\n\n  // (The frost's own pass ends here: where there is no frost, its picture is empty.)\n  if (pre) {\n    outColor = vec4(0.0);\n    return;\n  }\n\n  // Top reflection.\n  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;\n  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);\n  glass *= topDim;\n  vec3 seenThrough = glass;\n\n  // Frosted resting state: a still lens is the flat highlight colour.\n  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));\n  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the\n  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot\n  // draw what lies behind: that one keeps its own look, and the clear side meets it there.\n  float mirrorShare = 1.0;\n  if (uNearCount > 0.0) {\n    vec3 sumLook = glass;\n    float sumW = 1.0;\n    float sumMirrors = 1.0;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      bool clearNear = uNearLook[i].y > 0.5;\n      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));\n      float w = t / max(1.0 - t, 1e-4);\n      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;\n      sumLook += w * look;\n      sumW += w;\n      sumMirrors += w * uNearMirror[i].w;\n    }\n    glass = sumLook / sumW;\n    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades\n    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across\n    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.\n    mirrorShare = sumMirrors / sumW;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);\n    }\n  }\n\n  // Inner shading: just inside the rim, a wide band on the left, a deep ring.\n  float up = clamp(-dir.y, 0.0, 1.0);\n  float right = clamp(dir.x, 0.0, 1.0);\n  float left = clamp(-dir.x, 0.0, 1.0);\n  float down = clamp(dir.y, 0.0, 1.0);\n  float inner = uInner * lit;\n  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);\n  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);\n  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);\n  glass *= dim(1.0 - deepBand * left * inner * 2.0);\n  float hx = (dist + bevel * 0.45) / (bevel * 0.26);\n  float ring = exp(-hx * hx);\n  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);\n\n  // Rim light + fresnel; leans a little towards the cursor when there is one.\n  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);\n  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;\n  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));\n  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));\n  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;\n  float lightCos = dot(dir, lightDir);\n  float facing = clamp(lightCos, 0.0, 1.0);\n  float away = clamp(-lightCos, 0.0, 1.0);\n  float aimed = facing * facing * 0.9 + away * away * 0.55;\n  float lean = uLightMix * 0.4;\n  float rimDir = mix(studio, aimed, lean);\n  float front = mix(right, facing, lean);\n  float back = mix(left, away, lean);\n  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far\n  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the\n  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest\n  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,\n  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the\n  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.\n  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the\n  // look goes out (no further than the glass's shorter half): the mirror shows what differs from\n  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs\n  // from the page's surface by more than a neighbour's colour can reach in through those soft\n  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.\n  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);\n  float look = mirrorShape.y * (1.0 - into);\n  vec2 rimAt = uCenter + local - dir * dist;\n  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;\n  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;\n  float inside = min(uHalf.x, uHalf.y);\n  vec3 seen = vec3(0.0);\n  vec3 under = mirrors ? vec3(0.0) : uSurface;\n  for (int i = 0; i < 3; i++) {\n    float ahead = look * (0.4 + 0.3 * float(i));\n    vec2 at = rimAt + dir * ahead;\n    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];\n    if (mirrors) {\n      vec2 below = rimAt - dir * min(ahead, inside);\n      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];\n    }\n  }\n  vec3 lies = abs(under - uSurface);\n  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));\n  // The light is white where it lands; the far side and the bottom are lit by what bounces back\n  // from the surroundings, and take their colour (white from anything dark or grey).\n  float seenMax = max(max(seen.r, seen.g), seen.b);\n  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);\n  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);\n  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);\n  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;\n\n  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or\n  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker\n  // one dims it a little. What lies under the glass itself shows through it and is mirrored\n  // nowhere: the tint covers the glass to its edge.\n  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)\n  // much: how far what is seen differs from what is under; hue: that difference at full strength.\n  vec3 differs = (seen - under) * uSeen.w;\n  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));\n  vec3 hue = differs / max(much, 1e-4);\n  much = min(much, 1.0);\n  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.\n  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);\n  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;\n  // What it lacks of the colour under the glass is taken out of the glass; then the glass is\n  // lifted towards the neighbour's colour: dark glass mirrors it on any page.\n  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;\n  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;\n\n  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass\n  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),\n  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).\n  // Melted, the light of a press on a neighbour runs on into this side of the bridge.\n  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);\n  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);\n  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;\n  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;\n\n  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling\n  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)\n  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;\n  if (uNearCount > 0.0) white = white * ownLight + lightNear;\n  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));\n\n  // Caustic: warm light gathering inside the bottom edge.\n  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;\n\n  // Bordered body (outline buttons): a flat line just inside the edge.\n  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);\n  // An outline on the very edge, over that line: what is left of the line shows just inside it.\n  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);\n  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge\n  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the\n  // top, its echo the right side and the bottom; it fades out over the corners between and is a\n  // little wider on the two it faces.\n  if (uBezelShine > 0.0) {\n    float toLight = abs(dir.x + dir.y);\n    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));\n    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));\n  }\n  // ...and the line of a blob with its own glass, in its own shade.\n  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);\n  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);\n  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.\n  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);\n  outColor = fg + col * (1.0 - fg.a);\n}\n";
function ae() {
	let a = document.createElement("canvas"), o = a.getContext("webgl2", {
		alpha: !0,
		premultipliedAlpha: !0,
		antialias: !1
	});
	if (!o) return null;
	let c = (e, t) => {
		let n = o.createShader(e);
		return n ? (o.shaderSource(n, t), o.compileShader(n), n) : null;
	}, f = c(o.VERTEX_SHADER, D), m = c(o.FRAGMENT_SHADER, O), h = o.createProgram();
	if (!f || !m || !h) return null;
	if (o.attachShader(h, f), o.attachShader(h, m), o.linkProgram(h), !o.getProgramParameter(h, o.LINK_STATUS)) {
		for (let e of [f, m]) o.getShaderParameter(e, o.COMPILE_STATUS) || console.warn("[liquid-glass] shader failed to compile", o.getShaderInfoLog(e));
		return null;
	}
	o.useProgram(h), o.bindBuffer(o.ARRAY_BUFFER, o.createBuffer()), o.bufferData(o.ARRAY_BUFFER, new Float32Array([
		-1,
		-1,
		3,
		-1,
		-1,
		3
	]), o.STATIC_DRAW);
	let g = o.getAttribLocation(h, "a");
	o.enableVertexAttribArray(g), o.vertexAttribPointer(g, 2, o.FLOAT, !1, 0, 0);
	let _ = () => {
		let e = document.createElement("canvas");
		return {
			canvas: e,
			ctx: e.getContext("2d")
		};
	}, y = (e) => {
		o.texParameteri(o.TEXTURE_2D, o.TEXTURE_WRAP_S, o.CLAMP_TO_EDGE), o.texParameteri(o.TEXTURE_2D, o.TEXTURE_WRAP_T, o.CLAMP_TO_EDGE), o.texParameteri(o.TEXTURE_2D, o.TEXTURE_MAG_FILTER, o.LINEAR), o.texParameteri(o.TEXTURE_2D, o.TEXTURE_MIN_FILTER, e ? o.LINEAR_MIPMAP_LINEAR : o.LINEAR);
	}, b = (e) => {
		let t = o.createTexture();
		return o.bindTexture(o.TEXTURE_2D, t), o.texImage2D(o.TEXTURE_2D, 0, o.RGBA, 1, 1, 0, o.RGBA, o.UNSIGNED_BYTE, /* @__PURE__ */ new Uint8Array(4)), y(e), e && o.generateMipmap(o.TEXTURE_2D), t;
	}, x = _(), ee = (e, t, n, r) => {
		let i = t.width, a = t.height;
		if (!e.tex || e.w !== i || e.h !== a ? (e.tex && o.deleteTexture(e.tex), e.tex = o.createTexture(), o.bindTexture(o.TEXTURE_2D, e.tex), y(n), o.texStorage2D(o.TEXTURE_2D, n ? Math.floor(Math.log2(Math.max(i, a))) + 1 : 1, o.RGBA8, i, a), e.w = i, e.h = a, r = null) : o.bindTexture(o.TEXTURE_2D, e.tex), r && x.ctx) {
			let e = Math.min(i, Math.max(x.canvas.width, r.w)), n = Math.min(a, Math.max(x.canvas.height, r.h));
			(x.canvas.width !== e || x.canvas.height !== n) && (x.canvas.width = e, x.canvas.height = n), r = {
				x: Math.min(r.x, i - e),
				y: Math.min(r.y, a - n),
				w: e,
				h: n
			};
			let s = x.ctx;
			s.globalCompositeOperation = "copy", s.imageSmoothingEnabled = !1, s.drawImage(t, r.x, r.y, r.w, r.h, 0, 0, r.w, r.h), o.texSubImage2D(o.TEXTURE_2D, 0, r.x, a - r.y - r.h, o.RGBA, o.UNSIGNED_BYTE, x.canvas);
		} else r = null, o.texSubImage2D(o.TEXTURE_2D, 0, 0, 0, o.RGBA, o.UNSIGNED_BYTE, t);
		return n && o.generateMipmap(o.TEXTURE_2D), r ?? null;
	}, te = _(), ne = _();
	if (!te.ctx || !ne.ctx) return null;
	let T = /* @__PURE__ */ new Map(), E = 0, re = (e, t) => {
		let n = _();
		return n.canvas.width = e, n.canvas.height = t, n;
	}, ae = (e, t, n, r) => {
		let i = `${e}x${t}|${n}x${r}`, a = T.get(i);
		if (!a) {
			if (T.size >= 12) {
				let e = "", t = 1e400;
				for (let [n, r] of T) r.used < t && ([e, t] = [n, r.used]);
				let n = T.get(e);
				for (let e of n ? [n.back, n.front] : []) e && (e.canvas.width = e.canvas.height = 0);
				T.delete(e);
			}
			T.set(i, a = {
				back: re(e, t),
				front: null,
				used: 0
			});
		}
		return n && !a.front && (a.front = re(n, r)), a.used = ++E, a;
	}, k = { most: 2 }, se = (e, t) => {
		let n = e.refraction;
		if (!n || e.blob?.material || C(n.blurMix ?? 1) < 1) return 0;
		let r = Math.max(0, n.blur ?? 0) * Math.min(1, Math.max(.05, e.tune?.frostEdge ?? 1)) * t;
		return r > 0 ? C(Math.floor(Math.log2(r * .8) - .5), 0, k.most) : 0;
	}, ce = /* @__PURE__ */ new Map(), le = _();
	if (!le.ctx) return null;
	let ue = [], A = /* @__PURE__ */ new Map(), j = .5, de = !1, fe = !1, pe = {
		back: b(!0),
		front: b(!1)
	};
	o.activeTexture(o.TEXTURE3), o.bindTexture(o.TEXTURE_2D, pe.front), o.activeTexture(o.TEXTURE0), o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL, !0), o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), o.uniform1i(o.getUniformLocation(h, "uBack"), 0), o.uniform1i(o.getUniformLocation(h, "uFront"), 1), o.uniform1i(o.getUniformLocation(h, "uAround"), 2);
	let me = {
		area: 15e4,
		sigma: 5,
		texel: 2.5,
		most: 3
	};
	o.uniform1i(o.getUniformLocation(h, "uFrostPic"), 3);
	let he = o.getUniformLocation(h, "uFrostPass"), ge = 0, M = {
		tex: null,
		fbo: null,
		w: 0,
		h: 0,
		broken: !1
	}, _e = (e, t) => {
		if (M.broken) return !1;
		if (M.tex && M.w >= e && M.h >= t) return !0;
		let n = Math.max(M.w, e), r = Math.max(M.h, t);
		return M.tex && o.deleteTexture(M.tex), M.tex = o.createTexture(), o.activeTexture(o.TEXTURE3), o.bindTexture(o.TEXTURE_2D, M.tex), y(!1), o.texStorage2D(o.TEXTURE_2D, 1, o.RGBA8, n, r), M.fbo ??= o.createFramebuffer(), o.bindFramebuffer(o.FRAMEBUFFER, M.fbo), o.framebufferTexture2D(o.FRAMEBUFFER, o.COLOR_ATTACHMENT0, o.TEXTURE_2D, M.tex, 0), M.broken = o.checkFramebufferStatus(o.FRAMEBUFFER) !== o.FRAMEBUFFER_COMPLETE, o.bindFramebuffer(o.FRAMEBUFFER, null), M.w = n, M.h = r, !M.broken;
	}, ve = /* @__PURE__ */ new Map(), ye = (e) => (ve.has(e) || ve.set(e, o.getUniformLocation(h, e)), ve.get(e) ?? null), N = [], be = [], xe = [], P = (e, t, n, r, i) => {
		be.push(e), xe.push(n === void 0 ? 1 : r === void 0 ? 2 : i === void 0 ? 3 : 4), N.push(t, n ?? 0, r ?? 0, i ?? 0);
	}, Se = /* @__PURE__ */ new Map(), Ce = () => {
		for (let e = 0; e < be.length; e++) {
			let t = e * 4, n = N[t], r = N[t + 1], i = N[t + 2], a = N[t + 3], s = Se.get(be[e]);
			if (s && s[0] === n && s[1] === r && s[2] === i && s[3] === a) continue;
			s ? [s[0], s[1], s[2], s[3]] = [
				n,
				r,
				i,
				a
			] : Se.set(be[e], s = [
				n,
				r,
				i,
				a
			]);
			let c = ye(be[e]);
			xe[e] === 1 ? o.uniform1f(c, n) : xe[e] === 2 ? o.uniform2f(c, n, r) : xe[e] === 3 ? o.uniform3f(c, n, r, i) : o.uniform4f(c, n, r, i, a);
		}
	}, we = /* @__PURE__ */ new WeakMap(), F = /* @__PURE__ */ new Set(), Te = window.matchMedia("(prefers-reduced-motion: reduce)"), I = !1, L = document.createElement("canvas");
	L.width = L.height = 1;
	let R = L.getContext("2d", { willReadFrequently: !0 }), z = /^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i, Ee = /* @__PURE__ */ new Map(), De = (e) => {
		if (!R) return [
			1,
			1,
			1,
			1
		];
		let t = z.test(e) && !/currentcolor/i.test(e), n = t ? Ee.get(e) : void 0;
		if (n) return [
			n[0],
			n[1],
			n[2],
			n[3]
		];
		let r = document.createElement("span");
		r.style.color = e, document.body.appendChild(r);
		let i = getComputedStyle(r).color;
		r.remove(), R.clearRect(0, 0, 1, 1), R.fillStyle = i, R.fillRect(0, 0, 1, 1);
		let [a, o, s, c] = R.getImageData(0, 0, 1, 1).data;
		return t && (Ee.size > 400 && Ee.clear(), Ee.set(e, [
			a / 255,
			o / 255,
			s / 255,
			c / 255
		])), [
			a / 255,
			o / 255,
			s / 255,
			c / 255
		];
	}, B = {
		x: 0,
		y: 0,
		active: !1,
		moved: !1,
		mix: 0
	}, V = {
		x: 0,
		y: 0,
		over: null,
		id: -1
	}, H = /* @__PURE__ */ new Map(), Oe = !1, U = (e) => e.canvas.parentElement, ke = (e) => !!e.blob && Math.abs(V.x - (e.sx - e.bodyX + e.blob.x)) <= e.blob.hx && Math.abs(V.y - (e.sy + e.blob.y)) <= e.blob.hy, Ae = (e, t) => {
		if ((Math.abs(V.x - t.sx) > t.hx || Math.abs(V.y - t.sy) > t.hy) && !ke(t)) return !1;
		if (t.free) return !0;
		let n = U(e);
		return !!n && V.over instanceof Node && n.contains(V.over) && !n.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]");
	}, je = (e) => {
		let t = U(e);
		for (let [n, r] of H) {
			let i = U(n);
			if (n !== e && !r.free && n.visible && t && i && i !== t && t.contains(i) && Ae(n, r)) return !1;
		}
		return !0;
	}, Me = (t, n, r) => {
		let i = H.get(t);
		if (!i) return !1;
		let a = i.press || i.key, o = s.on && a ? s.press : 0;
		if (r) {
			let e = i.glow.x !== o;
			return i.glow.x = o, i.glow.v = 0, e;
		}
		return e(i.glow, o, a ? {
			omega: 2 * Math.PI / Math.max(s.rise, .01),
			zeta: C(1 - s.riseBounce, .05, 1)
		} : {
			omega: 2 * Math.PI / Math.max(s.fade, .01),
			zeta: 1
		}, n);
	}, Ne = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])", W = /* @__PURE__ */ new Map(), G = (e, n = !1) => {
		if (n) return {
			...G(e),
			...i
		};
		if (e <= 0) return t;
		if (e >= 1) return r;
		let a = { ...t };
		for (let n of Object.keys(a)) a[n] = S(t[n], r[n], e);
		return a;
	}, K = (e, t, n, r, i, a = !1, o = !1) => {
		let s = U(e);
		if (!s) return null;
		let c = W.get(e);
		c || W.set(e, c = {
			glow: {
				x: 0,
				v: 0
			},
			spread: {
				x: 0,
				v: 0
			},
			x: 0,
			y: 0,
			hold: 0,
			level: 0,
			small: 0,
			height: 0,
			by: -1,
			key: !1,
			choice: !1,
			halo: !1,
			brief: !1
		});
		let l = s.getBoundingClientRect();
		c.glow.x < .08 && (c.spread.x = c.spread.v = 0), c.x = t === void 0 ? 0 : C(t - (l.left + l.width / 2), -l.width / 2, l.width / 2), c.y = n === void 0 ? 0 : C(n - (l.top + l.height / 2), -l.height / 2, l.height / 2), c.choice = !!r, c.halo = a, c.brief = o, c.height = (r ?? i ?? s).offsetHeight, c.small = r ? 0 : 1 - w(2, 2.4, (i ?? s).offsetWidth / Math.max(c.height, 1));
		let u = G(c.small, c.brief);
		return c.level = Math.min(Math.max(c.glow.x, 0) + (r ? u.select : 1), u.stack), c.hold = u.hold, $(), c;
	}, q = (t, n, r) => {
		let i = W.get(t);
		if (!i) return !1;
		if (r) {
			let e = i.glow.x !== 0;
			return i.glow.x = i.glow.v = i.spread.x = i.spread.v = i.hold = 0, e;
		}
		let a = i.by !== -1 || i.key || i.hold > 0, o = i.hold > 0;
		i.hold = Math.max(0, i.hold - n);
		let s = G(i.small, i.brief), c = e(i.glow, a ? i.level : 0, {
			omega: a ? s.riseSpeed : s.fadeSpeed,
			zeta: 1
		}, n), l = e(i.spread, a || i.glow.x > .004 ? 1 : 0, {
			omega: s.spreadSpeed,
			zeta: 1
		}, n);
		return o || c || l && i.glow.x > .004;
	}, Pe = (e) => {
		let t = W.get(e);
		if (!t || t.glow.x <= .004) return;
		let n = G(t.small, t.brief), r = Math.max(.5, e.grow ?? 1), i = C(t.spread.x), a = t.choice ? n.selectReach + n.selectSpread * i : n.reach + n.spread * i;
		return {
			x: t.x / r,
			y: t.y / r,
			r: t.height * a,
			amount: Math.max(0, t.glow.x) * n.amount,
			blob: 1,
			halo: t.halo ? {
				around: "body",
				amount: n.halo
			} : void 0
		};
	}, J = /* @__PURE__ */ new Map(), Y = (e) => {
		let t = J.get(e);
		return t || J.set(e, t = {
			x: {
				x: 0,
				v: 0
			},
			y: {
				x: 0,
				v: 0
			},
			by: null,
			driftX: 0,
			driftY: 0,
			own: null,
			moved: "",
			scaled: ""
		}), t;
	}, Fe = (e, t) => {
		let n = e.getBoundingClientRect();
		return {
			x: n.left + n.width / 2 - t.x.x,
			y: n.top + n.height / 2 - t.y.x
		};
	}, Ie = (e, t) => {
		t.by = null, e.held = !1;
	}, X = (t, n, r) => {
		let i = J.get(t);
		if (!i && t.grow === void 0) return !1;
		let a = U(t);
		if (!a) return !1;
		let o = i ?? Y(t);
		o.by && (t.pull !== !0 || !l.on) && Ie(t, o);
		let s = 1, c = 1, u = !1;
		if (r) o.x.x = o.x.v = o.y.x = o.y.v = o.driftX = o.driftY = 0;
		else if (o.by || o.x.x !== 0 || o.y.x !== 0 || o.x.v !== 0 || o.y.v !== 0 || o.driftX !== 0 || o.driftY !== 0) {
			let t = Math.max(a.offsetWidth, 1), r = Math.max(a.offsetHeight, 1), i = Math.max(t, r), d = i <= l.smallUntil, f = 0, p = 0, m = o.by;
			if (m) {
				let e = Fe(a, o), s = d ? m.nowX - m.x - (e.x - m.cx) : m.nowX - C(m.nowX, e.x - t / 2, e.x + t / 2), c = d ? m.nowY - m.y - (e.y - m.cy) : m.nowY - C(m.nowY, e.y - r / 2, e.y + r / 2), u = d ? l.smallReach + l.smallReachPerPx * i : Math.min(l.reachMax, l.reach + l.reachPerPx * i);
				f = v(s, u, l.resistance), p = v(c, u, l.resistance), n > 0 && (o.driftX += ((e.x - m.lastX) / n - o.driftX) * Math.min(1, n * l.driftIn), o.driftY += ((e.y - m.lastY) / n - o.driftY) * Math.min(1, n * l.driftIn)), m.lastX = e.x, m.lastY = e.y;
			} else o.driftX = Math.abs(o.driftX) < 1 ? 0 : o.driftX * Math.exp(-n * l.driftOut), o.driftY = Math.abs(o.driftY) < 1 ? 0 : o.driftY * Math.exp(-n * l.driftOut);
			let h = m ? {
				omega: 2 * Math.PI / (l.follow + l.followPerPx * m.size),
				zeta: 1
			} : {
				omega: 2 * Math.PI / l.release,
				zeta: 1 - l.releaseBounce
			}, g = e(o.x, f, h, n), _ = e(o.y, p, h, n), y = d ? l.smallStretchMax : l.stretchMax, b = (e, t, n) => Math.min(y, l.stretch * Math.abs(e.x) / t + l.stretchPerSpeed * Math.abs(e.v) + l.stretchPerDrift * Math.abs(n)), x = b(o.x, t, o.driftX), S = b(o.y, r, o.driftY);
			s = (1 + x) / Math.sqrt(1 + S), c = (1 + S) / Math.sqrt(1 + x), u = !!m || g || _ || o.driftX !== 0 || o.driftY !== 0;
		}
		let d = Math.abs(o.x.x) > .01 || Math.abs(o.y.x) > .01, f = `${o.x.x.toFixed(3)}px`, p = `${o.y.x.toFixed(3)}px`, m = d ? o.own ? `calc(${o.own[0]} + ${f}) calc(${o.own[1] ?? "0px"} + ${p})` : `${f} ${p}` : "", h = t.grow ?? 1, g = Math.abs(s - 1) < 1e-4 && Math.abs(c - 1) < 1e-4, _ = g ? h === 1 ? "" : h.toFixed(4) : `${(h * s).toFixed(5)} ${(h * c).toFixed(5)}`;
		(m !== o.moved || _ !== o.scaled) && (u = !0), m !== o.moved && (a.style.translate = o.moved = m), _ !== o.scaled && (a.style.scale = o.scaled = _);
		let y = t.pulled ??= {
			x: 0,
			y: 0,
			sx: 1,
			sy: 1
		};
		return y.x = d ? o.x.x : 0, y.y = d ? o.y.x : 0, y.sx = g ? 1 : s, y.sy = g ? 1 : c, u;
	}, Le = (e) => {
		let t = B.x - e.screenX, n = B.y - e.screenY, r = Math.hypot(t, n), i = e.cursorLight ? B.mix : 0;
		return {
			aim: i > 0 && r > .5 ? Math.round(360 / Math.PI * Math.atan2(n, t)) * Math.PI / 360 : -Math.PI / 2,
			mix: i
		};
	}, Re = (e, t) => {
		let n = s.on && t.pointerLight !== !1 ? C(e.glow.x) : 0;
		if (n <= 0) return null;
		let r = .2126 * t.surface[0] + .7152 * t.surface[1] + .0722 * t.surface[2], i = e.onBlob && e.blob ? Math.max(e.blob.hx, e.blob.hy) : Math.max(t.hx, t.hy), a = C(s.size * 2 * i, s.sizeMin, Math.max(s.sizeMin, s.sizeMax));
		return [
			e.x,
			e.y,
			a,
			n * C(S(s.strengthDark, s.strength, w(.25, .6, r)))
		];
	}, ze = Array.from({ length: 4 }, (e, t) => [
		"uNear",
		"uNearShape",
		"uNearTint",
		"uNearLine",
		"uNearLook",
		"uNearShade",
		"uNearMirror",
		"uNearGlow",
		"uNearLight"
	].map((e) => `${e}[${t}]`)), Be = Array.from({ length: 4 }, (e, t) => `uNearPair[${t}]`), Ve = ze[0].length * 4 + 2, He = (e) => e.refraction ? e.strength * Math.max(0, e.tune?.mirror ?? 1) * C((1 - e.refraction.frost) / .4) : 0, Ue = (e) => {
		let t = e.reflection ? C(e.reflection.height * n.reach, n.reachMin, Math.max(n.reachMin, n.reachMax)) : 0;
		return {
			deep: Math.max(.01, n.depth) * Math.max(1, Math.min(e.hx, e.hy, t || 1e400)),
			reach: He(e) > 0 && e.reflection ? t : 0,
			soft: Math.max(0, n.soft) * t
		};
	}, Z = /* @__PURE__ */ new Map(), Q = /* @__PURE__ */ new Set(), We = !1, Ge = (e, t) => {
		let n = U(e);
		if (!n || !t || t.width < 2 || t.height < 2) return null;
		let r = t.scale && t.scale > 0 ? t.scale : 1, i = Math.max(0, Math.min(t.radius, t.hx - .5, t.hy - .5)), a = t.refraction ? (t.band ?? 0) * t.unit : 0;
		return {
			v: e,
			m: t,
			host: n,
			g: r,
			sx: t.screenX,
			sy: t.screenY,
			x: t.screenX + t.bodyX * r,
			y: t.screenY,
			hx: Math.max(t.hx, .5 * t.unit) * r,
			hy: Math.max(t.hy, .5 * t.unit) * r,
			r: i * r,
			fr: Math.min(Math.max(i, a), Math.max(0, Math.min(t.hx, t.hy) - .5)) * r,
			rest: 120 * t.unit * r,
			du: t.unit * r
		};
	}, Ke = (e, t, n, r, i) => {
		let a = 1 / e.du, o = t.m, s = o.refraction, c = o.border ? Math.max(0, o.borderWidth ?? 1) : 0, l = o.border ?? o.color;
		i.push((t.x - e.sx) * a, (t.y - e.sy) * a, t.hx * a, t.hy * a), i.push(t.r * a, t.fr * a, Math.max(n * a, .001), Math.max(o.bevel, 2) * t.du * a), i.push(o.color[0], o.color[1], o.color[2], s ? C(s.frost) : 0), i.push(l[0], l[1], l[2], c > 0 ? C(o.borderAlpha ?? 1) : 0), i.push((s?.refract ?? 0) * t.du * a, +!!s, c * t.g * a, Le(o).aim), i.push(o.shadow * o.strength, o.shadowSoftness * t.du * a, o.shadowOffset * t.du * a, t.du * a);
		let u = Ue(o), d = He(e.m);
		i.push(u.deep * t.g * a, u.reach * t.g * a, u.soft * t.g * a, d > 0 ? He(o) / d : 0);
		let f = o.glow ?? Pe(t.v);
		f ? i.push((t.sx + f.x * t.g - e.sx) * a, (t.sy + f.y * t.g - e.sy) * a, f.r * t.g * a, Math.max(0, f.amount)) : i.push(0, 0, 1, 0);
		let p = H.get(t.v), m = p ? Re(p, o) : null;
		m ? i.push((t.sx + m[0] * t.g - e.sx) * a, (t.sy + m[1] * t.g - e.sy) * a, m[2] * t.g * a, m[3]) : i.push(0, 0, 1, 0), i.push(e.host.compareDocumentPosition(t.host) & Node.DOCUMENT_POSITION_FOLLOWING ? 1 : 0, r);
	}, qe = (e) => {
		let t = [], n = /* @__PURE__ */ new Set();
		for (let r of F) {
			if (r.button !== !0 || !r.visible) continue;
			n.add(r);
			let i = e.get(r);
			i === void 0 && e.set(r, i = r.lens(!1));
			let a = Ge(r, i);
			a && t.push(a);
		}
		Q = n;
		let r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
		for (let e of t) {
			let n = [];
			for (let r of t) {
				if (r === e || e.host.contains(r.host) || r.host.contains(e.host)) continue;
				let t = d(Math.min(e.rest, r.rest));
				if (t <= 0) continue;
				let i = Math.max(Math.abs(r.x - e.x) - e.hx - r.hx, Math.abs(r.y - e.y) - e.hy - r.hy), a = t * (1 - w(.5, 1, i / t));
				a > .05 && n.push({
					b: r,
					gap: i,
					k: a,
					join: (1 - w(t / 4, t / 2, i)) * C(u.light)
				});
			}
			n.sort((e, t) => e.gap - t.gap);
			let o = [], s = [];
			for (let { b: t, k: r, join: i } of n.slice(0, 4)) Ke(e, t, r, i, o), s.push(t.host);
			let c = Z.get(e.v);
			((c?.length ?? 0) !== o.length || o.some((e, t) => e !== c[t])) && r.add(e.v), o.length ? (Z.set(e.v, o), a.add(e.v)) : Z.delete(e.v);
			let l = e.v.near ?? [];
			(l.length !== s.length || s.some((e) => !l.includes(e))) && (e.v.near = s.length ? s : void 0, i.add(e.v));
		}
		for (let e of [...Z.keys()]) a.has(e) || (Z.delete(e), r.add(e));
		return {
			changed: r,
			regrouped: i
		};
	}, Je = {
		grain: 32,
		most: .85
	}, Ye = (e, t, n, r, i, a) => {
		let o = t.refraction;
		if (!o?.part || a || (o.blur ?? 0) > 0 || (o.radial ?? 0) > 0 || o.bezel && o.bezel.depth > 0 || o.magnify <= -1 || t.blob || t.droplet && t.droplet.r > 0 || t.droplets?.length || e.button === !0 && u.on && Z.get(e)?.length) return null;
		let s = t.unit, c = o.magnify >= 0 ? 1 : 1 / (1 + o.magnify), l = Math.max(t.hx, s / 2) + 2, d = Math.max(t.hy, s / 2) + 2, f = Math.abs(o.refract) * (1 + .35 * Math.abs(o.dispersion)) * s, p = Math.max(o.blurCenter, o.blurEdge) + Math.log2(Math.max(s * n / 2.27, .001)), m = 2 ** (Math.ceil(Math.max(p, 0)) + 2) + 4, h = (e, t, r) => {
			let i = Math.max(0, Math.floor(C(e * n, 0, r) - m)), a = Math.min(r, Math.ceil(C(t * n, 0, r) + m)), o = Math.min(r, Math.ceil((a - i) / Je.grain) * Je.grain);
			return [Math.max(0, Math.min(i, r - o)), o];
		}, [g, _] = h(t.cx + Math.min(0, c * (t.bodyX - l)) - f, t.cx + Math.max(0, c * (t.bodyX + l)) + f, r), [v, y] = h(t.cy - c * d - f, t.cy + c * d + f, i);
		return _ * y < Je.most * r * i ? {
			x: g,
			y: v,
			w: _,
			h: y
		} : null;
	}, Xe = (e, t) => !e || !!t && e.x <= t.x && e.y <= t.y && e.x + e.w >= t.x + t.w && e.y + e.h >= t.y + t.h, Ze = {
		pad: 3,
		most: .85
	}, Qe = (e, t, n, r, i, a) => {
		if (i || a || e.blob || e.droplet && e.droplet.r > 0 || e.droplets?.length) return null;
		let o = e.unit, s = Math.max(e.hx / o, .5), c = Math.max(e.hy / o, .5), l = s, u = c, d = c;
		if (e.shadow * e.strength > 0) {
			let t = e.shadowSoftness, n = e.shadowOffset;
			if (!(t > 0) || !Number.isFinite(n)) return null;
			l = s + 1.5 * t, u = c + Math.max(0, t - n, 1.5 * t - 1.6 * n), d = c + Math.max(0, t + n, 1.5 * t + 1.6 * n);
		}
		let f = o * t, p = (e.cx + e.bodyX) / o, m = e.cy / o, h = Math.max(0, Math.floor((p - l) * f) - Ze.pad), g = Math.min(n, Math.ceil((p + l) * f) + Ze.pad), _ = Math.max(0, Math.floor((m - u) * f) - Ze.pad), v = Math.min(r, Math.ceil((m + d) * f) + Ze.pad);
		return g > h && v > _ && (g - h) * (v - _) < Ze.most * n * r ? {
			x: h,
			y: _,
			w: g - h,
			h: v - _
		} : null;
	}, $e = (e, t, r, i) => {
		let c = i === void 0 ? e.lens(t) : i, l = we.get(e);
		if (l || we.set(e, l = {
			sent: [],
			box: ""
		}), !c || c.width < 2 || c.height < 2) {
			e.ctx.clearRect(0, 0, e.canvas.width, e.canvas.height), l.sent.length = 0;
			return;
		}
		let d = `${c.left}|${c.top}|${c.width}|${c.height}`;
		if (d !== l.box) {
			l.box = d;
			let t = e.canvas.style;
			t.left = `${c.left}px`, t.top = `${c.top}px`, t.width = `${c.width}px`, t.height = `${c.height}px`;
		}
		let f = Math.min(window.devicePixelRatio || 1, 2), p = Math.max(2, Math.round(c.width * f)), m = Math.max(2, Math.round(c.height * f));
		(e.canvas.width !== p || e.canvas.height !== m) && (e.canvas.width = p, e.canvas.height = m, l.sent.length = 0);
		let h = c.unit, g = c.refraction, _ = !0, v, y, b = !!g && g.paint.length > 1, x = se(c, f), S = g?.part ? Ye(e, c, f, p, m, x) : null;
		if (g) {
			v = ce.get(e), v || ce.set(e, v = {
				back: {
					tex: null,
					w: 0,
					h: 0
				},
				front: {
					tex: null,
					w: 0,
					h: 0
				},
				w: 0,
				h: 0,
				skip: 0,
				at: 0,
				held: null
			});
			let t = performance.now(), n = v.w === p && v.h === m && v.skip === x, i = Xe(v.held, S);
			if (_ = !r && n && i && t - v.at < 120, !_) {
				let e = x ? Math.max(2, Math.ceil(p / 2 ** x)) : p, r = x ? Math.max(2, Math.ceil(m / 2 ** x)) : m, a = ae(e, r, b ? p : 0, b ? m : 0);
				a.back.ctx.setTransform(1, 0, 0, 1, 0, 0), a.back.ctx.clearRect(0, 0, e, r), x ? a.back.ctx.setTransform(e / c.width, 0, 0, r / c.height, 0, 0) : a.back.ctx.setTransform(f, 0, 0, f, 0, 0), b && a.front && (a.front.ctx.setTransform(1, 0, 0, 1, 0, 0), a.front.ctx.clearRect(0, 0, p, m), a.front.ctx.setTransform(f, 0, 0, f, 0, 0)), _ = g.paint(a.back.ctx, (a.front ?? ne).ctx) === !1 && n && i, _ || (y = a, v.w = p, v.h = m, v.skip = x, v.at = t);
			}
		}
		N.length = be.length = xe.length = 0;
		let w = g ? C((1 - g.frost) / .4) : 0, te = c.strength * Math.max(0, c.tune?.mirror ?? 1) * w, T = te > .001 ? c.reflection : void 0;
		if (t && c.reflection && !T) {
			let t = A.get(e);
			t && (t.due = !0);
		}
		let E;
		if (T) {
			let i = A.get(e);
			i || A.set(e, i = {
				pic: {
					tex: null,
					w: 0,
					h: 0
				},
				w: 0,
				h: 0,
				at: 0,
				left: 0,
				top: 0,
				reach: 0,
				due: !0,
				timer: 0,
				busy: !1
			});
			let a = i, o = C(T.height * n.reach, n.reachMin, Math.max(n.reachMin, n.reachMax)), s = Math.max(2, Math.ceil((c.width + 2 * o) * j)), l = Math.max(2, Math.ceil((c.height + 2 * o) * j)), u = performance.now();
			if ((t || T.live && r || i.w !== s || i.h !== l || i.reach !== o) && (i.due = !0), i.due && i.w && de && !T.live && u - i.at < 2e3) i.busy = !0;
			else if (i.due && i.w && u - i.at < 400) i.timer || (i.timer = window.setTimeout(() => {
				a.timer = 0, A.get(e) === a && (e.repaint = !0, $());
			}, 400 - (u - i.at)));
			else if (i.due) {
				i.due = !1, (le.canvas.width !== s || le.canvas.height !== l) && (le.canvas.width = s, le.canvas.height = l);
				let e = le.ctx;
				e.setTransform(1, 0, 0, 1, 0, 0), e.clearRect(0, 0, s, l), e.setTransform(j, 0, 0, j, o * j, o * j), T.paint(e, o), E = i, i.w = s, i.h = l, i.at = u, i.left = c.left, i.top = c.top, i.reach = o, ue.push(i), _ = !1;
			}
			P("uAroundBox", (i.left - c.left - i.reach) / h, (i.top - c.top - i.reach) / h, i.w / j / h, i.h / j / h), P("uAroundScale", j * h), P("uReach", o / h);
		} else P("uAroundBox", 0, 0, 1, 1), P("uAroundScale", 1), P("uReach", 0);
		P("uTextured", +!!g), P("uRefract", g?.refract ?? 0), P("uMag", g?.magnify ?? 0), P("uDisp", g?.dispersion ?? 0), P("uBlurCenter", g?.blurCenter ?? 0), P("uBlurEdge", g?.blurEdge ?? 0), P("uBlurShift", Math.log2(Math.max(h * f / 2.27, .001))), P("uFrost", g?.frost ?? 0), P("uBackSkip", x), P("uFrostBlur", Math.max(0, g?.blur ?? 0) / h), P("uFrostMix", C(g?.blurMix ?? 1));
		let re = Math.max(0, g?.radial ?? 0);
		P("uRadial", re * window.innerWidth / h, re * window.innerHeight / h);
		let D = g?.bezel && g.bezel.depth > 0 ? g.bezel : void 0;
		P("uBezel", D ? D.depth / h : 0, D ? D.bend / h : 0, D ? C(D.zoom ?? 1, .25, 8) : 1, D ? Math.max(0, D.split ?? 0) : 0), P("uBezelShine", D ? C(D.shine ?? 0) : 0), P("uCssPx", 1 / h), P("uSize", p, m), P("uUnit", h * f), P("uDevicePx", 1 / (h * f)), P("uCenter", c.cx / h, c.cy / h), P("uHalf", Math.max(c.hx / h, .5), Math.max(c.hy / h, .5));
		let O = Math.max(0, Math.min(c.radius, c.hx - .5, c.hy - .5) / h);
		P("uRadius", O);
		let oe = g ? D ? D.depth / h : c.band ?? 0 : 0;
		P("uBand", oe);
		let k = (e) => Math.min(Math.max(e, oe), Math.max(0, (Math.min(c.hx, c.hy) - .5) / h));
		P("uFieldRadius", k(O));
		let [fe, ve, ye, Se] = c.corners ? c.corners.map((e) => Math.max(0, Math.min(e, c.hx - .5, c.hy - .5) / h)) : [
			O,
			O,
			O,
			O
		];
		P("uCorners", fe, ve, ye, Se), P("uFieldCorners", k(fe), k(ve), k(ye), k(Se)), P("uBodyX", c.bodyX / h), P("uDrop", (c.droplet?.x ?? 0) / h, (c.droplet?.r ?? 0) / h, (c.droplet?.k ?? 0) / h);
		let F = c.droplets, Te = F ? Math.min(ie.length, F.length) : 0;
		P("uDropCount", Te);
		for (let e = 0; e < Te; e++) P(ie[e], F[e].x / h, F[e].y / h, F[e].r / h, F[e].k / h);
		let I = c.blob;
		P("uBlob", (I?.x ?? 0) / h, (I?.y ?? 0) / h, (I?.hx ?? 0) / h, (I?.hy ?? 0) / h), P("uBlobShape", (I?.r ?? 0) / h, (I?.k ?? 0) / h), P("uBlobNeck", (I?.neck?.x ?? 0) / h, (I?.neck?.w ?? 0) / h), P("uBlobFade", I?.fade?.amount ?? 0, I?.fade?.reach ?? .5);
		let L = I?.material;
		P("uBlobMat", C(L?.frost ?? 0), Math.max(0, L?.blur ?? 0) / h, Math.max(.05, L?.bendCurve ?? 1.6), .35 * Math.max(.05, L?.bendDepth ?? 1)), P("uBlobLine", Math.max(0, L?.borderWidth ?? 0) / h, C(L?.borderAlpha ?? 0), +!!L, C(L?.borderShade ?? 1));
		let R = L?.color ?? c.color;
		P("uBlobLook", R[0], R[1], R[2], Math.max(0, L?.saturation ?? c.tune?.saturation ?? 1)), P("uBevel", Math.max(c.bevel, 2));
		let z = c.tune ?? {};
		P("uRim", .55 * c.strength * (z.rim ?? 1)), P("uCaustic", .08 * c.strength * (z.caustic ?? 1)), P("uInner", .1 * c.strength * (z.inner ?? 1)), P("uTopRefl", .3 * c.strength * (z.reflection ?? 1)), P("uTopBase", .02 * c.strength * (z.reflection ?? 1)), P("uRimWidth", Math.max(.05, z.rimWidth ?? 1)), P("uFresnel", .02 * (z.fresnel ?? 1));
		let Ee = c.reflection ? C(c.reflection.height * n.reach, n.reachMin, Math.max(n.reachMin, n.reachMax)) : 0, De = Math.max(.01, n.depth) * Math.max(1, Math.min(c.hx, c.hy, Ee || 1e400)) / h;
		P("uMirror", C(n.line) * te, n.band * te, De, C(n.dim)), P("uSoft", Math.max(0, n.soft) * Ee / h);
		let B = Math.max(n.near + n.mid + n.far, .001);
		P("uSeen", n.near / B, n.mid / B, n.far / B, Math.max(0, n.gain)), P("uBounce", Math.max(0, n.bounce), C(n.tint) * w), P("uFall", Math.max(.05, n.fall)), P("uUnder", Math.max(0, n.under), Math.max(n.under + .001, n.underFull)), P("uBendCurve", Math.max(.05, z.bendCurve ?? 1.6)), P("uEdgeBand", .35 * Math.max(.05, z.bendDepth ?? 1)), P("uSaturation", Math.max(0, z.saturation ?? 1)), P("uFrostEdge", Math.max(.05, z.frostEdge ?? 1)), P("uShadow", c.shadow * c.strength), P("uShadowSoft", c.shadowSoftness), P("uShadowOffset", c.shadowOffset), P("uShadowFlush", +!!c.shadowFlush), P("uSurface", ...c.surface), P("uColor", ...c.color), P("uEdgeClear", c.edgeClear), P("uBorder", ...c.border ?? c.color);
		let Me = c.outline && c.outline.alpha > 0 ? Math.max(0, c.outline.width) : 0;
		P("uBorderWidth", c.border ? (Math.max(0, c.borderWidth ?? 1) + Me) / h : 0), P("uOutline", ...c.outline?.color ?? c.color, Me ? C(c.outline.alpha) : 0), P("uOutlineWidth", Me / h), P("uBorderAlpha", C(c.borderAlpha ?? 1));
		let { aim: Ne, mix: W } = Le(c);
		P("uLightDir", Math.cos(Ne), Math.sin(Ne)), P("uLightMix", W);
		let G = c.glow ?? Pe(e);
		P("uGlow", (G?.x ?? 0) / h, (G?.y ?? 0) / h, (G?.r ?? 0) / h, Math.max(0, G?.amount ?? 0)), P("uGlowHalo", G?.halo ? G.halo.around === "blob" && I ? 2 : 1 : 0, C(G?.halo?.amount ?? 0)), P("uGlowBlob", C(G?.blob ?? 1));
		let K = H.get(e), q = c.lightOf && c.lightOf !== e ? H.get(c.lightOf) : void 0;
		if (q) K = {
			...q,
			x: q.x + q.sx - q.bodyX - c.screenX,
			y: q.y + q.sy - c.screenY
		};
		else if (s.on && c.pointerLight !== !1) {
			if (!K) {
				let t = U(e);
				K = {
					glow: {
						x: 0,
						v: 0
					},
					x: 0,
					y: 0,
					press: !1,
					key: !1,
					free: !!t && getComputedStyle(t).pointerEvents === "none",
					sx: 0,
					sy: 0,
					hx: 0,
					hy: 0,
					bodyX: 0,
					blob: null,
					onBlob: !1
				}, H.set(e, K);
			}
			K.sx = c.screenX + c.bodyX, K.sy = c.screenY, K.hx = c.hx, K.hy = c.hy, K.bodyX = c.bodyX, K.blob = I ? {
				x: I.x,
				y: I.y,
				hx: I.hx,
				hy: I.hy
			} : null;
			let t = K.press || V.id !== -1 && Ae(e, K) && je(e);
			t !== K.press && (Oe = !0, t && (K.x = V.x - c.screenX, K.y = V.y - c.screenY, K.onBlob = ke(K) && (Math.abs(V.x - K.sx) > K.hx || Math.abs(V.y - K.sy) > K.hy))), K.press = t;
		}
		let J = K ? Re(K, c) : null;
		J ? P("uLight", J[0] / h, J[1] / h, J[2] / h, J[3]) : P("uLight", 0, 0, 1, 0);
		let Y = e.button === !0 && u.on ? Z.get(e) : void 0, Fe = Y ? Math.min(4, Y.length / Ve) : 0;
		P("uNearCount", Fe), Fe && P("uNearFade", Math.max(.01, u.lightFade));
		for (let e = 0; e < Fe; e++) {
			let t = ze[e];
			for (let n = 0; n < t.length; n++) {
				let r = e * Ve + n * 4;
				P(t[n], Y[r], Y[r + 1], Y[r + 2], Y[r + 3]);
			}
			P(Be[e], Y[e * Ve + Ve - 2], Y[e * Ve + Ve - 1]);
		}
		if (_ && l.sent.length === N.length && N.every((e, t) => e === l.sent[t])) return;
		l.sent = N.slice(), (a.width < p || a.height < m) && (a.width = Math.max(a.width, p), a.height = Math.max(a.height, m)), o.viewport(0, 0, p, m), o.activeTexture(o.TEXTURE0), v && y ? v.held = ee(v.back, y.back.canvas, !0, S) : o.bindTexture(o.TEXTURE_2D, v?.back.tex ?? pe.back), o.activeTexture(o.TEXTURE1), v && y?.front && b ? ee(v.front, y.front.canvas, !1) : o.bindTexture(o.TEXTURE_2D, b && v?.front.tex || pe.front), o.activeTexture(o.TEXTURE2), E ? ee(E.pic, le.canvas, !0) : o.bindTexture(o.TEXTURE_2D, T && A.get(e)?.pic.tex || pe.back), Ce();
		let Ie = g && !I?.material ? Math.max(0, g.blur ?? 0) * Math.min(1, Math.max(.05, z.frostEdge ?? 1)) * f : 0, X = Ie >= me.sigma && 4 * c.hx * c.hy * f * f >= me.area ? Math.min(me.most, Math.floor(Ie / me.texel)) : 0, He = X >= 2 ? Math.ceil(p / X) + 1 : 0, Ue = X >= 2 ? Math.ceil(m / X) + 1 : 0;
		if (X >= 2 && _e(He, Ue)) {
			let e = 1 / (X * M.w), t = 1 / (X * M.h);
			o.activeTexture(o.TEXTURE3), o.bindTexture(o.TEXTURE_2D, pe.front), o.bindFramebuffer(o.FRAMEBUFFER, M.fbo), o.invalidateFramebuffer(o.FRAMEBUFFER, [o.COLOR_ATTACHMENT0]), o.viewport(0, 0, He, Ue), o.uniform4f(he, 1, X, e, t), o.drawArrays(o.TRIANGLES, 0, 3), o.bindFramebuffer(o.FRAMEBUFFER, null), o.viewport(0, 0, p, m), o.bindTexture(o.TEXTURE_2D, M.tex), o.uniform4f(he, 2, X, e, t), ge = 2;
		} else ge &&= (o.uniform4f(he, 0, 1, 0, 0), 0);
		let Q = Qe(c, f, p, m, Fe, !!G?.halo);
		Q && (o.enable(o.SCISSOR_TEST), o.scissor(Q.x, m - Q.y - Q.h, Q.w, Q.h)), o.drawArrays(o.TRIANGLES, 0, 3), e.ctx.clearRect(0, 0, p, m), Q ? (o.disable(o.SCISSOR_TEST), e.ctx.drawImage(a, Q.x, a.height - m + Q.y, Q.w, Q.h, Q.x, Q.y, Q.w, Q.h)) : e.ctx.drawImage(a, 0, a.height - m, p, m, 0, 0, p, m), e.drawn?.();
	}, et = /* @__PURE__ */ new Set(), tt = (e) => {
		let t = !1;
		for (let n of [...et]) n(e) ? t = !0 : et.delete(n);
		return t;
	}, nt = !1, rt = 0, it = (e) => {
		let t = rt ? Math.min((e - rt) / 1e3, 1 / 30) : 1 / 60;
		rt = e, nt = tt(t), nt ? requestAnimationFrame(it) : rt = 0;
	}, at = () => {
		!nt && et.size && (nt = !0, requestAnimationFrame(it));
	}, ot = 0, st = 0, ct = (e) => {
		if (ot = 0, I) return;
		let t = st ? Math.min((e - st) / 1e3, 1 / 30) : 1 / 60;
		st = e;
		let n = Te.matches, r = B.active && !n ? 1 : 0, i = B.mix;
		B.mix += (r - B.mix) * Math.min(1, t * 6), Math.abs(B.mix - r) < .002 && (B.mix = r);
		let a = B.moved || B.mix !== i;
		B.moved = !1;
		let o = B.mix !== r;
		de = fe || o, tt(t) && (o = de = !0);
		let s = u.on;
		if (!s && Z.size) {
			for (let e of Z.keys()) e.near = void 0, e.dirty = !0;
			Z.clear();
		}
		let c = [], l = We;
		We = !1;
		for (let e of F) {
			let r = e.step(t, n), i = X(e, t, n), u = r || i, d = Me(e, t, n), f = q(e, t, n), p = d || f;
			(u || p) && (o = de = !0);
			let m = s && e.button === !0;
			if (m && e.visible !== Q.has(e) && (l = !0), !e.visible) continue;
			let h = e.repaint === !0;
			if (u || p || e.dirty || h || a) {
				let t = e.dirty;
				e.dirty = !1, e.repaint = !1, m ? c.push({
					v: e,
					refresh: t,
					repaint: u || t || h
				}) : $e(e, t, u || t || h);
			}
		}
		if (s && (c.length || l)) {
			let e = /* @__PURE__ */ new Map();
			for (let t of c) e.set(t.v, t.v.lens(t.refresh));
			let { changed: t, regrouped: n } = qe(e);
			for (let t of c) $e(t.v, t.refresh, t.repaint || n.has(t.v), e.get(t.v));
			for (let r of t) r.visible && !c.some((e) => e.v === r) && $e(r, !1, n.has(r), e.get(r));
		}
		if (Oe && (o = !0), Oe = !1, o) for (let e of ue) e.busy = !0;
		if (ue.length = 0, fe = o, o) $();
		else {
			ot || (st = 0);
			let e = !1;
			for (let [t, n] of A) n.busy && (n.busy = !1, n.due = !0, n.at = 0, t.repaint = !0, e = !0);
			e && $();
		}
	}, $ = () => {
		!ot && !I && (ot = requestAnimationFrame(ct));
	}, lt = () => {
		for (let e of F) e.dirty = !0;
		$();
	};
	window.addEventListener("pointermove", (e) => {
		e.pointerType === "mouse" && (B.x = e.clientX, B.y = e.clientY, B.active = !0, B.moved = !0, $());
	}, { passive: !0 }), document.documentElement.addEventListener("pointerleave", () => {
		B.active = !1, B.moved = !0, $();
	}), window.addEventListener("pointerdown", (e) => {
		if (!l.on || e.button !== 0 || Te.matches || !(e.target instanceof Node) || p.has(e)) return;
		let t = null, n = null;
		for (let r of F) {
			let i = U(r);
			if (r.pull === !0 && i && i.contains(e.target) && !i.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]")) {
				if (J.get(r)?.by) return;
				(!n || n.contains(i)) && (t = r, n = i);
			}
		}
		if (!t || !n) return;
		let r = Y(t);
		if (!r.moved) {
			let e = getComputedStyle(n).translate;
			r.own = !e || e === "none" ? null : e.split(" ");
		}
		let i = Fe(n, r);
		r.by = {
			id: e.pointerId,
			x: e.clientX,
			y: e.clientY,
			nowX: e.clientX,
			nowY: e.clientY,
			cx: i.x,
			cy: i.y,
			lastX: i.x,
			lastY: i.y,
			size: Math.max(n.offsetWidth, n.offsetHeight)
		}, r.driftX = r.driftY = 0, t.held = !0, $();
	}, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointermove", (e) => {
		for (let t of J.values()) t.by?.id === e.pointerId && (t.by.nowX = e.clientX, t.by.nowY = e.clientY, $());
	}, {
		passive: !0,
		capture: !0
	});
	let ut = (e) => {
		for (let [t, n] of J) n.by?.id === e.pointerId && (Ie(t, n), $());
	};
	window.addEventListener("pointerup", ut, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointercancel", ut, {
		passive: !0,
		capture: !0
	});
	let dt = () => {
		B.moved = !0, $();
	};
	window.addEventListener("pointermove", (e) => {
		s.on && e.pointerId === V.id && (V.x = e.clientX, V.y = e.clientY, V.over = e.target, dt());
	}, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointerdown", (e) => {
		s.on && e.button === 0 && !p.has(e) && (V.x = e.clientX, V.y = e.clientY, V.over = e.target, V.id = e.pointerId, dt());
	}, {
		passive: !0,
		capture: !0
	});
	let ft = (e) => {
		if (e.pointerId === V.id) {
			V.id = -1;
			for (let e of H.values()) e.press = !1;
			dt();
		}
	};
	window.addEventListener("pointerup", ft, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointercancel", ft, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointerdown", (e) => {
		if (e.button !== 0 || p.has(e) || !(e.target instanceof Node)) return;
		let t = e.target instanceof Element ? e.target.closest(Ne) : null, n = t && !t.matches("[data-disabled], [aria-disabled=\"true\"]") ? t : null, r = null, i = null;
		for (let t of F) {
			let a = U(t);
			a && !a.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]") && ((t.button === !0 ? !(t.pressArea ?? a).contains(e.target) : !n || t.choices === !1 || !t.visible || !a.contains(n)) || (!i || i.contains(a)) && (r = t, i = a));
		}
		let a = r && K(r, e.clientX, e.clientY, r.button === !0 ? void 0 : n ?? void 0);
		a && (a.by = e.pointerId);
	}, {
		passive: !0,
		capture: !0
	});
	let pt = (e) => {
		for (let t of W.values()) t.by === e.pointerId && (t.by = -1, $());
	};
	window.addEventListener("pointerup", pt, {
		passive: !0,
		capture: !0
	}), window.addEventListener("pointercancel", pt, {
		passive: !0,
		capture: !0
	});
	let mt = (e) => {
		if (e.key !== " " && e.key !== "Enter") return;
		let t = e.type === "keydown";
		if (t && e.repeat) return;
		if (!t) {
			for (let e of W.values()) e.key = !1;
			return $();
		}
		let n = document.activeElement;
		if (!n) return;
		let r = n.closest(Ne), i = r && !r.matches("[data-disabled], [aria-disabled=\"true\"]") ? r : null, a = null, o = null;
		for (let e of F) {
			let t = U(e);
			if (t && !t.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]")) {
				if (e.button === !0) {
					if (!n.contains(e.canvas)) continue;
					let t = K(e);
					t && (t.key = !0);
				} else i && e.choices !== !1 && e.visible && t.contains(i) && (!o || o.contains(t)) && (a = e, o = t);
			}
		}
		if (a && i) {
			let e = i.getBoundingClientRect(), t = K(a, e.left + e.width / 2, e.top + e.height / 2, i);
			t && (t.key = !0);
		}
		$();
	};
	window.addEventListener("keydown", mt, !0), window.addEventListener("keyup", mt, !0), window.addEventListener("focusout", () => {
		for (let e of W.values()) e.key = !1;
		$();
	}, !0);
	let ht = (e) => {
		if (e.key !== " " && e.key !== "Enter") return;
		let t = e.type === "keydown";
		if (t && (!s.on || e.repeat)) return;
		let n = document.activeElement;
		for (let [e, r] of H) {
			let i = t && !r.free && !!n && n.contains(e.canvas);
			i && !r.key && !r.press && (r.x = r.bodyX, r.y = 0), r.key = i;
		}
		$();
	};
	return window.addEventListener("keydown", ht, !0), window.addEventListener("keyup", ht, !0), window.addEventListener("focusout", () => {
		for (let e of H.values()) e.key = !1;
		$();
	}, !0), new MutationObserver(lt).observe(document.documentElement, {
		attributes: !0,
		attributeFilter: [
			"class",
			"data-theme",
			"style"
		]
	}), new MutationObserver(lt).observe(document.body, {
		attributes: !0,
		attributeFilter: ["data-theme"],
		subtree: !0
	}), window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", lt), window.addEventListener("resize", lt, { passive: !0 }), a.addEventListener("webglcontextlost", () => {
		I = !0;
		for (let e of F) e.lost(), e.ctx.clearRect(0, 0, e.canvas.width, e.canvas.height);
		for (let [e, t] of J) {
			let n = U(e);
			e.held = !1, n && t.moved && (n.style.translate = ""), n && t.scaled && (n.style.scale = "");
		}
		J.clear(), at(), oe = void 0;
	}), {
		add: (e) => {
			F.add(e), We = !0, $();
		},
		remove: (e) => {
			F.delete(e), H.delete(e), W.delete(e), e.button === !0 && (We = !0, $()), Z.delete(e), Q.delete(e), e.near = void 0;
			let t = J.get(e);
			if (t) {
				J.delete(e), e.held = !1;
				let n = U(e);
				n && t.moved && (n.style.translate = ""), n && t.scaled && (n.style.scale = "");
			}
			let n = A.get(e);
			n && (A.delete(e), clearTimeout(n.timer), o.deleteTexture(n.pic.tex));
			let r = ce.get(e);
			r && (ce.delete(e), o.deleteTexture(r.back.tex), o.deleteTexture(r.front.tex));
		},
		wake: $,
		light: (e, t) => {
			e.button === !0 || t?.press ? K(e, void 0, void 0, void 0, t?.on, t?.press === !0 && e.button !== !0, t?.brief) : K(e, void 0, void 0, t?.on ?? U(e) ?? void 0, void 0, !1, t?.brief);
		},
		lit: (e) => (W.get(e)?.glow.x ?? 0) > .004 || (H.get(e)?.glow.x ?? 0) > .004,
		drive: (e) => (et.add(e), I ? at() : $(), () => void et.delete(e)),
		resolveColor: De
	};
}
var oe;
function k() {
	return typeof window > "u" ? null : (oe === void 0 && (oe = ae()), oe);
}
export { e as C, w as S, g as T, k as _, p as a, te as b, b as c, l as d, m as f, d as g, C as h, y as i, a as l, _ as m, t as n, s as o, c as p, r, x as s, f as t, o as u, S as v, re as w, v as x, ee as y };
