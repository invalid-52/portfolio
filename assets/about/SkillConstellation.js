import { St as getReact, bt as getJsx, wt as interop } from "../index-D3k1s_9w.js";
import { DOMAINS, SYSTEM_LAYERS, TECHNOLOGIES } from "./data/atlas.data.js";
import SkillInspector from "./SkillInspector.js";

const R = interop(getReact(), 1);
const j = getJsx();

const MODES = [
  { id: "constellation", label: "Constellation" },
  { id: "matrix", label: "Capability Matrix" },
  { id: "evidence", label: "Evidence Mode" },
  { id: "architecture", label: "System Architecture" },
];

export default function SkillConstellation({ activeDomain, onDomainChange, selectedTech, onSelectTech }) {
  const [mode, setMode] = R.useState("constellation");

  const visibleTechs = R.useMemo(
    () => (activeDomain ? TECHNOLOGIES.filter((t) => t.domain === activeDomain) : TECHNOLOGIES),
    [activeDomain]
  );

  const isHighlighted = (t) => {
    if (selectedTech) {
      return t.id === selectedTech.id || (selectedTech.related || []).includes(t.id);
    }
    if (activeDomain) return t.domain === activeDomain;
    return true;
  };

  return j.jsxs("section", {
    id: "atlas-capabilities",
    className: "atlas-chapter",
    "aria-labelledby": "heading-capabilities",
    children: [
      j.jsxs("div", {
        className: "flex flex-wrap items-end justify-between gap-4 mb-6",
        children: [
          j.jsxs("div", {
            children: [
              j.jsx("span", { className: "atlas-micro block mb-2", children: "03 // THE CAPABILITY CONSTELLATION" }),
              j.jsx("h2", {
                id: "heading-capabilities",
                className: "atlas-display text-[28px] md:text-[42px]",
                children: "Skill Intelligence Graph",
              }),
            ],
          }),
          // Exploration Mode Switcher (shared state across all 4 modes)
          j.jsx("div", {
            className: "flex flex-wrap gap-1.5",
            role: "tablist",
            "aria-label": "Skill exploration modes",
            children: MODES.map((m) =>
              j.jsx(
                "button",
                {
                  type: "button",
                  role: "tab",
                  "aria-selected": mode === m.id,
                  className: "atlas-btn",
                  "data-active": mode === m.id ? "true" : "false",
                  onClick: () => setMode(m.id),
                  children: m.label,
                },
                m.id
              )
            ),
          }),
        ],
      }),

      // Domain Filter Strip
      j.jsxs("div", {
        className: "flex flex-wrap gap-1.5 mb-5",
        children: [
          j.jsx("button", {
            type: "button",
            className: "atlas-btn",
            "data-active": !activeDomain ? "true" : "false",
            onClick: () => {
              onDomainChange(null);
              onSelectTech(null);
            },
            children: "All Domains (25)",
          }),
          DOMAINS.map((d) =>
            j.jsx(
              "button",
              {
                type: "button",
                className: "atlas-btn",
                "data-active": activeDomain === d.id ? "true" : "false",
                onClick: () => {
                  onDomainChange(d.id);
                  if (selectedTech && selectedTech.domain !== d.id) onSelectTech(null);
                },
                children: d.short,
              },
              d.id
            )
          ),
        ],
      }),

      j.jsxs("div", {
        className: "atlas-constellation-layout",
        children: [
          // Left: Active Exploration Mode View
          j.jsxs("div", {
            className: "atlas-panel",
            children: [
              mode === "constellation" &&
                j.jsxs("div", {
                  children: [
                    j.jsxs("div", {
                      className: "flex items-center justify-between mb-3",
                      children: [
                        j.jsx("span", { className: "atlas-micro", children: "SPATIAL KNOWLEDGE GRAPH • CLICK OR TAB TO INSPECT" }),
                        j.jsx("span", { className: "atlas-micro text-accent", children: `${visibleTechs.length} NODES` }),
                      ],
                    }),
                    j.jsxs("svg", {
                      viewBox: "0 0 100 100",
                      className: "w-full h-[22rem] md:h-[27rem] bg-black/40 border border-white/10",
                      role: "group",
                      "aria-label": "Interactive technology constellation graph",
                      children: [
                        // Domain cluster halos
                        DOMAINS.map((d) => {
                          const domActive = !activeDomain || activeDomain === d.id;
                          return j.jsxs(
                            "g",
                            {
                              opacity: domActive ? 1 : 0.25,
                              children: [
                                j.jsx("circle", {
                                  cx: d.cx,
                                  cy: d.cy,
                                  r: 16,
                                  fill: "rgba(255,255,255,0.015)",
                                  stroke: activeDomain === d.id ? "rgba(255,93,58,0.5)" : "rgba(255,255,255,0.08)",
                                  strokeDasharray: "1.5 1.5",
                                  strokeWidth: 0.4,
                                }),
                                j.jsx("text", {
                                  x: d.cx,
                                  y: Math.max(4, d.cy - 17),
                                  textAnchor: "middle",
                                  fill: "rgba(244,239,233,0.45)",
                                  fontSize: "2.3",
                                  fontFamily: "Geist Mono, monospace",
                                  children: d.short.toUpperCase(),
                                }),
                              ],
                            },
                            d.id
                          );
                        }),

                        // Meaningful technology relationship edges
                        TECHNOLOGIES.flatMap((t) =>
                          (t.related || []).map((targetId) => {
                            if (t.id > targetId) return null;
                            const target = TECHNOLOGIES.find((x) => x.id === targetId);
                            if (!target) return null;
                            const connected =
                              selectedTech &&
                              ((t.id === selectedTech.id && (selectedTech.related || []).includes(target.id)) ||
                                (target.id === selectedTech.id && (selectedTech.related || []).includes(t.id)));
                            const inDomain = !activeDomain || t.domain === activeDomain || target.domain === activeDomain;
                            return j.jsx(
                              "line",
                              {
                                x1: t.x,
                                y1: t.y,
                                x2: target.x,
                                y2: target.y,
                                stroke: connected ? "#ff5d3a" : "rgba(255,255,255,0.12)",
                                strokeWidth: connected ? 0.55 : 0.25,
                                opacity: connected ? 1 : inDomain ? 0.55 : 0.12,
                              },
                              `${t.id}-${target.id}`
                            );
                          })
                        ),

                        // Interactive technology nodes
                        TECHNOLOGIES.map((t) => {
                          const hi = isHighlighted(t);
                          const isSel = selectedTech?.id === t.id;
                          return j.jsxs(
                            "g",
                            {
                              tabIndex: 0,
                              role: "button",
                              "aria-pressed": isSel,
                              "aria-label": `${t.name} (${t.tier})`,
                              style: { cursor: "pointer", opacity: hi ? 1 : 0.24, transition: "opacity 0.25s ease" },
                              onClick: () => onSelectTech(isSel ? null : t),
                              onKeyDown: (e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                  e.preventDefault();
                                  onSelectTech(isSel ? null : t);
                                }
                              },
                              children: [
                                j.jsx("circle", {
                                  cx: t.x,
                                  cy: t.y,
                                  r: isSel ? 2.4 : 1.5,
                                  fill: isSel ? "#ff5d3a" : hi ? "#f4efe9" : "#555",
                                  stroke: isSel ? "#ffffff" : "rgba(255,255,255,0.3)",
                                  strokeWidth: 0.4,
                                }),
                                j.jsx("text", {
                                  x: t.x,
                                  y: t.y + 4.1,
                                  textAnchor: "middle",
                                  fill: isSel ? "#ffffff" : "rgba(244,239,233,0.82)",
                                  fontSize: isSel ? "2.8" : "2.2",
                                  fontFamily: "Geist Mono, monospace",
                                  children: t.name,
                                }),
                              ],
                            },
                            t.id
                          );
                        }),
                      ],
                    }),
                  ],
                }),

              mode === "matrix" &&
                j.jsx("div", {
                  className: "grid gap-4",
                  children: DOMAINS.filter((d) => !activeDomain || d.id === activeDomain).map((d) => {
                    const items = TECHNOLOGIES.filter((t) => t.domain === d.id);
                    return j.jsxs(
                      "div",
                      {
                        className: "border border-white/10 p-3",
                        children: [
                          j.jsx("span", { className: "atlas-micro text-accent block mb-2.5", children: d.label }),
                          j.jsx("div", {
                            className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
                            children: items.map((t) =>
                              j.jsxs(
                                "button",
                                {
                                  type: "button",
                                  onClick: () => onSelectTech(t),
                                  className: "atlas-panel atlas-panel-interactive p-3",
                                  "data-active": selectedTech?.id === t.id ? "true" : "false",
                                  children: [
                                    j.jsx("div", { className: "font-display text-sm text-white", children: t.name }),
                                    j.jsx("div", { className: "atlas-micro text-[10px] mt-1", children: t.tier }),
                                  ],
                                },
                                t.id
                              )
                            ),
                          }),
                        ],
                      },
                      d.id
                    );
                  }),
                }),

              mode === "evidence" &&
                j.jsx("div", {
                  className: "grid gap-2.5",
                  children: visibleTechs.map((t) =>
                    j.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => onSelectTech(t),
                        className: "atlas-panel atlas-panel-interactive p-3.5",
                        "data-active": selectedTech?.id === t.id ? "true" : "false",
                        children: [
                          j.jsxs("div", {
                            className: "flex flex-wrap items-center justify-between gap-2",
                            children: [
                              j.jsx("span", { className: "font-display text-base text-white", children: t.name }),
                              j.jsx("span", { className: "atlas-micro text-accent", children: t.tier }),
                            ],
                          }),
                          j.jsx("p", { className: "mt-1.5 text-xs text-ink-2", children: t.application }),
                        ],
                      },
                      t.id
                    )
                  ),
                }),

              mode === "architecture" &&
                j.jsx("div", {
                  className: "grid gap-2.5",
                  children: SYSTEM_LAYERS.map((layer) =>
                    j.jsxs(
                      "div",
                      {
                        className: "border border-white/15 bg-black/40 p-3.5",
                        children: [
                          j.jsxs("div", {
                            className: "flex items-center justify-between gap-2",
                            children: [
                              j.jsx("span", { className: "atlas-micro text-accent", children: `${layer.index} • ${layer.name}` }),
                              j.jsx("span", { className: "atlas-micro", children: `${layer.verifiedIn.length} VERIFIED` }),
                            ],
                          }),
                          j.jsx("p", { className: "mt-1 text-xs text-ink-2", children: layer.role }),
                          j.jsx("div", {
                            className: "mt-2 flex flex-wrap gap-1.5",
                            children: layer.technologies.map((tech) =>
                              j.jsx("span", { className: "atlas-micro border border-white/15 px-2 py-0.5 text-[10px]", children: tech }, tech)
                            ),
                          }),
                        ],
                      },
                      layer.id
                    )
                  ),
                }),
            ],
          }),

          // Right: Persistent Contextual Skill Inspector
          j.jsx(SkillInspector, {
            selectedTech: selectedTech,
            selectedDomain: activeDomain,
            onSelectTech: onSelectTech,
            onClear: () => {
              onSelectTech(null);
              onDomainChange(null);
            },
          }),
        ],
      }),
    ],
  });
}
