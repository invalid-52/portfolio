import { F as READOUT, St as getReact, bt as getJsx, wt as interop, P as PILL } from "../index-D3k1s_9w.js";
import { f as cue, p as SwipeText, t as ProjectShell } from "../Project.shell-CvWw6I06.js";
import { r as aboutControl, t as aboutDelay } from "../about-Ch_2PEua.js";
import { CHAPTERS_NAV, IDENTITY } from "./data/atlas.data.js";
import IdentityCore from "./IdentityCore.js";
import { DesktopChapterRail, MobileChapterBar } from "./ChapterNavigation.js";
import IdentityNarrative from "./IdentityNarrative.js";
import SkillConstellation from "./SkillConstellation.js";
import SystemArchitecture from "./SystemArchitecture.js";
import EvolutionTimeline from "./EvolutionTimeline.js";
import ResearchChamber from "./ResearchChamber.js";
import CredentialOverview from "./CredentialOverview.js";
import LeadershipNarrative from "./LeadershipNarrative.js";
import ContactExperience from "./ContactExperience.js";

const R = interop(getReact(), 1);
const j = getJsx();

const CertsModal = R.lazy(() => import("../Certifications.js"));
const AchModal = R.lazy(() => import("../Achievements.js"));
const ResModal = R.lazy(() => import("../ResearchModal.js"));

const UNDERLINE_LINK =
  "font-display text-[28px] leading-none font-extralight tracking-[-0.03em] underline decoration-white/25 decoration-1 underline-offset-[0.2em] transition-colors group-hover:decoration-white max-md:text-[20px]";

function ScrollDownCue() {
  return j.jsx("div", {
    className:
      "pointer-events-none absolute right-8 bottom-14 left-8 grid grid-cols-12 gap-x-6 max-md:right-5 max-md:left-5 max-md:grid-cols-4 max-md:gap-x-4",
    children: j.jsx("span", {
      className: `${READOUT} col-span-3 col-start-8 overflow-hidden text-ink-3 transition-opacity duration-300 group-data-[scrolled]/project:opacity-0 max-md:col-start-1`,
      children: j.jsx("span", { className: "block", ...cue("cue"), children: "↓ Scroll down" }),
    }),
  });
}

export default function AboutExperience(props) {
  const ctrl = aboutControl.use();
  const veil = {
    dim: ctrl.veilDim,
    centre: ctrl.veilCentre,
    blur: ctrl.veilBlur,
    scrolled: ctrl.veilScrolled,
  };

  const [activeChapter, setActiveChapter] = R.useState("identity");
  const [scrollProgress, setScrollProgress] = R.useState(0);
  const [activeDomain, setActiveDomain] = R.useState("ai-ml");
  const [selectedTech, setSelectedTech] = R.useState(null);
  const [modalView, setModalView] = R.useState(null);
  const [resDocId, setResDocId] = R.useState(null);
  const [copied, setCopied] = R.useState(false);

  const rootRef = R.useRef(null);

  const copyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(IDENTITY.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  // Track scroll progress & active chapter via IntersectionObserver
  R.useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const scrollHost = el.closest(".overflow-y-auto") || window;

    const onScroll = () => {
      if (scrollHost === window) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      } else {
        const max = scrollHost.scrollHeight - scrollHost.clientHeight;
        setScrollProgress(max > 0 ? Math.min(1, Math.max(0, scrollHost.scrollTop / max)) : 0);
      }
    };

    scrollHost.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const sections = CHAPTERS_NAV.map((c) => document.getElementById(`atlas-${c.id}`)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveChapter(visible[0].target.id.replace("atlas-", ""));
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.35] }
    );
    sections.forEach((s) => io.observe(s));

    return () => {
      scrollHost.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const jumpTo = (id) => {
    const target = document.getElementById(`atlas-${id}`);
    if (target) {
      target.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      });
      setActiveChapter(id);
    }
  };

  const handlePresetChange = (preset) => {
    if (preset === "systems" || preset === "security") setActiveDomain("swe");
    else if (preset === "research") setActiveDomain("research");
    else if (preset === "evolution") setActiveDomain("data");
    else setActiveDomain("ai-ml");
  };

  const githubLink = IDENTITY.links[0];

  return j.jsxs(R.Fragment, {
    children: [
      j.jsx(ProjectShell, {
        ...props,
        back: false,
        landing: aboutDelay(ctrl),
        overlay: j.jsx(ScrollDownCue, {}),
        veil: veil,
        children: j.jsxs("article", {
          ref: rootRef,
          className: "atlas-root",
          ...cue("page"),
          children: [
            j.jsx("span", { hidden: true, ...cue("back") }),
            j.jsx("span", { hidden: true, ...cue("media") }),

            // 1. PRESERVED ATRIUM ABOUT HERO (Exact right-aligned layout over the 3D Atrium scene)
            j.jsx("div", {
              className: "grid grid-cols-12 gap-x-6 px-8 max-md:grid-cols-4 max-md:gap-x-4 max-md:px-5",
              children: j.jsxs("section", {
                className:
                  "col-span-5 col-start-8 max-md:col-span-4 max-md:col-start-1 grid min-h-[100vh] content-start justify-items-start pt-[34vh] max-md:pt-[60vh]",
                children: [
                  j.jsx("span", {
                    className: "overflow-hidden",
                    children: j.jsxs("span", {
                      className: `${READOUT} block text-ink-2`,
                      ...cue("facts"),
                      children: [
                        j.jsx("span", { className: "text-accent", children: "▪ " }),
                        "B.Tech CSE (Data Science) @ PVPSIT • Selected: IonCure Research Intern",
                      ],
                    }),
                  }),
                  j.jsx("h1", {
                    className:
                      "font-display font-extralight leading-[0.95] tracking-[-0.03em] text-balance mt-6 text-[56px] max-md:mt-4 max-md:text-[34px]",
                    ...cue("title"),
                    children: "AI, data science, and full-stack systems.",
                  }),
                  j.jsx("div", {
                    className: "mt-12 w-full max-md:mt-6",
                    ...cue("meta"),
                    children: j.jsxs("div", {
                      className:
                        "grid w-full grid-cols-2 gap-x-12 max-md:grid-cols-[auto_auto] max-md:justify-start max-md:gap-x-7",
                      children: [
                        j.jsxs("div", {
                          className: "grid content-start justify-items-start gap-4 max-md:gap-2.5",
                          children: [
                            j.jsx("span", { className: `${READOUT} text-ink-3`, children: "[ Email ]" }),
                            j.jsxs("button", {
                              type: "button",
                              onClick: copyEmail,
                              className: "group pointer-events-auto grid cursor-pointer justify-items-start gap-3 text-left max-md:gap-2",
                              children: [
                                j.jsx("span", { className: UNDERLINE_LINK, children: IDENTITY.email }),
                                j.jsx("span", {
                                  className: `${READOUT} text-ink-3`,
                                  ...cue("text"),
                                  children: j.jsx(SwipeText, { text: copied ? "Copied ✓" : "Click to copy ⧉" }),
                                }),
                              ],
                            }),
                          ],
                        }),
                        j.jsxs("div", {
                          className: "grid content-start justify-items-start gap-4 max-md:gap-2.5",
                          children: [
                            j.jsx("span", { className: `${READOUT} text-ink-3`, children: "[ GitHub ]" }),
                            j.jsxs("a", {
                              href: githubLink.url,
                              target: "_blank",
                              rel: "noopener noreferrer",
                              className: "group pointer-events-auto grid justify-items-start gap-3 max-md:gap-2",
                              children: [
                                j.jsx("span", { className: UNDERLINE_LINK, children: githubLink.handle }),
                                j.jsx("span", {
                                  className: `${READOUT} text-ink-3`,
                                  children: j.jsx(SwipeText, { text: "Visit GitHub ↗" }),
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            }),

            // 2. BELOW THE FOLD — THE IDENTITY ATLAS (Blended with blurred dark surface over the 3D Atrium)
            j.jsxs("div", {
              className: "atlas-backdrop-band",
              children: [
                j.jsx(MobileChapterBar, { activeId: activeChapter, onJump: jumpTo }),

                j.jsx("div", {
                  className: "atlas-container pt-12 pb-24",
                  ...cue("next"),
                  children: j.jsxs("div", {
                className: "atlas-shell-grid",
                children: [
                  j.jsx(DesktopChapterRail, {
                    activeId: activeChapter,
                    scrollProgress: scrollProgress,
                    onJump: jumpTo,
                  }),

                  j.jsxs("main", {
                    className: "min-w-0",
                    children: [
                      // CHAPTER I — IDENTITY CORE
                      j.jsxs("section", {
                        id: "atlas-identity",
                        className: "atlas-chapter pt-0",
                        "aria-labelledby": "heading-identity",
                        children: [
                          j.jsx("span", { className: "atlas-micro text-accent block mb-3", children: "01 // THE IDENTITY ATLAS" }),
                          j.jsxs("div", {
                            className: "atlas-hero-grid",
                            children: [
                              j.jsxs("div", {
                                children: [
                                  j.jsx("h2", {
                                    id: "heading-identity",
                                    className: "atlas-display text-[32px] sm:text-[42px] md:text-[54px]",
                                    children: IDENTITY.name,
                                  }),
                                  j.jsx("p", {
                                    className: "mt-4 text-base text-ink-2 max-w-2xl",
                                    children: IDENTITY.tagline,
                                  }),
                                  j.jsx("p", {
                                    className: "mt-3 text-sm leading-relaxed text-ink-3 max-w-2xl",
                                    children: IDENTITY.intro,
                                  }),
                                  j.jsx("div", {
                                    className: "mt-5 flex flex-wrap gap-1.5",
                                    children: IDENTITY.descriptors.map((desc) =>
                                      j.jsx(
                                        "span",
                                        {
                                          className: `${READOUT} ${PILL} border border-white/20 px-2.5 py-1 text-[10px] text-ink-2`,
                                          children: desc,
                                        },
                                        desc
                                      )
                                    ),
                                  }),
                                ],
                              }),
                              j.jsx(IdentityCore, {
                                activeDomain: activeDomain,
                                activeChapter: activeChapter,
                                selectedTech: selectedTech,
                                scrollProgress: scrollProgress,
                              }),
                            ],
                          }),
                        ],
                      }),

                      j.jsx(IdentityNarrative, { onPresetChange: handlePresetChange }),

                      j.jsx(SkillConstellation, {
                        activeDomain: activeDomain,
                        onDomainChange: setActiveDomain,
                        selectedTech: selectedTech,
                        onSelectTech: setSelectedTech,
                      }),

                      j.jsx(SystemArchitecture, {}),

                      j.jsx(EvolutionTimeline, {}),

                      j.jsx(ResearchChamber, { onOpenResearchModal: (id) => setResDocId(id) }),

                      j.jsx(CredentialOverview, {
                        onOpenCerts: () => setModalView("certs"),
                        onOpenAchievements: () => setModalView("ach"),
                      }),

                      j.jsx(LeadershipNarrative, {}),

                      j.jsx(ContactExperience, {
                        onOpenCerts: () => setModalView("certs"),
                        onJumpResearch: () => jumpTo("research"),
                      }),
                    ],
                  }),
                ],
              }),
            }),
              ],
            }),
          ],
        }),
      }),

      modalView === "certs" &&
        j.jsx(R.Suspense, {
          fallback: null,
          children: j.jsx(CertsModal, { onClose: () => setModalView(null) }),
        }),
      modalView === "ach" &&
        j.jsx(R.Suspense, {
          fallback: null,
          children: j.jsx(AchModal, { onClose: () => setModalView(null) }),
        }),
      resDocId &&
        j.jsx(R.Suspense, {
          fallback: null,
          children: j.jsx(ResModal, {
            docId: resDocId,
            onSelectId: setResDocId,
            onClose: () => setResDocId(null),
          }),
        }),
    ],
  });
}
