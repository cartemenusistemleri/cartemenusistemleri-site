import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { h as t, o as n, r, t as i } from "./menu-CO79Yqdm.js";
import { n as a, t as o } from "./jsx-runtime-CeLZwjoV.js";
import { a as s, c, i as l, n as u, r as d, s as f, t as p } from "./glass-popup-CDHp2GML.js";
// src/components/liquid-glass/glass-dropdown-menu.tsx
var m = /* @__PURE__ */ e(a(), 1), h = o(), g = (0, m.createContext)(void 0);
function _({ children: e, over: t, from: n = "top", tempo: r, ...a }) {
	let o = c({
		opening: t ? "morph" : "stretch",
		from: n,
		tempo: r
	});
	return /* @__PURE__ */ (0, h.jsx)(i, {
		...a,
		children: /* @__PURE__ */ (0, h.jsx)(g.Provider, {
			value: t,
			children: /* @__PURE__ */ (0, h.jsx)(u.Provider, {
				value: o,
				children: e
			})
		})
	});
}
function v({ children: e, asChild: n = !1, className: r = "", ...i }) {
	let a = (0, m.useContext)(u), o = (0, m.useContext)(g);
	return n || !a ? /* @__PURE__ */ (0, h.jsx)(t, {
		render: m.Children.only(e),
		...i
	}) : /* @__PURE__ */ (0, h.jsxs)(t, {
		"data-glass-host": "",
		className: `inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-black/10 bg-white/60 px-5 text-sm font-semibold whitespace-nowrap text-neutral-900 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 [&_svg]:size-4 [&_svg]:shrink-0 ${r}`,
		...i,
		children: [/* @__PURE__ */ (0, h.jsx)(p, { popup: a }), /* @__PURE__ */ (0, h.jsx)("span", {
			className: "inline-flex items-center gap-[inherit]",
			children: o ? f(e) : e
		})]
	});
}
function y({ children: e, className: t = "", sideOffset: n, align: i = "center", ...a }) {
	let o = (0, m.useContext)(u), c = (0, m.useContext)(g), f = c === "center";
	return /* @__PURE__ */ (0, h.jsxs)(r, {
		"data-glass-popup": "",
		"data-glass-skip": "",
		sideOffset: n ?? (c ? 0 : 12),
		align: i,
		className: `group/glass min-w-44 rounded-3xl p-1.5 text-[15px] text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 ${c && n === void 0 ? f ? l : s : ""} ${t}`,
		...a,
		...f ? { side: "bottom" } : null,
		children: [o && /* @__PURE__ */ (0, h.jsx)(d, { popup: o }), /* @__PURE__ */ (0, h.jsx)("div", {
			"data-glass-list": "",
			className: "flex flex-col",
			children: m.Children.toArray(e).map((e, t) => (0, m.isValidElement)(e) ? (0, m.cloneElement)(e, { style: {
				"--glass-i": t,
				...e.props.style
			} }) : e)
		})]
	});
}
function b({ className: e = "", ...t }) {
	return /* @__PURE__ */ (0, h.jsx)(n, {
		className: `relative flex h-10 cursor-pointer items-center gap-2.5 rounded-2xl px-3.5 font-medium whitespace-nowrap outline-none select-none data-[disabled]:cursor-not-allowed data-[highlighted]:bg-current/10 data-[destructive]:text-red-600 group-data-[glass-tone=dark]/glass:data-[destructive]:text-red-400 [&_svg]:size-4 [&_svg]:shrink-0 ${e}`,
		...t
	});
}
export { _ as GlassDropdownMenu, _ as default, y as GlassDropdownMenuContent, b as GlassDropdownMenuItem, v as GlassDropdownMenuTrigger };
