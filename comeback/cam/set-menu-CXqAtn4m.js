import { r as e } from "./rolldown-runtime-DKYsOz5J.js";
import { n as t, t as n } from "./jsx-runtime-CeLZwjoV.js";
import { h as r, o as i, r as a, t as o } from "./menu-CO79Yqdm.js";
import { c as s, r as c, t as l } from "./glass-popup-CDHp2GML.js";
// src/set-menu.tsx
var u = /* @__PURE__ */ e(t(), 1), d = n();
function f({ kutu: e, baslik: t, alt: n, ogeler: f, sec: p, bitti: m }) {
	let h = s({ opening: "grow" }), [g, _] = (0, u.useState)(!1), [v, y] = (0, u.useState)(!0);
	(0, u.useEffect)(() => {
		let e = requestAnimationFrame(() => _(!0));
		return () => cancelAnimationFrame(e);
	}, []), (0, u.useEffect)(() => {
		let e = () => _(!1);
		return window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
	}, []);
	let b = (e) => {
		e || (y(!1), setTimeout(m, 160));
	}, x = {
		left: e.x,
		top: e.y,
		width: e.w,
		height: e.h,
		borderRadius: e.r
	};
	return /* @__PURE__ */ (0, d.jsxs)(o, {
		open: g,
		onOpenChange: (e) => _(e),
		onOpenChangeComplete: b,
		children: [/* @__PURE__ */ (0, d.jsx)(r, {
			"data-glass-host": "",
			"aria-label": t + " işlemleri",
			className: "cam-sm-tetik" + (v ? " gor" : ""),
			style: x,
			children: /* @__PURE__ */ (0, d.jsx)(l, { popup: h })
		}), /* @__PURE__ */ (0, d.jsxs)(a, {
			"data-glass-popup": "",
			"data-glass-skip": "",
			side: "top",
			align: "center",
			sideOffset: 10,
			collisionPadding: 12,
			className: "cam-sm-pop group/glass",
			children: [/* @__PURE__ */ (0, d.jsx)(c, { popup: h }), /* @__PURE__ */ (0, d.jsxs)("div", {
				"data-glass-list": "",
				className: "cam-sm-liste",
				children: [/* @__PURE__ */ (0, d.jsxs)("div", {
					"data-glass-item": "",
					className: "cam-sm-bas",
					"aria-hidden": !0,
					style: { "--glass-i": 0 },
					children: [/* @__PURE__ */ (0, d.jsx)("b", { children: t }), n ? /* @__PURE__ */ (0, d.jsx)("span", { children: n }) : null]
				}), f.map((e, t) => /* @__PURE__ */ (0, d.jsxs)(i, {
					"data-glass-item": "",
					className: "cam-sm-oge" + (e.tehlike ? " tehlike" : ""),
					style: { "--glass-i": t + 1 },
					onSelect: () => p(t),
					children: [/* @__PURE__ */ (0, d.jsx)("svg", {
						viewBox: "0 0 24 24",
						"aria-hidden": "true",
						dangerouslySetInnerHTML: { __html: e.ik }
					}), /* @__PURE__ */ (0, d.jsx)("span", { children: e.ad })]
				}, t))]
			})]
		})]
	});
}
export { f as SetMenu, f as default };
