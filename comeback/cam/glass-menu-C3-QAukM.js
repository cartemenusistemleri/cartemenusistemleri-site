import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { a as t, c as n, d as r, f as i, h as a, i as o, l as s, m as c, n as l, o as u, p as d, r as f, s as p, t as m, u as h } from "./menu-BPXhwDiX.js";
import { n as g, t as _ } from "./jsx-runtime-CeLZwjoV.js";
import { t as v } from "./glass-card-BHpu7D67.js";
import { c as y, n as b, o as x, r as S, t as C } from "./glass-popup-_iZbIfPc.js";
// src/components/liquid-glass/glass-menu.tsx
var w = /* @__PURE__ */ e(g(), 1), T = _(), E = "relative flex h-10 cursor-pointer items-center gap-2.5 rounded-2xl px-3.5 font-medium whitespace-nowrap outline-none select-none data-[disabled]:cursor-not-allowed data-[highlighted]:bg-current/10 [&_svg]:size-4 [&_svg]:shrink-0", D = "min-w-44 rounded-3xl p-1.5 text-[15px] text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900", O = {
	"aria-hidden": !0,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round"
};
function k({ children: e, tempo: t, ...n }) {
	let r = y({
		opening: "grow",
		tempo: t
	});
	return /* @__PURE__ */ (0, T.jsx)(m, {
		...n,
		children: /* @__PURE__ */ (0, T.jsx)(b.Provider, {
			value: r,
			children: e
		})
	});
}
function A({ children: e, asChild: t = !1, className: n = "", ...r }) {
	let i = (0, w.useContext)(b);
	return t || !i ? /* @__PURE__ */ (0, T.jsx)(a, {
		render: w.Children.only(e),
		...r
	}) : /* @__PURE__ */ (0, T.jsxs)(a, {
		"data-glass-host": "",
		className: `inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/10 bg-white/60 px-5 text-[15px] font-medium whitespace-nowrap text-neutral-900 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 [&_svg]:size-4 [&_svg]:shrink-0 ${n}`,
		...r,
		children: [i && /* @__PURE__ */ (0, T.jsx)(C, { popup: i }), /* @__PURE__ */ (0, T.jsx)("span", {
			className: "inline-flex items-center gap-[inherit]",
			children: e
		})]
	});
}
function j({ children: e, className: t = "", side: n = "bottom", align: r = "start", sideOffset: i = 8, ...a }) {
	let o = (0, w.useContext)(b);
	return /* @__PURE__ */ (0, T.jsxs)(f, {
		"data-glass-popup": "",
		"data-glass-skip": "",
		side: n,
		align: r,
		sideOffset: i,
		className: `group/glass ${D} ${t}`,
		...a,
		children: [o && /* @__PURE__ */ (0, T.jsx)(S, { popup: o }), /* @__PURE__ */ (0, T.jsx)(b.Provider, {
			value: null,
			children: /* @__PURE__ */ (0, T.jsx)("div", {
				"data-glass-list": "",
				className: "flex flex-col",
				children: e
			})
		})]
	});
}
function M({ className: e = "", ...t }) {
	return /* @__PURE__ */ (0, T.jsx)(u, {
		className: `${E} data-[destructive]:text-red-600 group-data-[glass-tone=dark]/glass:data-[destructive]:text-red-400 ${e}`,
		...t
	});
}
function N({ children: e, className: t = "", ...n }) {
	return /* @__PURE__ */ (0, T.jsxs)(l, {
		"data-glass-item": "",
		className: `${E} ${t}`,
		...n,
		children: [e, /* @__PURE__ */ (0, T.jsx)(p, {
			className: "ml-auto pl-4",
			children: /* @__PURE__ */ (0, T.jsx)("svg", {
				...O,
				strokeWidth: 2.4,
				children: /* @__PURE__ */ (0, T.jsx)("path", { d: "M5 12.5l4.5 4.5L19 7.5" })
			})
		})]
	});
}
function P({ className: e = "", ...t }) {
	return /* @__PURE__ */ (0, T.jsx)(n, {
		className: `flex flex-col ${e}`,
		...t
	});
}
function F({ children: e, className: t = "", ...n }) {
	return /* @__PURE__ */ (0, T.jsxs)(s, {
		"data-glass-item": "",
		className: `${E} ${t}`,
		...n,
		children: [e, /* @__PURE__ */ (0, T.jsx)(p, {
			className: "ml-auto pl-4",
			children: /* @__PURE__ */ (0, T.jsx)("span", {
				"aria-hidden": !0,
				className: "block size-2 rounded-full bg-current"
			})
		})]
	});
}
function I({ className: e = "", ...t }) {
	return /* @__PURE__ */ (0, T.jsx)(o, {
		className: `flex flex-col ${e}`,
		...t
	});
}
function L({ className: e = "", ...n }) {
	return /* @__PURE__ */ (0, T.jsx)(t, {
		className: `px-3.5 pt-2 pb-1 text-xs font-medium opacity-55 select-none ${e}`,
		...n
	});
}
function R({ className: e = "", ...t }) {
	return /* @__PURE__ */ (0, T.jsx)(r, {
		className: `ml-auto pl-6 text-[13px] font-normal tracking-wide opacity-50 ${e}`,
		...t
	});
}
function z({ className: e = "" }) {
	return /* @__PURE__ */ (0, T.jsx)(h, { className: `mx-3.5 my-1 h-px shrink-0 bg-current/15 ${e}` });
}
function B(e) {
	return /* @__PURE__ */ (0, T.jsx)(i, { ...e });
}
function V({ children: e, className: t = "", ...n }) {
	return /* @__PURE__ */ (0, T.jsxs)(c, {
		"data-glass-item": "",
		className: `${E} data-[open]:bg-current/10 ${t}`,
		...n,
		children: [e, /* @__PURE__ */ (0, T.jsx)("svg", {
			...O,
			className: "ml-auto opacity-50 rtl:-scale-x-100",
			children: /* @__PURE__ */ (0, T.jsx)("path", { d: "M9 6l6 6-6 6" })
		})]
	});
}
function H({ children: e, className: t = "", sideOffset: n = 14, alignOffset: r = -6, ...i }) {
	return /* @__PURE__ */ (0, T.jsx)(d, {
		"data-glass-skip": "",
		sideOffset: n,
		alignOffset: r,
		render: /* @__PURE__ */ (0, T.jsx)(v, {
			...x,
			className: `${D} overflow-visible! origin-(--transform-origin) transition-[opacity,scale] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] data-[ending-style]:duration-100 data-[ending-style]:scale-[0.97] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.97] data-[starting-style]:opacity-0 motion-reduce:scale-100! data-[glass-tone=dark]:[&_[data-destructive]]:text-red-400 ${t}`
		}),
		...i,
		children: /* @__PURE__ */ (0, T.jsx)("div", {
			className: "flex flex-col",
			children: e
		})
	});
}
export { k as GlassMenu, k as default, N as GlassMenuCheckboxItem, j as GlassMenuContent, I as GlassMenuGroup, M as GlassMenuItem, L as GlassMenuLabel, P as GlassMenuRadioGroup, F as GlassMenuRadioItem, z as GlassMenuSeparator, R as GlassMenuShortcut, B as GlassMenuSub, H as GlassMenuSubContent, V as GlassMenuSubTrigger, A as GlassMenuTrigger };
