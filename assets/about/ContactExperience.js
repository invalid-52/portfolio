import { St as getReact, bt as getJsx, wt as interop, W as goWork } from "../index-D3k1s_9w.js";
import { IDENTITY } from "./data/atlas.data.js";

const R = interop(getReact(), 1);
const j = getJsx();

export default function ContactExperience({ onOpenCerts, onJumpResearch }) {
  const [copyState, setCopyState] = R.useState("idle");

  const copyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(IDENTITY.email);
        setCopyState("copied");
      } else {
        setCopyState("failed");
      }
    } catch {
      setCopyState("failed");
    }
    window.setTimeout(() => setCopyState("idle"), 2400);
  };

  return j.jsxs("section", {
    id: "atlas-connect",
    className: "atlas-chapter pb-20",
    "aria-labelledby": "heading-connect",
    children: [
      j.jsx("span", { className: "atlas-micro block mb-3", children: "09 // CLOSING STATEMENT" }),
      j.jsx("h2", {
        id: "heading-connect",
        className: "atlas-display text-[32px] md:text-[54px] max-w-4xl",
        children: "Engineering systems. Exploring intelligence. Building what comes next.",
      }),

      j.jsxs("div", {
        className: "mt-8 atlas-two-col",
        children: [
          j.jsxs("div", {
            className: "atlas-panel flex flex-col justify-between gap-4",
            children: [
              j.jsxs("div", {
                children: [
                  j.jsx("span", { className: "atlas-micro block mb-2", children: "Direct Contact" }),
                  j.jsx("div", { className: "font-display text-2xl text-white break-all", children: IDENTITY.email }),
                  j.jsx("p", { className: "text-xs text-ink-3 mt-1", children: IDENTITY.location }),
                ],
              }),
              j.jsxs("div", {
                className: "flex flex-wrap gap-2",
                children: [
                  j.jsx("button", {
                    type: "button",
                    onClick: copyEmail,
                    className: "atlas-btn",
                    "data-active": copyState === "copied" ? "true" : "false",
                    children:
                      copyState === "copied"
                        ? "Email Copied ✓"
                        : copyState === "failed"
                        ? "Copy Unavailable — Use mailto ↗"
                        : "Copy Email ⧉",
                  }),
                  j.jsx("a", {
                    href: `mailto:${IDENTITY.email}`,
                    className: "atlas-btn",
                    children: "Open Mail Client ↗",
                  }),
                ],
              }),
            ],
          }),

          j.jsxs("div", {
            className: "atlas-panel flex flex-col justify-between gap-4",
            children: [
              j.jsx("span", { className: "atlas-micro block", children: "Explore Further" }),
              j.jsxs("div", {
                className: "flex flex-wrap gap-2",
                children: [
                  j.jsx("button", { type: "button", onClick: goWork, className: "atlas-btn", "data-active": "true", children: "Explore Projects →" }),
                  j.jsx("button", { type: "button", onClick: onOpenCerts, className: "atlas-btn", children: "View Credentials ↗" }),
                  j.jsx("button", { type: "button", onClick: onJumpResearch, className: "atlas-btn", children: "Explore Research ↑" }),
                ],
              }),
              j.jsx("div", {
                className: "flex flex-wrap gap-1.5 pt-2 border-t border-white/10",
                children: IDENTITY.links.map((l) =>
                  j.jsx(
                    "a",
                    {
                      href: l.url,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "atlas-btn",
                      children: `${l.label} ↗`,
                    },
                    l.label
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
