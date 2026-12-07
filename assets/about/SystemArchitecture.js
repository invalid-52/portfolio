import { St as getReact, bt as getJsx, wt as interop, Y as goProject, J as PROJECTS_LIST } from "../index-D3k1s_9w.js";
import { SYSTEM_LAYERS } from "./data/atlas.data.js";

const R = interop(getReact(), 1);
const j = getJsx();

export default function SystemArchitecture() {
  const [activeLayerId, setActiveLayerId] = R.useState(SYSTEM_LAYERS[2].id);
  const activeLayer = SYSTEM_LAYERS.find((l) => l.id === activeLayerId) || SYSTEM_LAYERS[0];

  return j.jsxs("section", {
    id: "atlas-systems",
    className: "atlas-chapter",
    "aria-labelledby": "heading-systems",
    children: [
      j.jsxs("div", {
        className: "flex flex-wrap items-end justify-between gap-4 mb-6",
        children: [
          j.jsxs("div", {
            children: [
              j.jsx("span", { className: "atlas-micro block mb-2", children: "04 // ENGINEERING SYSTEMS LABORATORY" }),
              j.jsx("h2", {
                id: "heading-systems",
                className: "atlas-display text-[28px] md:text-[42px]",
                children: "Full-Stack & AI Architecture",
              }),
            ],
          }),
          j.jsx("span", {
            className: "atlas-micro border border-white/20 px-2.5 py-1",
            children: "CONCEPTUAL LAYER MODEL • VERIFIED IMPLEMENTATIONS",
          }),
        ],
      }),

      j.jsxs("div", {
        className: "atlas-two-col",
        children: [
          // 6 Interconnected Layers
          j.jsx("div", {
            className: "grid gap-2",
            role: "tablist",
            "aria-label": "System architecture layers",
            children: SYSTEM_LAYERS.map((layer, idx) => {
              const active = layer.id === activeLayerId;
              return j.jsxs(
                "button",
                {
                  type: "button",
                  role: "tab",
                  "aria-selected": active,
                  onClick: () => setActiveLayerId(layer.id),
                  className: "atlas-panel atlas-panel-interactive p-3.5",
                  "data-active": active ? "true" : "false",
                  children: [
                    j.jsxs("div", {
                      className: "flex items-center justify-between gap-2",
                      children: [
                        j.jsx("span", { className: "atlas-micro text-accent", children: `${layer.index} // ${layer.name}` }),
                        j.jsx("span", { className: "atlas-micro text-[10px]", children: idx < SYSTEM_LAYERS.length - 1 ? "↓ FLOW" : "HOSTING" }),
                      ],
                    }),
                    j.jsx("p", { className: "mt-1 text-xs text-ink-2", children: layer.role }),
                  ],
                },
                layer.id
              );
            }),
          }),

          // Selected Layer Inspector + Conceptual Data-Flow Diagram
          j.jsxs("div", {
            className: "atlas-panel flex flex-col justify-between gap-5",
            role: "tabpanel",
            children: [
              j.jsxs("div", {
                children: [
                  j.jsxs("div", {
                    className: "flex items-center justify-between gap-2 pb-3 border-b border-white/10",
                    children: [
                      j.jsx("span", { className: "atlas-micro text-accent", children: `ACTIVE LAYER • ${activeLayer.index}` }),
                      j.jsx("span", { className: "atlas-micro", children: "CONCEPTUAL FLOW" }),
                    ],
                  }),
                  j.jsx("h3", { className: "mt-4 font-display text-2xl font-light text-white", children: activeLayer.name }),
                  j.jsx("p", { className: "mt-2 text-xs leading-relaxed text-ink-2", children: activeLayer.conceptualNote }),

                  // Conceptual animated SVG flow line
                  j.jsxs("svg", {
                    viewBox: "0 0 360 44",
                    className: "w-full h-11 mt-4 border border-white/10 bg-black/40",
                    "aria-hidden": "true",
                    children: [
                      j.jsx("line", { x1: 18, y1: 22, x2: 342, y2: 22, stroke: "rgba(255,255,255,0.18)", strokeWidth: 1 }),
                      j.jsx("line", { x1: 18, y1: 22, x2: 342, y2: 22, stroke: "#ff5d3a", strokeWidth: 1.5, className: "atlas-flow-line" }),
                      SYSTEM_LAYERS.map((l, i) => {
                        const cx = 30 + i * 60;
                        const isSel = l.id === activeLayerId;
                        return j.jsxs(
                          "g",
                          {
                            children: [
                              j.jsx("circle", { cx: cx, cy: 22, r: isSel ? 5.5 : 3.5, fill: isSel ? "#ff5d3a" : "#111", stroke: "#fff", strokeWidth: 1 }),
                              j.jsx("text", { x: cx, y: 12, textAnchor: "middle", fill: isSel ? "#fff" : "rgba(255,255,255,0.5)", fontSize: "7.5", fontFamily: "Geist Mono, monospace", children: l.index }),
                            ],
                          },
                          l.id
                        );
                      }),
                    ],
                  }),

                  j.jsxs("div", {
                    className: "mt-4",
                    children: [
                      j.jsx("span", { className: "atlas-micro block mb-2", children: "Technologies in Layer" }),
                      j.jsx("div", {
                        className: "flex flex-wrap gap-1.5",
                        children: activeLayer.technologies.map((t) =>
                          j.jsx("span", { className: "atlas-micro border border-white/20 px-2 py-0.5 text-[10px] text-ink", children: t }, t)
                        ),
                      }),
                    ],
                  }),
                ],
              }),

              j.jsxs("div", {
                className: "pt-4 border-t border-white/10",
                children: [
                  j.jsx("span", { className: "atlas-micro block mb-2", children: "Verified Portfolio Implementations" }),
                  j.jsx("div", {
                    className: "grid gap-2",
                    children: activeLayer.verifiedIn.map((v) => {
                      const pIdx = PROJECTS_LIST.findIndex((p) => p.title.toLowerCase() === v.project.toLowerCase());
                      return j.jsxs(
                        "div",
                        {
                          className: "border border-white/15 bg-black/40 p-3 flex items-start justify-between gap-3",
                          children: [
                            j.jsxs("div", {
                              children: [
                                j.jsx("div", { className: "font-display text-sm text-white", children: v.project }),
                                j.jsx("div", { className: "text-xs text-ink-3 mt-0.5", children: v.detail }),
                              ],
                            }),
                            pIdx >= 0 &&
                              j.jsx("button", {
                                type: "button",
                                onClick: () => goProject(pIdx),
                                className: "atlas-micro shrink-0 cursor-pointer border border-white/30 px-2 py-1 text-[10px] hover:bg-white hover:text-black",
                                children: "Open ↗",
                              }),
                          ],
                        },
                        v.project
                      );
                    }),
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
