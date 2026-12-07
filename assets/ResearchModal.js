import { F as READOUT, St as getReact, bt as getJsx, wt as interop } from "./index-D3k1s_9w.js";

const R = interop(getReact(), 1);
const j = getJsx();

export const RESEARCH_DOCS = [
  {
    id: "e2-stif",
    title: "E²-STIF",
    subtitle: "Wildfire Pre-Ignition Framework (v1.0.0, June 12, 2026)",
    kind: "Research Proposal • Document",
    summary:
      "ESP32 and LoRaWAN ground sensors fused with Sentinel-2 satellite imagery into a Vision Transformer (ViT) and temporal-attention model targeting 10-day, 10 m wildfire pre-ignition prediction for Nallamala Forest using NDVI/NDMI indices.",
    url: "https://drive.google.com/file/d/1mWMIz3O8vMegZlBPwFieb0znaaaKCSOa/view?usp=sharing",
  },
  {
    id: "navisense360",
    title: "NaviSense360 + SwarmHeal",
    subtitle: "36-Page Autonomous Road Sensing & Rover Dispatch Architecture",
    kind: "Research Proposal • 36 Pages",
    summary:
      "Multi-vehicle road sensing, consensus, and 'Truth Engine' computing Road Health, Credit, and Risk indices, paired with autonomous repair-rover dispatch.",
    url: "https://drive.google.com/file/d/1WMn7XvtgXBR27qrYUxYICT2QjcuNb6wI/view?usp=sharing",
  },
  {
    id: "aura-fridge",
    title: "AURA-FRIDGE Ω",
    subtitle: "Doctor-Nurse Dual AI & Assistive Cold-Chain Architecture",
    kind: "Research Proposal • Concept",
    summary:
      "Doctor-Nurse dual AI architecture with Smart Pucks, Adaptive Accessibility Bucket, Warm Spine, and Digital Twin (estimated MVP bill of materials ₹14,400; concept/proposal only, no prototype built).",
    url: "https://drive.google.com/file/d/1bUu7vHBXXp-OfsGAJNeswDjR5-zTY95J/view?usp=sharing",
  },
];

export default function ResearchModal({ docId, onSelectId, onClose }) {
  const doc = RESEARCH_DOCS.find((d) => d.id === docId) || null;
  R.useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!doc) return null;

  return j.jsx("div", {
    onWheel: (e) => e.stopPropagation(),
    className: "portfolio-modal-backdrop pointer-events-auto text-ink",
    onClick: onClose,
    children: j.jsxs("div", {
      className: "portfolio-modal-card",
      onClick: (e) => e.stopPropagation(),
      children: [
        j.jsxs("div", {
          className: "flex items-start justify-between gap-4 border-b border-white/15 pb-4",
          children: [
            j.jsx("span", { className: `${READOUT} text-accent`, children: doc.kind }),
            j.jsx("button", {
              type: "button",
              onClick: onClose,
              className: `${READOUT} cursor-pointer border border-white/25 px-2.5 py-1 text-ink-2 hover:border-white hover:text-ink`,
              children: "Close [Esc]",
            }),
          ],
        }),
        j.jsx("h2", {
          className: "mt-5 font-display text-2xl md:text-3xl font-extralight leading-tight text-white",
          children: doc.title,
        }),
        j.jsx("p", {
          className: `${READOUT} mt-2 text-ink-3`,
          children: doc.subtitle,
        }),
        j.jsx("p", {
          className: "mt-4 text-sm leading-relaxed text-ink-2",
          children: doc.summary,
        }),
        j.jsxs("div", {
          className: "mt-6 flex flex-wrap items-center gap-3",
          children: [
            doc.url
              ? j.jsx("a", {
                  href: doc.url,
                  target: "_blank",
                  rel: "noreferrer",
                  className: `${READOUT} bg-white text-black px-4 py-2.5 hover:bg-white/90 transition-colors`,
                  children: "Open Research Document (Drive) ↗",
                })
              : j.jsx("span", {
                  className: `${READOUT} border border-dashed border-white/25 px-4 py-2.5 text-ink-3`,
                  children: "Proposal Document (No Public Link)",
                }),
          ],
        }),
        j.jsxs("div", {
          className: "mt-6 border-t border-white/15 pt-4",
          children: [
            j.jsx("span", {
              className: `${READOUT} text-ink-4 block mb-2`,
              children: "[ All Research Documents & Proposals ]",
            }),
            j.jsx("div", {
              className: "flex flex-wrap gap-1.5",
              children: RESEARCH_DOCS.map((d) =>
                j.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => onSelectId(d.id),
                    className: `${READOUT} cursor-pointer border px-2.5 py-1 text-[10px] transition-colors ${
                      d.id === doc.id
                        ? "border-white bg-white text-black"
                        : "border-white/20 text-ink-3 hover:border-white/50 hover:text-ink"
                    }`,
                    children: d.title,
                  },
                  d.id
                )
              ),
            }),
          ],
        }),
      ],
    }),
  });
}
