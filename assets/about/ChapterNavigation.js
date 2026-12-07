import { bt as getJsx } from "../index-D3k1s_9w.js";
import { CHAPTERS_NAV } from "./data/atlas.data.js";

const j = getJsx();

export function DesktopChapterRail({ activeId, scrollProgress, onJump }) {
  return j.jsxs("aside", {
    className: "atlas-rail-col",
    "aria-label": "Identity Atlas chapters",
    children: [
      j.jsxs("nav", {
        className: "atlas-rail",
        children: [
          j.jsxs("div", {
            className: "mb-3 pb-2 border-b border-white/10",
            children: [
              j.jsx("span", { className: "atlas-micro block", children: "[ ATLAS INDEX ]" }),
              j.jsx("div", {
                className: "mt-2 h-[2px] w-full bg-white/10",
                children: j.jsx("div", {
                  className: "h-full bg-accent transition-all duration-150",
                  style: { width: `${Math.min(100, Math.max(4, Math.round(scrollProgress * 100)))}%` },
                }),
              }),
            ],
          }),
          CHAPTERS_NAV.map((ch) =>
            j.jsxs(
              "button",
              {
                type: "button",
                className: "atlas-rail-btn",
                "data-active": activeId === ch.id ? "true" : "false",
                onClick: () => onJump(ch.id),
                children: [
                  j.jsx("span", { className: "atlas-micro text-[10px] text-ink-4", children: ch.num }),
                  j.jsx("span", { className: "font-readout text-[11px] uppercase tracking-[0.08em]", children: ch.label }),
                ],
              },
              ch.id
            )
          ),
        ],
      }),
    ],
  });
}

export function MobileChapterBar({ activeId, onJump }) {
  return j.jsx("nav", {
    className: "atlas-mobile-nav lg:hidden",
    "aria-label": "Identity Atlas mobile navigation",
    children: CHAPTERS_NAV.map((ch) =>
      j.jsxs(
        "button",
        {
          type: "button",
          onClick: () => onJump(ch.id),
          className: `shrink-0 cursor-pointer border px-2.5 py-1 font-readout text-[10px] uppercase tracking-[0.08em] ${
            activeId === ch.id ? "border-white bg-white text-black" : "border-white/20 text-ink-3"
          }`,
          children: [`${ch.num} `, ch.label],
        },
        ch.id
      )
    ),
  });
}
