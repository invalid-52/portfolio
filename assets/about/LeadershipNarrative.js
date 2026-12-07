import { bt as getJsx } from "../index-D3k1s_9w.js";
import { LEADERSHIP_PILLARS } from "./data/atlas.data.js";

const j = getJsx();

export default function LeadershipNarrative() {
  return j.jsxs("section", {
    id: "atlas-leadership",
    className: "atlas-chapter",
    "aria-labelledby": "heading-leadership",
    children: [
      j.jsxs("div", {
        className: "mb-6",
        children: [
          j.jsx("span", { className: "atlas-micro block mb-2", children: "08 // BEYOND ENGINEERING" }),
          j.jsx("h2", {
            id: "heading-leadership",
            className: "atlas-display text-[28px] md:text-[42px]",
            children: "Leadership, Communication & Craft",
          }),
        ],
      }),

      j.jsx("div", {
        className: "atlas-three-col",
        children: LEADERSHIP_PILLARS.map((p) =>
          j.jsxs(
            "article",
            {
              className: "atlas-panel flex flex-col justify-between gap-3",
              children: [
                j.jsxs("div", {
                  children: [
                    j.jsxs("div", {
                      className: "flex items-center justify-between gap-2 mb-2",
                      children: [
                        j.jsx("span", { className: "atlas-micro text-accent", children: p.dimension }),
                        j.jsx("span", { className: "atlas-micro text-[10px]", children: p.period }),
                      ],
                    }),
                    j.jsx("h3", { className: "font-display text-lg font-light text-white", children: p.experience }),
                    j.jsx("p", { className: "mt-2 text-xs leading-relaxed text-ink-2", children: p.summary }),
                  ],
                }),
              ],
            },
            p.id
          )
        ),
      }),
    ],
  });
}
