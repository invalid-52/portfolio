import { bt as getJsx, Y as goProject, J as PROJECTS_LIST } from "../index-D3k1s_9w.js";
import { CERTIFICATIONS, DOMAINS, TECHNOLOGIES } from "./data/atlas.data.js";

const j = getJsx();

export default function SkillInspector({ selectedTech, selectedDomain, onSelectTech, onClear }) {
  const domainObj = DOMAINS.find((d) => d.id === (selectedTech?.domain || selectedDomain));

  if (!selectedTech && !domainObj) {
    return j.jsxs("aside", {
      className: "atlas-panel",
      "aria-live": "polite",
      children: [
        j.jsx("span", { className: "atlas-micro block mb-2", children: "[ SKILL INTELLIGENCE INSPECTOR ]" }),
        j.jsx("p", {
          className: "text-sm text-ink-2",
          children: "Select any domain cluster or technology node to inspect its practical application, connected skills, verified projects, and supporting credentials.",
        }),
      ],
    });
  }

  if (!selectedTech && domainObj) {
    const domainTechs = TECHNOLOGIES.filter((t) => t.domain === domainObj.id);
    return j.jsxs("aside", {
      className: "atlas-panel",
      "aria-live": "polite",
      children: [
        j.jsxs("div", {
          className: "flex items-start justify-between gap-2 pb-3 border-b border-white/10",
          children: [
            j.jsxs("div", {
              children: [
                j.jsx("span", { className: "atlas-micro text-accent block", children: "DOMAIN CLUSTER" }),
                j.jsx("h3", { className: "font-display text-xl font-light text-white mt-1", children: domainObj.label }),
              ],
            }),
            j.jsx("button", {
              type: "button",
              className: "atlas-micro cursor-pointer border border-white/25 px-2 py-1 hover:border-white",
              onClick: onClear,
              children: "Reset",
            }),
          ],
        }),
        j.jsx("p", { className: "mt-3 text-xs leading-relaxed text-ink-2", children: domainObj.summary }),
        j.jsxs("div", {
          className: "mt-4",
          children: [
            j.jsx("span", { className: "atlas-micro block mb-2", children: `Technologies in Domain (${domainTechs.length})` }),
            j.jsx("div", {
              className: "flex flex-wrap gap-1.5",
              children: domainTechs.map((t) =>
                j.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => onSelectTech(t),
                    className: "atlas-micro cursor-pointer border border-white/25 px-2.5 py-1 text-[10px] text-ink hover:bg-white hover:text-black transition-colors",
                    children: t.name,
                  },
                  t.id
                )
              ),
            }),
          ],
        }),
      ],
    });
  }

  const relatedNodes = (selectedTech.related || [])
    .map((id) => TECHNOLOGIES.find((t) => t.id === id))
    .filter(Boolean);

  const matchingCerts = CERTIFICATIONS.filter((c) =>
    (selectedTech.certKeywords || []).some((kw) => c.title.toLowerCase().includes(kw.toLowerCase()) || c.issuer.toLowerCase().includes(kw.toLowerCase()))
  ).slice(0, 4);

  return j.jsxs("aside", {
    className: "atlas-panel",
    "aria-live": "polite",
    children: [
      j.jsxs("div", {
        className: "flex items-start justify-between gap-2 pb-3 border-b border-white/10",
        children: [
          j.jsxs("div", {
            children: [
              j.jsx("span", { className: "atlas-micro text-accent block", children: domainObj?.label || selectedTech.domain }),
              j.jsx("h3", { className: "font-display text-2xl font-light text-white mt-1", children: selectedTech.name }),
              j.jsx("span", { className: "atlas-micro block mt-1", children: `Evidence Tier: ${selectedTech.tier}` }),
            ],
          }),
          j.jsx("button", {
            type: "button",
            className: "atlas-micro cursor-pointer border border-white/25 px-2 py-1 hover:border-white",
            onClick: onClear,
            children: "Clear",
          }),
        ],
      }),

      j.jsxs("div", {
        className: "mt-4 space-y-4",
        children: [
          j.jsxs("div", {
            children: [
              j.jsx("span", { className: "atlas-micro block mb-1", children: "Practical Application" }),
              j.jsx("p", { className: "text-xs leading-relaxed text-ink-2", children: selectedTech.application }),
            ],
          }),

          relatedNodes.length > 0 &&
            j.jsxs("div", {
              children: [
                j.jsx("span", { className: "atlas-micro block mb-1.5", children: "Connected Technologies" }),
                j.jsx("div", {
                  className: "flex flex-wrap gap-1.5",
                  children: relatedNodes.map((rn) =>
                    j.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => onSelectTech(rn),
                        className: "atlas-micro cursor-pointer border border-white/20 px-2 py-0.5 text-[10px] text-ink-2 hover:border-white hover:text-white",
                        children: `→ ${rn.name}`,
                      },
                      rn.id
                    )
                  ),
                }),
              ],
            }),

          selectedTech.projects.length > 0 &&
            j.jsxs("div", {
              children: [
                j.jsx("span", { className: "atlas-micro block mb-1.5", children: "Associated Projects & Research" }),
                j.jsx("div", {
                  className: "flex flex-wrap gap-1.5",
                  children: selectedTech.projects.map((p) => {
                    const idx = PROJECTS_LIST.findIndex((item) => item.id === p.slot);
                    return idx >= 0
                      ? j.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: () => goProject(idx),
                            className: "atlas-micro cursor-pointer border border-white/40 bg-white/10 px-2.5 py-1 text-[10px] text-white hover:bg-white hover:text-black",
                            children: `Open ${p.title} ↗`,
                          },
                          p.slot
                        )
                      : j.jsx(
                          "span",
                          { className: "atlas-micro border border-white/20 px-2 py-0.5 text-[10px]", children: p.title },
                          p.title
                        );
                  }),
                }),
              ],
            }),

          selectedTech.experience.length > 0 &&
            j.jsxs("div", {
              children: [
                j.jsx("span", { className: "atlas-micro block mb-1", children: "Verified Experience" }),
                j.jsx("ul", {
                  className: "space-y-1 text-xs text-ink-2",
                  children: selectedTech.experience.map((ex) => j.jsx("li", { children: `▪ ${ex}` }, ex)),
                }),
              ],
            }),

          matchingCerts.length > 0 &&
            j.jsxs("div", {
              children: [
                j.jsx("span", { className: "atlas-micro block mb-1.5", children: "Supporting Credentials" }),
                j.jsx("div", {
                  className: "space-y-1.5",
                  children: matchingCerts.map((c) =>
                    j.jsx(
                      "a",
                      {
                        href: c.url,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "block border border-white/15 px-2.5 py-1.5 text-[11px] text-ink-2 hover:border-white hover:text-white",
                        children: `${c.title} (${c.issuer}) ↗`,
                      },
                      c.num
                    )
                  ),
                }),
              ],
            }),
        ],
      }),
    ],
  });
}
