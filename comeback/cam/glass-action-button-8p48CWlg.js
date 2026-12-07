import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { n as t, t as n } from "./jsx-runtime-CeLZwjoV.js";
import { t as r } from "./react-dom-DiS7T4DR.js";
import { n as i } from "./glass-layer-D60hmvUW.js";
import { sweepFrom as a, sweepPage as o } from "./glass-sweep-DK0crzR9.js";
// src/components/liquid-glass/glass-action-button.tsx
var s = /* @__PURE__ */ e(t(), 1), c = r(), l = n(), u = {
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
function T({ children: e, onAction: t, onActionError: n, pendingLabel: r, successLabel: _, errorLabel: x, resetAfter: T = 0, resetKey: E, icon: D, sweep: O = !1, material: k = "clear", size: A = "md", tint: j, disabled: M = !1, className: N = "", type: P = "button", ...F }) {
	let I = u[A], [L, R] = (0, s.useState)("idle"), [z, B] = (0, s.useState)(!1), [V, H] = (0, s.useState)(!1), [U, W] = (0, s.useState)(), [G, K] = (0, s.useState)(0), q = (0, s.useRef)(null), J = (0, s.useRef)(!0), Y = L === "pending" ? r ?? e : L === "success" ? _ ?? e : z ? x ?? e : e;
	(0, s.useEffect)(() => {
		let e = q.current;
		if (!e) return;
		let t = new ResizeObserver(() => W(e.offsetWidth));
		return t.observe(e), () => t.disconnect();
	}, []), (0, s.useEffect)(() => (J.current = !0, () => {
		J.current = !1;
	}), []), (0, s.useEffect)(() => {
		if (L !== "success" || !T) return;
		let e = setTimeout(() => R("idle"), T);
		return () => clearTimeout(e);
	}, [L, T]);
	let X = (0, s.useRef)(0), Z = (0, s.useRef)(E);
	(0, s.useEffect)(() => {
		Object.is(Z.current, E) || (Z.current = E, X.current++, R("idle"), B(!1));
	}, [E]);
	let ee = (e) => {
		if (L !== "idle" || M) return;
		let r = ++X.current, i = () => J.current && r === X.current;
		H(!0), B(!1), R("pending");
		let s = new Promise((e) => e(t())), l = () => {
			i() && (R("success"), K((e) => e + 1));
		}, u = (e) => {
			i() && (R("idle"), B(!0)), n?.(e);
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
	}, Q = V ? { "data-glass-in": "" } : {}, $ = typeof Y == "string", te = V ? $ ? f.duration + f.gap * Math.max(0, Array.from(Y).length - 1) : p : 0, ne = Math.max(te, V ? m : 0) + h;
	return /* @__PURE__ */ (0, l.jsxs)("button", {
		type: P,
		"data-glass-host": "",
		"data-glass-tempo": "quick",
		"data-state": L,
		"aria-busy": L === "pending",
		"aria-disabled": L !== "idle" || void 0,
		disabled: M,
		onClick: (e) => ee(e.currentTarget),
		style: { paddingRight: I.merged },
		className: `inline-flex shrink-0 cursor-pointer items-center rounded-full font-semibold whitespace-nowrap outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-default ${I.host} ${d[k]} ${N}`,
		...F,
		children: [
			/* @__PURE__ */ (0, l.jsx)(i, {
				material: k,
				tint: j,
				droplet: L === "idle" ? "apart" : "merged",
				pulse: G,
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
					width: U,
					...v,
					...y
				},
				children: [/* @__PURE__ */ (0, l.jsx)("span", {
					ref: q,
					className: "invisible absolute",
					children: Y
				}), $ ? /* @__PURE__ */ (0, l.jsx)("span", { children: Array.from(Y, (e, t) => /* @__PURE__ */ (0, l.jsx)("span", {
					...V ? { "data-glass-letter": "" } : {},
					style: { "--glass-c": t },
					children: e
				}, t)) }, L) : /* @__PURE__ */ (0, l.jsx)("span", {
					...Q,
					children: Y
				}, L)]
			}),
			/* @__PURE__ */ (0, l.jsx)("span", {
				"aria-hidden": !0,
				className: `shrink-0 transition-[width] ${b}`,
				style: { width: L === "idle" ? I.apart - I.merged : 0 }
			}),
			L === "idle" && /* @__PURE__ */ (0, l.jsx)("span", {
				"aria-hidden": !0,
				"data-glass-fallback": "",
				className: "pointer-events-none absolute inset-y-2 w-px bg-current opacity-20",
				style: { right: I.cap }
			}),
			/* @__PURE__ */ (0, l.jsx)("span", {
				"aria-hidden": !0,
				"data-glass-drop": "",
				className: `pointer-events-none absolute top-0 right-0 flex items-center justify-center transition-[translate] [&_svg]:shrink-0 ${b} ${I.drop}`,
				style: {
					...y,
					translate: L === "idle" ? void 0 : "-3px"
				},
				children: /* @__PURE__ */ (0, l.jsx)("span", {
					className: "flex",
					...Q,
					children: L === "pending" ? /* @__PURE__ */ (0, l.jsx)(C, {}) : L === "success" ? /* @__PURE__ */ (0, l.jsx)(w, {}) : D ?? /* @__PURE__ */ (0, l.jsx)(S, {})
				}, L)
			}),
			/* @__PURE__ */ (0, l.jsx)("span", {
				className: "sr-only",
				children: e
			}),
			/* @__PURE__ */ (0, l.jsx)("span", {
				role: "status",
				className: "sr-only",
				children: L === "pending" ? r ?? "" : L === "success" ? _ ?? "" : z ? x ?? "" : ""
			})
		]
	});
}
export { T as GlassActionButton, T as default };
