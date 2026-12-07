import { St as getReact, bt as getJsx, wt as interop } from "../index-D3k1s_9w.js";
import { ACHIEVEMENTS, CERTIFICATIONS, CERT_STACKS } from "./data/atlas.data.js";

const R = interop(getReact(), 1);
const j = getJsx();

export default function CredentialOverview({ onOpenCerts, onOpenAchievements }) {
  const [selectedStack, setSelectedStack] = R.useState("industry");

  const stackCerts = R.useMemo(
    () => CERTIFICATIONS.filter((c) => c.stack === selectedStack).slice(0, 6),
    [selectedStack]
  );

  const featuredHackathons = R.useMemo(
    () => ACHIEVEMENTS.filter((a) => a.category === "hackathons").slice(0, 4),
    []
  );

  return j.jsxs("section", {
    id: "atlas-credentials",
    className: "atlas-chapter",
    "aria-labelledby": "heading-credentials",
    children: [
      j.jsxs("div", {
        className: "flex flex-wrap items-end justify-between gap-4 mb-6",
        children: [
          j.jsxs("div", {
            children: [
              j.jsx("span", { className: "atlas-micro block mb-2", children: "07 // CREDENTIAL & ACHIEVEMENT INTELLIGENCE" }),
              j.jsx("h2", {
                id: "heading-credentials",
                className: "atlas-display text-[28px] md:text-[42px]",
                children: "Verified Credentials & Honors",
              }),
            ],
          }),
          j.jsxs("div", {
            className: "flex flex-wrap gap-2",
            children: [
              j.jsx("button", { type: "button", onClick: onOpenCerts, className: "atlas-btn", "data-active": "true", children: `All ${CERTIFICATIONS.length} Credentials ↗` }),
              j.jsx("button", { type: "button", onClick: onOpenAchievements, className: "atlas-btn", children: `All ${ACHIEVEMENTS.length} Achievements ↗` }),
            ],
          }),
        ],
      }),

      // Dated Competitive Programming Snapshot (explicitly dated, no fabricated live claims)
      j.jsxs("div", {
        className: "atlas-three-col mb-5",
        children: [
          j.jsxs("div", {
            className: "atlas-panel",
            children: [
              j.jsx("span", { className: "atlas-micro text-accent block", children: "LEETCODE (PROFILE SNAPSHOT)" }),
              j.jsx("div", { className: "font-display text-2xl text-white mt-1", children: "Guardian • 2,271" }),
              j.jsx("p", { className: "text-xs text-ink-3 mt-1", children: "477 solved (105 Hard) • 13 contests • Primarily Java (snapshot supplied; verify live profile)" }),
            ],
          }),
          j.jsxs("div", {
            className: "atlas-panel",
            children: [
              j.jsx("span", { className: "atlas-micro text-accent block", children: "CODECHEF (PROFILE SNAPSHOT)" }),
              j.jsx("div", { className: "font-display text-2xl text-white mt-1", children: "2-Star • 1,550" }),
              j.jsx("p", { className: "text-xs text-ink-3 mt-1", children: "500+ solved across 16 rated contests" }),
            ],
          }),
          j.jsxs("div", {
            className: "atlas-panel",
            children: [
              j.jsx("span", { className: "atlas-micro text-accent block", children: "SMARTINTERVIEWS" }),
              j.jsx("div", { className: "font-display text-2xl text-white mt-1", children: "Diamond SmartCoder" }),
              j.jsx("p", { className: "text-xs text-ink-3 mt-1", children: "5 of 6 solved in Phase 2 internal contest" }),
            ],
          }),
        ],
      }),

      // Domain-grouped Credentials + Hackathon Honors
      j.jsxs("div", {
        className: "atlas-two-col",
        children: [
          j.jsxs("div", {
            className: "atlas-panel",
            children: [
              j.jsx("span", { className: "atlas-micro block mb-3", children: "Explore Credentials by Domain" }),
              j.jsx("div", {
                className: "flex flex-wrap gap-1.5 mb-4",
                children: CERT_STACKS.filter((s) => s.id !== "all").map((st) =>
                  j.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => setSelectedStack(st.id),
                      className: "atlas-btn",
                      "data-active": selectedStack === st.id ? "true" : "false",
                      children: [st.short, ` (${st.count})`],
                    },
                    st.id
                  )
                ),
              }),
              j.jsx("div", {
                className: "grid gap-2",
                children: stackCerts.map((c) =>
                  j.jsxs(
                    "a",
                    {
                      href: c.url,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "min-w-0 border border-white/15 px-3 py-2.5 flex items-center justify-between gap-3 text-xs text-ink-2 hover:border-white hover:text-white",
                      children: [
                        j.jsx("span", { className: "min-w-0 flex-1 truncate", children: c.title }),
                        j.jsx("span", { className: "atlas-micro text-[10px] text-accent shrink-0", children: `${c.issuer} ↗` }),
                      ],
                    },
                    c.num
                  )
                ),
              }),
            ],
          }),

          j.jsxs("div", {
            className: "atlas-panel",
            children: [
              j.jsx("span", { className: "atlas-micro block mb-3", children: "Featured Hackathon Podiums & Shortlists" }),
              j.jsx("div", {
                className: "grid gap-2.5",
                children: featuredHackathons.map((h) =>
                  j.jsxs(
                    "div",
                    {
                      className: "border border-white/15 p-3",
                      children: [
                        j.jsxs("div", {
                          className: "flex items-center justify-between gap-2",
                          children: [
                            j.jsx("span", { className: "atlas-micro text-accent", children: h.badge }),
                            j.jsx("span", { className: "atlas-micro text-[10px]", children: h.date }),
                          ],
                        }),
                        j.jsx("div", { className: "font-display text-base text-white mt-1", children: h.title }),
                        j.jsx("p", { className: "text-xs text-ink-3 mt-1", children: h.detail }),
                      ],
                    },
                    h.id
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
