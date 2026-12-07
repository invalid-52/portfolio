import { St as getReact, bt as getJsx, wt as interop } from "../index-D3k1s_9w.js";
import { EVOLUTION_TRACE } from "./data/atlas.data.js";

const R = interop(getReact(), 1);
const j = getJsx();

const STATUS_STYLES = {
  completed: { label: "COMPLETED", cls: "border-white/30 text-ink-2" },
  ongoing: { label: "ONGOING", cls: "atlas-badge-ongoing" },
  selected: { label: "SELECTED • PENDING", cls: "border-white/50 text-accent" },
};

export default function EvolutionTimeline() {
  const [filter, setFilter] = R.useState("all");
  const [expandedId, setExpandedId] = R.useState(EVOLUTION_TRACE[0].id);

  const items = R.useMemo(
    () => (filter === "all" ? EVOLUTION_TRACE : EVOLUTION_TRACE.filter((e) => e.status === filter)),
    [filter]
  );

  return j.jsxs("section", {
    id: "atlas-evolution",
    className: "atlas-chapter",
    "aria-labelledby": "heading-evolution",
    children: [
      j.jsxs("div", {
        className: "flex flex-wrap items-end justify-between gap-4 mb-6",
        children: [
          j.jsxs("div", {
            children: [
              j.jsx("span", { className: "atlas-micro block mb-2", children: "05 // THE EVOLUTION TRACE" }),
              j.jsx("h2", {
                id: "heading-evolution",
                className: "atlas-display text-[28px] md:text-[42px]",
                children: "Education, Internships & Milestones",
              }),
            ],
          }),
          j.jsx("div", {
            className: "flex flex-wrap gap-1.5",
            children: [
              ["all", "All"],
              ["completed", "Completed"],
              ["ongoing", "Ongoing"],
              ["selected", "Selected / Pending"],
            ].map(([id, label]) =>
              j.jsx(
                "button",
                {
                  type: "button",
                  className: "atlas-btn",
                  "data-active": filter === id ? "true" : "false",
                  onClick: () => setFilter(id),
                  children: label,
                },
                id
              )
            ),
          }),
        ],
      }),

      // Architectural Spine Timeline
      j.jsx("div", {
        className: "relative pl-5 md:pl-8 border-l border-white/20 grid gap-3",
        children: items.map((item) => {
          const open = expandedId === item.id;
          const st = STATUS_STYLES[item.status] || STATUS_STYLES.completed;
          return j.jsxs(
            "div",
            {
              className: "relative",
              children: [
                // Spine marker node
                j.jsx("span", {
                  className: `absolute -left-[25px] md:-left-[37px] top-5 size-2.5 border ${
                    open ? "border-white bg-accent" : "border-white/40 bg-[#0c0b0d]"
                  }`,
                  "aria-hidden": "true",
                }),
                j.jsxs("div", {
                  className: "atlas-panel",
                  children: [
                    j.jsxs("button", {
                      type: "button",
                      "aria-expanded": open,
                      onClick: () => setExpandedId(open ? null : item.id),
                      className: "w-full text-left cursor-pointer flex flex-wrap items-start justify-between gap-3",
                      children: [
                        j.jsxs("div", {
                          children: [
                            j.jsxs("div", {
                              className: "flex flex-wrap items-center gap-2 mb-1.5",
                              children: [
                                j.jsx("span", { className: `atlas-micro border px-2 py-0.5 text-[10px] ${st.cls}`, children: st.label }),
                                j.jsx("span", { className: "atlas-micro text-ink-3", children: item.kind }),
                                j.jsx("span", { className: "atlas-micro text-ink-4", children: item.period }),
                              ],
                            }),
                            j.jsx("h3", { className: "font-display text-lg font-light text-white", children: item.role }),
                            j.jsx("div", { className: "text-xs text-ink-3 mt-0.5", children: item.org }),
                          ],
                        }),
                        j.jsx("span", { className: "atlas-micro text-accent shrink-0", children: open ? "Collapse −" : "Inspect +" }),
                      ],
                    }),

                    open &&
                      j.jsxs("div", {
                        className: "mt-4 pt-3 border-t border-white/10 space-y-3",
                        children: [
                          j.jsx("p", { className: "text-xs leading-relaxed text-ink-2", children: item.outcomes }),
                          j.jsxs("div", {
                            className: "flex flex-wrap items-center justify-between gap-3",
                            children: [
                              j.jsx("div", {
                                className: "flex flex-wrap gap-1.5",
                                children: item.capabilities.map((c) =>
                                  j.jsx("span", { className: "atlas-micro border border-white/15 px-2 py-0.5 text-[10px]", children: c }, c)
                                ),
                              }),
                              item.evidenceUrl &&
                                j.jsx("a", {
                                  href: item.evidenceUrl,
                                  target: "_blank",
                                  rel: "noopener noreferrer",
                                  className: "atlas-btn",
                                  children: "Verify Evidence ↗",
                                }),
                            ],
                          }),
                        ],
                      }),
                  ],
                }),
              ],
            },
            item.id
          );
        }),
      }),
    ],
  });
}
