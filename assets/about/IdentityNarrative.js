import { St as getReact, bt as getJsx, wt as interop } from "../index-D3k1s_9w.js";
import { NARRATIVE_CHAPTERS } from "./data/atlas.data.js";

const R = interop(getReact(), 1);
const j = getJsx();

export default function IdentityNarrative({ onPresetChange }) {
  const [activeIdx, setActiveIdx] = R.useState(0);
  const [readingMode, setReadingMode] = R.useState(false);

  const selectChapter = (idx) => {
    setActiveIdx(idx);
    onPresetChange?.(NARRATIVE_CHAPTERS[idx].corePreset);
  };

  const current = NARRATIVE_CHAPTERS[activeIdx];

  return j.jsxs("section", {
    id: "atlas-philosophy",
    className: "atlas-chapter",
    "aria-labelledby": "heading-philosophy",
    children: [
      j.jsxs("div", {
        className: "flex flex-wrap items-end justify-between gap-4 mb-6",
        children: [
          j.jsxs("div", {
            children: [
              j.jsx("span", { className: "atlas-micro block mb-2", children: "02 // PROFESSIONAL IDENTITY EXPLORER" }),
              j.jsx("h2", {
                id: "heading-philosophy",
                className: "atlas-display text-[28px] md:text-[42px]",
                children: "Engineering Narrative",
              }),
            ],
          }),
          j.jsx("button", {
            type: "button",
            className: "atlas-btn",
            "data-active": readingMode ? "true" : "false",
            onClick: () => setReadingMode((v) => !v),
            children: readingMode ? "Interactive View" : "Accessible Reading Mode",
          }),
        ],
      }),

      readingMode
        ? j.jsx("div", {
            className: "grid gap-4",
            children: NARRATIVE_CHAPTERS.map((ch) =>
              j.jsxs(
                "article",
                {
                  className: "atlas-panel",
                  children: [
                    j.jsxs("div", {
                      className: "flex flex-wrap items-center justify-between gap-2 mb-2",
                      children: [
                        j.jsx("span", { className: "atlas-micro text-accent", children: `${ch.index} • ${ch.title}` }),
                        j.jsx("span", { className: "atlas-micro", children: ch.evidence }),
                      ],
                    }),
                    j.jsx("h3", { className: "font-display text-xl font-light text-white mb-2", children: ch.headline }),
                    j.jsx("p", { className: "text-sm leading-relaxed text-ink-2", children: ch.narrative }),
                    j.jsx("div", {
                      className: "mt-3 flex flex-wrap gap-1.5",
                      children: ch.technologies.map((t) =>
                        j.jsx("span", { className: "atlas-micro border border-white/15 px-2 py-0.5 text-[10px]", children: t }, t)
                      ),
                    }),
                  ],
                },
                ch.id
              )
            ),
          })
        : j.jsxs("div", {
            className: "atlas-two-col",
            children: [
              j.jsx("div", {
                className: "grid gap-2 content-start",
                role: "tablist",
                "aria-label": "Narrative chapters",
                children: NARRATIVE_CHAPTERS.map((ch, idx) =>
                  j.jsxs(
                    "button",
                    {
                      type: "button",
                      role: "tab",
                      "aria-selected": idx === activeIdx,
                      className: "atlas-panel atlas-panel-interactive",
                      "data-active": idx === activeIdx ? "true" : "false",
                      onClick: () => selectChapter(idx),
                      children: [
                        j.jsxs("div", {
                          className: "flex items-center justify-between gap-2",
                          children: [
                            j.jsx("span", { className: "atlas-micro text-accent", children: ch.index }),
                            j.jsx("span", { className: "atlas-micro", children: ch.title }),
                          ],
                        }),
                        j.jsx("div", {
                          className: "mt-1.5 font-display text-base font-light text-ink",
                          children: ch.headline,
                        }),
                      ],
                    },
                    ch.id
                  )
                ),
              }),
              j.jsxs("div", {
                className: "atlas-panel flex flex-col justify-between gap-5",
                role: "tabpanel",
                children: [
                  j.jsxs("div", {
                    children: [
                      j.jsxs("div", {
                        className: "flex items-center justify-between gap-2 pb-3 border-b border-white/10",
                        children: [
                          j.jsx("span", { className: "atlas-micro text-accent", children: `${current.index} // ${current.title}` }),
                          j.jsx("span", { className: "atlas-micro", children: `PRESET: ${current.corePreset}` }),
                        ],
                      }),
                      j.jsx("h3", {
                        className: "mt-4 font-display text-2xl font-extralight leading-snug text-white",
                        children: current.headline,
                      }),
                      j.jsx("p", {
                        className: "mt-3 text-sm leading-relaxed text-ink-2",
                        children: current.narrative,
                      }),
                    ],
                  }),
                  j.jsxs("div", {
                    className: "space-y-3 pt-3 border-t border-white/10",
                    children: [
                      j.jsxs("div", {
                        children: [
                          j.jsx("span", { className: "atlas-micro block mb-1", children: "Supporting Evidence" }),
                          j.jsx("span", { className: "text-xs text-ink", children: current.evidence }),
                        ],
                      }),
                      j.jsxs("div", {
                        children: [
                          j.jsx("span", { className: "atlas-micro block mb-1.5", children: "Relevant Technologies & Work" }),
                          j.jsx("div", {
                            className: "flex flex-wrap gap-1.5",
                            children: [
                              ...current.technologies.map((t) =>
                                j.jsx("span", { className: "atlas-micro border border-white/20 px-2 py-0.5 text-[10px] text-ink-2", children: t }, t)
                              ),
                              ...current.relatedProjects.map((p) =>
                                j.jsx("span", { className: "atlas-micro border border-white/35 px-2 py-0.5 text-[10px] text-accent", children: p }, p)
                              ),
                            ],
                          }),
                        ],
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
