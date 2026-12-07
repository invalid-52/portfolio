import { St as getReact, bt as getJsx, wt as interop } from "../index-D3k1s_9w.js";
import { RESEARCH_INITIATIVES } from "./data/atlas.data.js";

const R = interop(getReact(), 1);
const j = getJsx();

export default function ResearchChamber({ onOpenResearchModal }) {
  const [activeId, setActiveId] = R.useState(RESEARCH_INITIATIVES[0].id);
  const current = RESEARCH_INITIATIVES.find((r) => r.id === activeId) || RESEARCH_INITIATIVES[0];

  return j.jsxs("section", {
    id: "atlas-research",
    className: "atlas-chapter",
    "aria-labelledby": "heading-research",
    children: [
      j.jsxs("div", {
        className: "flex flex-wrap items-end justify-between gap-4 mb-6",
        children: [
          j.jsxs("div", {
            children: [
              j.jsx("span", { className: "atlas-micro block mb-2", children: "06 // RESEARCH INTELLIGENCE CHAMBER" }),
              j.jsx("h2", {
                id: "heading-research",
                className: "atlas-display text-[28px] md:text-[42px]",
                children: "Proposals & Conceptual Systems",
              }),
            ],
          }),
          j.jsx("span", {
            className: "atlas-micro border border-white/20 px-2.5 py-1",
            children: "RESEARCH DESIGNS • NOT SHIPPED SOFTWARE",
          }),
        ],
      }),

      j.jsxs("div", {
        className: "atlas-two-col",
        children: [
          j.jsx("div", {
            className: "grid gap-2.5 content-start",
            children: RESEARCH_INITIATIVES.map((r) =>
              j.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setActiveId(r.id),
                  className: "atlas-panel atlas-panel-interactive p-4",
                  "data-active": r.id === activeId ? "true" : "false",
                  children: [
                    j.jsx("span", { className: "atlas-micro text-accent block", children: r.domainTheme }),
                    j.jsx("h3", { className: "font-display text-xl font-light text-white mt-1", children: r.title }),
                    j.jsx("span", { className: "atlas-micro text-[10px] block mt-1.5", children: r.stage }),
                  ],
                },
                r.id
              )
            ),
          }),

          j.jsxs("div", {
            className: "atlas-panel flex flex-col justify-between gap-5",
            children: [
              j.jsxs("div", {
                children: [
                  j.jsxs("div", {
                    className: "flex items-center justify-between gap-2 pb-3 border-b border-white/10",
                    children: [
                      j.jsx("span", { className: "atlas-micro text-accent", children: current.title }),
                      j.jsx("span", { className: "atlas-micro", children: "SCHEMATIC" }),
                    ],
                  }),

                  // Domain-derived schematic pipeline diagram
                  j.jsxs("svg", {
                    viewBox: "0 0 380 68",
                    className: "w-full h-16 mt-4 border border-white/10 bg-black/50",
                    role: "img",
                    "aria-label": `${current.title} conceptual architecture schematic`,
                    children: [
                      j.jsx("line", { x1: 35, y1: 34, x2: 345, y2: 34, stroke: "rgba(255,255,255,0.16)" }),
                      j.jsx("line", { x1: 35, y1: 34, x2: 345, y2: 34, stroke: "#ff5d3a", strokeWidth: 1.2, className: "atlas-flow-line" }),
                      current.schematicNodes.map((label, i) => {
                        const x = 48 + i * 95;
                        return j.jsxs(
                          "g",
                          {
                            children: [
                              j.jsx("rect", { x: x - 40, y: 20, width: 80, height: 28, fill: "#0c0b0d", stroke: "rgba(255,255,255,0.3)" }),
                              j.jsx("text", { x: x, y: 37, textAnchor: "middle", fill: "#f4efe9", fontSize: "7.2", fontFamily: "Geist Mono, monospace", children: label }),
                            ],
                          },
                          label
                        );
                      }),
                    ],
                  }),

                  j.jsxs("div", {
                    className: "mt-4 space-y-3",
                    children: [
                      j.jsxs("div", {
                        children: [
                          j.jsx("span", { className: "atlas-micro block mb-1", children: "Problem Statement" }),
                          j.jsx("p", { className: "text-xs leading-relaxed text-ink-2", children: current.problem }),
                        ],
                      }),
                      j.jsxs("div", {
                        children: [
                          j.jsx("span", { className: "atlas-micro block mb-1", children: "Proposed Methodology" }),
                          j.jsx("p", { className: "text-xs leading-relaxed text-ink-2", children: current.methodology }),
                        ],
                      }),
                      j.jsx("div", {
                        className: "flex flex-wrap gap-1.5",
                        children: current.disciplines.map((d) =>
                          j.jsx("span", { className: "atlas-micro border border-white/15 px-2 py-0.5 text-[10px]", children: d }, d)
                        ),
                      }),
                    ],
                  }),
                ],
              }),

              j.jsxs("div", {
                className: "flex flex-wrap gap-2 pt-3 border-t border-white/10",
                children: [
                  current.url &&
                    j.jsx("a", {
                      href: current.url,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "atlas-btn",
                      "data-active": "true",
                      children: "Open Proposal PDF ↗",
                    }),
                  onOpenResearchModal &&
                    current.id !== "echo-shield" &&
                    j.jsx("button", {
                      type: "button",
                      onClick: () => onOpenResearchModal(current.id),
                      className: "atlas-btn",
                      children: "Open Research Modal",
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
