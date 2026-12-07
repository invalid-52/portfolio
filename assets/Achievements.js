import { F as READOUT, St as getReact, bt as getJsx, wt as interop } from "./index-D3k1s_9w.js";
import { ACHIEVEMENTS, ACHIEVEMENT_CATEGORIES } from "./achievements.data.js";

const R = interop(getReact(), 1);
const j = getJsx();

const HERO_STATS = [
  { value: "2,271", label: "LeetCode Guardian", sub: "Top 0.63% • 477 Solved • 105 Hard", accent: true },
  { value: "1,550", label: "CodeChef 2-Star", sub: "500+ Solved • 16 Rated Contests", accent: false },
  { value: "7", label: "Hackathon Honors", sub: "2× 1st Place • 2× 3rd • Adobe Round 2", accent: true },
  { value: "Diamond", label: "SmartInterviews Coder", sub: "Phase 2 Internal Contest: 5/6 Solved", accent: false },
];

function toPreviewUrl(url) {
  if (!url) return "";
  const m = /drive\.google\.com\/file\/d\/([^/]+)/.exec(url);
  if (m) return `https://drive.google.com/file/d/${m[1]}/preview`;
  return url;
}

function getBadgeStyle(badge) {
  const b = badge.toLowerCase();
  if (b.includes("1st") || b.includes("guardian") || b.includes("diamond")) {
    return "border-white/50 bg-white text-black";
  }
  if (b.includes("3rd") || b.includes("shortlisted") || b.includes("selected")) {
    return "border-white/40 bg-white/10 text-white";
  }
  return "border-white/20 text-ink-2";
}

export default function Achievements({ onClose }) {
  const [cat, setCat] = R.useState("all");
  const [selected, setSelected] = R.useState(null);

  const filtered = R.useMemo(
    () => (cat === "all" ? ACHIEVEMENTS : ACHIEVEMENTS.filter((a) => a.category === cat)),
    [cat]
  );

  R.useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        if (selected) setSelected(null);
        else onClose?.();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected, onClose]);

  return j.jsxs(R.Fragment, {
    children: [
      j.jsx("div", {
        onWheel: (e) => e.stopPropagation(),
        className: "pointer-events-auto fixed inset-0 z-30 overflow-y-auto bg-black/82 backdrop-blur-md text-ink",
        children: j.jsxs("div", {
          className: "mx-auto max-w-6xl px-6 py-10 md:px-10 md:py-12",
        children: [
          // Header
          j.jsxs("div", {
            className: "flex flex-wrap items-start justify-between gap-4 border-b border-white/15 pb-6",
            children: [
              j.jsxs("div", {
                children: [
                  j.jsx("span", {
                    className: `${READOUT} text-ink-3 block mb-2`,
                    children: "[ Honors, Competitive Programming, Internships & Leadership ]",
                  }),
                  j.jsx("h1", {
                    className: "font-display text-[36px] md:text-[52px] font-extralight leading-[0.95] tracking-[-0.03em]",
                    children: "Achievements & Awards",
                  }),
                  j.jsx("p", {
                    className: "mt-3 text-sm text-ink-2 max-w-2xl",
                    children: "Verified competitive programming rankings, hackathon podiums, industry & AICTE virtual internships, and campus leadership milestones.",
                  }),
                ],
              }),
              j.jsx("button", {
                type: "button",
                onClick: onClose,
                className: `${READOUT} cursor-pointer border border-dashed border-white/40 px-4 py-2 text-ink hover:border-white transition-colors`,
                children: "← Back to Atrium [Esc]",
              }),
            ],
          }),

          // Hero Highlight Stats
          j.jsx("div", {
            className: "mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4",
            children: HERO_STATS.map((stat) =>
              j.jsxs(
                "div",
                {
                  className: "border border-white/20 bg-white/[0.03] p-4 flex flex-col justify-between gap-2",
                  children: [
                    j.jsx("span", {
                      className: `${READOUT} text-ink-3`,
                      children: stat.label,
                    }),
                    j.jsx("div", {
                      className: `font-display text-3xl font-light tracking-tight ${stat.accent ? "text-white" : "text-ink"}`,
                      children: stat.value,
                    }),
                    j.jsx("span", {
                      className: "text-xs text-ink-3",
                      children: stat.sub,
                    }),
                  ],
                },
                stat.label
              )
            ),
          }),

          // Category Tabs
          j.jsx("div", {
            className: "mt-6 flex flex-wrap gap-1.5 border-b border-white/10 pb-5",
            children: ACHIEVEMENT_CATEGORIES.map((c) => {
              const active = cat === c.id;
              return j.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setCat(c.id),
                  className: `${READOUT} cursor-pointer border px-3 py-1.5 transition-colors ${
                    active
                      ? "border-white bg-white text-black"
                      : "border-white/20 text-ink-2 hover:border-white/50 hover:text-ink"
                  }`,
                  children: [
                    c.label,
                    j.jsx("span", {
                      className: `ml-1.5 ${active ? "text-black/70" : "text-ink-4"}`,
                      children: `(${c.count})`,
                    }),
                  ],
                },
                c.id
              );
            }),
          }),

          // Grid
          j.jsx("div", {
            className: "mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3",
            children: filtered.map((item) =>
              j.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setSelected(item),
                  className: "group cursor-pointer text-left border border-white/15 bg-white/[0.02] p-4 hover:border-white/55 hover:bg-white/[0.06] transition-all flex flex-col justify-between gap-3",
                  children: [
                    j.jsxs("div", {
                      children: [
                        j.jsxs("div", {
                          className: "flex items-center justify-between gap-2 mb-3",
                          children: [
                            j.jsx("span", {
                              className: `${READOUT} border px-2 py-0.5 text-[10px] ${getBadgeStyle(item.badge)}`,
                              children: item.badge,
                            }),
                            j.jsx("span", {
                              className: `${READOUT} text-[10px] text-ink-4`,
                              children: item.date,
                            }),
                          ],
                        }),
                        j.jsx("h3", {
                          className: "font-display text-base font-light leading-snug text-ink group-hover:text-white",
                          children: item.title,
                        }),
                        j.jsx("p", {
                          className: "mt-2 text-xs text-ink-3",
                          children: item.detail,
                        }),
                      ],
                    }),
                    j.jsxs("div", {
                      className: "flex items-center justify-between gap-2 pt-2 border-t border-white/10",
                      children: [
                        j.jsx("span", {
                          className: "text-xs text-ink-3 truncate",
                          children: item.org,
                        }),
                        j.jsx("span", {
                          className: `${READOUT} text-[10px] text-accent shrink-0`,
                          children: item.url ? "Verify / Link →" : "Details →",
                        }),
                      ],
                    }),
                  ],
                },
                item.id
              )
            ),
          }),
        ],
      }),
      }),

      // Modal Preview (sibling of blurred scroll container so fixed inset-0 covers full viewport)
      selected &&
        j.jsx("div", {
          className: "portfolio-modal-backdrop",
          onClick: () => setSelected(null),
          children: j.jsxs("div", {
            className: "portfolio-modal-card",
            onClick: (e) => e.stopPropagation(),
            children: [
              j.jsxs("div", {
                className: "flex items-start justify-between gap-4 border-b border-white/15 pb-4",
                children: [
                  j.jsxs("div", {
                    className: "flex flex-wrap items-center gap-2",
                    children: [
                      j.jsx("span", {
                        className: `${READOUT} border px-2 py-0.5 ${getBadgeStyle(selected.badge)}`,
                        children: selected.badge,
                      }),
                      j.jsx("span", {
                        className: `${READOUT} border border-white/20 px-2 py-0.5 text-ink-2`,
                        children: selected.date,
                      }),
                    ],
                  }),
                  j.jsx("button", {
                    type: "button",
                    onClick: () => setSelected(null),
                    className: `${READOUT} cursor-pointer border border-white/25 px-2.5 py-1 text-ink-2 hover:border-white hover:text-ink`,
                    children: "Close [Esc]",
                  }),
                ],
              }),
              j.jsx("h2", {
                className: "mt-5 font-display text-2xl font-extralight leading-tight text-white",
                children: selected.title,
              }),
              j.jsx("p", {
                className: `${READOUT} mt-2 text-ink-3`,
                children: selected.org,
              }),
              j.jsx("p", {
                className: "mt-4 text-sm leading-relaxed text-ink-2",
                children: selected.detail,
              }),
              selected.url &&
                j.jsxs("div", {
                  className: "mt-6 space-y-4",
                  children: [
                    j.jsx("a", {
                      href: selected.url,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: `${READOUT} cursor-pointer inline-block bg-white text-black px-4 py-2.5 hover:bg-white/90 transition-colors`,
                      children: `${selected.urlLabel || "Open Verification Link"} ↗`,
                    }),
                    j.jsxs("div", {
                      className: "mt-4 border border-white/15 bg-black/60",
                      children: [
                        j.jsxs("div", {
                          className: "flex items-center justify-between border-b border-white/10 px-3 py-1.5",
                          children: [
                            j.jsx("span", {
                              className: `${READOUT} text-[10px] text-ink-3`,
                              children: "Live Credential / Link Preview",
                            }),
                            j.jsx("a", {
                              href: selected.url,
                              target: "_blank",
                              rel: "noreferrer",
                              className: `${READOUT} text-[10px] text-accent hover:text-white`,
                              children: "Open Full Tab ↗",
                            }),
                          ],
                        }),
                        j.jsx("iframe", {
                          src: toPreviewUrl(selected.url),
                          title: selected.title,
                          className: "portfolio-modal-iframe",
                          loading: "lazy",
                          referrerPolicy: "no-referrer",
                        }),
                        j.jsx("p", {
                          className: "px-3 py-1.5 text-[10px] text-ink-4 border-t border-white/10",
                          children: "If the host blocks embedded previews (X-Frame-Options), use Open Verification Link ↗ above.",
                        }),
                      ],
                    }),
                  ],
                }),
            ],
          }),
        }),
    ],
  });
}
