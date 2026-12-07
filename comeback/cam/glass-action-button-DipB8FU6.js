import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { n as t, t as n } from "./jsx-runtime-CeLZwjoV.js";
import { n as r, s as i } from "./glass-layer-Cm8-kkmL.js";
import { sweepFrom as a, sweepPage as o } from "./glass-sweep-DK0crzR9.js";
// src/components/liquid-glass/glass-action-button.tsx
var s = /* @__PURE__ */ e(t(), 1), c = i(), l = n(), u = {
	sm: {
		host: "h-8 pl-4 text-[13px]",
		drop: "size-8 [&_svg]:size-3.5",
		apart: 52,
		merged: 30,
		cap: 32
	},
	md: {
		host: "h-10 pl-5 text-sm",
		drop: "size-10 [&_svg]:size-4",
		apart: 65,
		merged: 36,
		cap: 40
	},
	lg: {
		host: "h-12 pl-6 text-[15px]",
		drop: "size-12 [&_svg]:size-[18px]",
		apart: 78,
		merged: 42,
		cap: 48
	}
}, d = {
	clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
	tinted: ""
}, f = {
	duration: .25,
	gap: .01
}, p = .25, m = .54, h = .6, g = "\n@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}\n[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}\n@keyframes glass-fade{from{opacity:0}}\n@media (prefers-reduced-motion:reduce){[data-glass-letter]{animation:glass-fade .15s ease-out both}}\n", _ = (e) => `linear-gradient(${e},transparent,#000 8px,#000 calc(100% - 8px),transparent)`, v = {
	maskImage: `${_("to right")},${_("to bottom")}`,
	maskComposite: "intersect",
	WebkitMaskImage: `${_("to right")},${_("to bottom")}`,
	WebkitMaskComposite: "source-in"
}, y = { scale: "var(--glass-bend, 1)" }, b = "duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none", x = {
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	"aria-hidden": !0
}, S = () => /* @__PURE__ */ (0, l.jsxs)("svg", {
	...x,
	strokeWidth: "2",
	children: [/* @__PURE__ */ (0, l.jsx)("path", { d: "M4 12h14" }), /* @__PURE__ */ (0, l.jsx)("path", { d: "m11 5 7 7-7 7" })]
}), C = () => /* @__PURE__ */ (0, l.jsx)("svg", {
	...x,
	strokeWidth: "2.5",
	"data-glass-spin": "",
	children: /* @__PURE__ */ (0, l.jsx)("path", { d: "M21 12a9 9 0 1 1-6.22-8.56" })
}), w = () => /* @__PURE__ */ (0, l.jsx)("svg", {
	...x,
	strokeWidth: "2.5",
	children: /* @__PURE__ */ (0, l.jsx)("path", {
		"data-glass-draw": "",
		d: "M4.5 12.75l6 6 9-13.5"
	})
});
function T({ children: e, onAction: t, onActionError: n, pendingLabel: i, successLabel: _, errorLabel: x, resetAfter: T = 0, resetKey: E, icon: D, sweep: O = !1, material: k = "clear", size: A = "md", tint: j, disabled: M = !1, className: N = "", type: ee = "button", ...P }) {
	let F = u[A], [I, L] = (0, s.useState)("idle"), [R, z] = (0, s.useState)(!1), [B, V] = (0, s.useState)(!1), [H, U] = (0, s.useState)(), [W, G] = (0, s.useState)(0), K = (0, s.useRef)(null), q = (0, s.useRef)(!0), J = I === "pending" ? i ?? e : I === "success" ? _ ?? e : R ? x ?? e : e;
	(0, s.useEffect)(() => {
		let e = K.current;
		if (!e) return;
		let t = new ResizeObserver(() => U(e.offsetWidth));
		return t.observe(e), () => t.disconnect();
	}, []), (0, s.useEffect)(() => (q.current = !0, () => {
		q.current = !1;
	}), []), (0, s.useEffect)(() => {
		if (I !== "success" || !T) return;
		let e = setTimeout(() => L("idle"), T);
		return () => clearTimeout(e);
	}, [I, T]);
	let Y = (0, s.useRef)(0), X = (0, s.useRef)(E);
	(0, s.useEffect)(() => {
		Object.is(X.current, E) || (X.current = E, Y.current++, L("idle"), z(!1));
	}, [E]);
	let Z = (e) => {
		if (I !== "idle" || M) return;
		let r = ++Y.current, i = () => q.current && r === Y.current;
		V(!0), z(!1), L("pending");
		let s = new Promise((e) => e(t())), l = () => {
			i() && (L("success"), G((e) => e + 1));
		}, u = (e) => {
			i() && (L("idle"), z(!0)), n?.(e);
		}, d = O === !0 ? {} : O || null;
		if (!d) return void s.then(l, u);
		let f = () => {
			let e;
			return (0, c.flushSync)(() => {
				l(), e = d.change?.();
			}), e;
		}, p = a(e, d.from);
		k === "clear" && (p.under = null), o({
			...p,
			colors: d.colors,
			tune: d.tune,
			work: s,
			change: f
		}) ? s.catch(u) : s.then(f, u);
	}, Q = B ? { "data-glass-in": "" } : {}, $ = typeof J == "string", te = B ? $ ? f.duration + f.gap * Math.max(0, Array.from(J).length - 1) : p : 0, ne = Math.max(te, B ? m : 0) + h;
	return /* @__PURE__ */ (0, l.jsxs)("button", {
		type: ee,
		"data-glass-host": "",
		"data-glass-tempo": "quick",
		"data-state": I,
		"aria-busy": I === "pending",
		"aria-disabled": I !== "idle" || void 0,
		disabled: M,
		onClick: (e) => Z(e.currentTarget),
		style: { paddingRight: F.merged },
		className: `inline-flex shrink-0 cursor-pointer items-center rounded-full font-semibold whitespace-nowrap outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-default ${F.host} ${d[k]} ${N}`,
		...P,
		children: [
			/* @__PURE__ */ (0, l.jsx)(r, {
				material: k,
				tint: j,
				droplet: I === "idle" ? "apart" : "merged",
				pulse: W,
				pulseHold: ne
			}),
			/* @__PURE__ */ (0, l.jsx)("style", {
				href: "liquid-glass-letters",
				precedence: "default",
				children: g
			}),
			/* @__PURE__ */ (0, l.jsxs)("span", {
				"aria-hidden": !0,
				className: `relative -m-4 box-content inline-flex overflow-hidden p-4 transition-[width] ${b}`,
				style: {
					width: H,
					...v,
					...y
				},
				children: [/* @__PURE__ */ (0, l.jsx)("span", {
					ref: K,
					className: "invisible absolute",
					children: J
				}), $ ? /* @__PURE__ */ (0, l.jsx)("span", { children: Array.from(J, (e, t) => /* @__PURE__ */ (0, l.jsx)("span", {
					...B ? { "data-glass-letter": "" } : {},
					style: { "--glass-c": t },
					children: e
				}, t)) }, I) : /* @__PURE__ */ (0, l.jsx)("span", {
					...Q,
					children: J
				}, I)]
			}),
			/* @__PURE__ */ (0, l.jsx)("span", {
				"aria-hidden": !0,
				className: `shrink-0 transition-[width] ${b}`,
				style: { width: I === "idle" ? F.apart - F.merged : 0 }
			}),
			I === "idle" && /* @__PURE__ */ (0, l.jsx)("span", {
				"aria-hidden": !0,
				"data-glass-fallback": "",
				className: "pointer-events-none absolute inset-y-2 w-px bg-current opacity-20",
				style: { right: F.cap }
			}),
			/* @__PURE__ */ (0, l.jsx)("span", {
				"aria-hidden": !0,
				"data-glass-drop": "",
				className: `pointer-events-none absolute top-0 right-0 flex items-center justify-center transition-[translate] [&_svg]:shrink-0 ${b} ${F.drop}`,
				style: {
					...y,
					translate: I === "idle" ? void 0 : "-3px"
				},
				children: /* @__PURE__ */ (0, l.jsx)("span", {
					className: "flex",
					...Q,
					children: I === "pending" ? /* @__PURE__ */ (0, l.jsx)(C, {}) : I === "success" ? /* @__PURE__ */ (0, l.jsx)(w, {}) : D ?? /* @__PURE__ */ (0, l.jsx)(S, {})
				}, I)
			}),
			/* @__PURE__ */ (0, l.jsx)("span", {
				className: "sr-only",
				children: e
			}),
			/* @__PURE__ */ (0, l.jsx)("span", {
				role: "status",
				className: "sr-only",
				children: I === "pending" ? i ?? "" : I === "success" ? _ ?? "" : R ? x ?? "" : ""
			})
		]
	});
}
export { T as GlassActionButton, T as default };
