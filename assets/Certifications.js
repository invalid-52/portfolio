import { F as READOUT, P as PILL, St as getReact, bt as getJsx, wt as interop } from "./index-D3k1s_9w.js";
import { CERTIFICATIONS, CERT_STACKS, OTHER_LINKS } from "./certifications.data.js";

const R = interop(getReact(), 1);
const j = getJsx();

function getHostLabel(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "credential";
  }
}

function toPreviewUrl(url) {
  if (!url) return "";
  const m = /drive\.google\.com\/file\/d\/([^/]+)/.exec(url);
  if (m) return `https://drive.google.com/file/d/${m[1]}/preview`;
  return url;
}

function getStackLabel(stackId) {
  return CERT_STACKS.find((s) => s.id === stackId)?.short || stackId;
}

export default function Certifications({ onClose }) {
  const [activeStack, setActiveStack] = R.useState("all");
  const [query, setQuery] = R.useState("");
  const [selected, setSelected] = R.useState(null);
  const [copied, setCopied] = R.useState(false);
  const [showPreview, setShowPreview] = R.useState(true);

  const filtered = R.useMemo(() => {
    const q = query.trim().toLowerCase();
    return CERTIFICATIONS.filter((c) => {
      if (activeStack !== "all" && c.stack !== activeStack) return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        String(c.num).includes(q) ||
        getStackLabel(c.stack).toLowerCase().includes(q)
      );
    });
  }, [activeStack, query]);

  R.useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        if (selected) setSelected(null);
        else onClose?.();
      } else if (selected && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
        const idx = filtered.findIndex((c) => c.num === selected.num);
        if (idx >= 0 && filtered.length > 1) {
          const nextIdx = e.key === "ArrowRight" ? (idx + 1) % filtered.length : (idx - 1 + filtered.length) % filtered.length;
          setSelected(filtered[nextIdx]);
          setCopied(false);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected, filtered, onClose]);

  const copyUrl = (url) => {
    navigator.clipboard?.writeText(url);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const selectedIndex = selected ? filtered.findIndex((c) => c.num === selected.num) : -1;

  return j.jsxs(R.Fragment, {
    children: [
      j.jsx("div", {
        onWheel: (e) => e.stopPropagation(),
        className: "pointer-events-auto fixed inset-0 z-30 overflow-y-auto bg-black/82 backdrop-blur-md text-ink",
        children: j.jsxs("div", {
          className: "mx-auto max-w-6xl px-6 py-10 md:px-10 md:py-12",
        children: [
          // Top Bar
          j.jsxs("div", {
            className: "flex flex-wrap items-start justify-between gap-4 border-b border-white/15 pb-6",
            children: [
              j.jsxs("div", {
                children: [
                  j.jsx("span", {
                    className: `${READOUT} text-ink-3 block mb-2`,
                    children: "[ Verified Credentials • Modular Stack Index ]",
                  }),
                  j.jsx("h1", {
                    className: "font-display text-[36px] md:text-[52px] font-extralight leading-[0.95] tracking-[-0.03em]",
                    children: "Certifications & Badges",
                  }),
                  j.jsx("p", {
                    className: "mt-3 text-sm text-ink-2 max-w-2xl",
                    children: "110 unique industry, cloud, data science, cybersecurity, university, and systems credentials — organized by stack with instant verification modal previews.",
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

          // Other Profile Links Bar
          j.jsxs("div", {
            className: "mt-5 flex flex-wrap items-center gap-2 border-b border-white/10 pb-5",
            children: [
              j.jsx("span", {
                className: `${READOUT} text-ink-4 mr-2`,
                children: "[ Other Links ]",
              }),
              OTHER_LINKS.map((link) =>
                j.jsx(
                  "a",
                  {
                    href: link.url,
                    target: "_blank",
                    rel: "noreferrer",
                    className: `${READOUT} ${PILL} border border-white/20 px-2.5 py-1 text-ink-2 hover:border-white/60 hover:text-ink transition-colors`,
                    children: `${link.label} ↗`,
                  },
                  link.label
                )
              ),
            ],
          }),

          // Stack Filter Tabs + Search
          j.jsxs("div", {
            className: "mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between",
            children: [
              j.jsx("div", {
                className: "flex flex-wrap gap-1.5",
                children: CERT_STACKS.map((stack) => {
                  const active = activeStack === stack.id;
                  return j.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => setActiveStack(stack.id),
                      className: `${READOUT} cursor-pointer border px-3 py-1.5 transition-colors ${
                        active
                          ? "border-white bg-white text-black"
                          : "border-white/20 text-ink-2 hover:border-white/50 hover:text-ink"
                      }`,
                      children: [
                        stack.short,
                        j.jsx("span", {
                          className: `ml-1.5 ${active ? "text-black/70" : "text-ink-4"}`,
                          children: `(${stack.count})`,
                        }),
                      ],
                    },
                    stack.id
                  );
                }),
              }),
              j.jsx("input", {
                type: "search",
                value: query,
                onChange: (e) => setQuery(e.target.value),
                placeholder: "Search certifications...",
                className: "w-full md:w-72 border border-white/25 bg-black/60 px-3 py-2 text-xs text-ink placeholder:text-ink-4 focus:border-white focus:outline-none",
              }),
            ],
          }),

          // Results count
          j.jsxs("div", {
            className: `${READOUT} mt-5 text-ink-3 flex items-center justify-between`,
            children: [
              j.jsx("span", {
                children: `Showing ${filtered.length} of ${CERTIFICATIONS.length} credentials`,
              }),
              j.jsx("span", {
                className: "hidden md:inline text-ink-4",
                children: "Click any card for modal preview & verification links",
              }),
            ],
          }),

          // Modular Grid
          filtered.length === 0
            ? j.jsx("div", {
                className: "mt-10 border border-dashed border-white/20 p-10 text-center text-ink-3",
                children: "No certifications match your filter.",
              })
            : j.jsx("div", {
                className: "mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3",
                children: filtered.map((cert) =>
                  j.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => {
                        setSelected(cert);
                        setCopied(false);
                      },
                      className: "group cursor-pointer text-left border border-white/15 bg-white/[0.02] p-4 hover:border-white/55 hover:bg-white/[0.06] transition-all flex flex-col justify-between gap-3",
                      children: [
                        j.jsxs("div", {
                          children: [
                            j.jsxs("div", {
                              className: "flex items-center justify-between gap-2 mb-2",
                              children: [
                                j.jsx("span", {
                                  className: `${READOUT} text-ink-4`,
                                  children: `#${String(cert.num).padStart(3, "0")}`,
                                }),
                                j.jsx("span", {
                                  className: `${READOUT} border border-white/15 px-1.5 py-0.5 text-[10px] text-ink-3`,
                                  children: getStackLabel(cert.stack),
                                }),
                              ],
                            }),
                            j.jsx("h3", {
                              className: "font-display text-base font-light leading-snug text-ink group-hover:text-white",
                              children: cert.title,
                            }),
                          ],
                        }),
                        j.jsxs("div", {
                          className: "flex items-center justify-between gap-2 pt-2 border-t border-white/10",
                          children: [
                            j.jsx("span", {
                              className: "text-xs text-ink-3 truncate",
                              children: cert.issuer,
                            }),
                            j.jsx("span", {
                              className: `${READOUT} text-[10px] text-accent shrink-0`,
                              children: "Preview →",
                            }),
                          ],
                        }),
                      ],
                    },
                    cert.num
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
              // Modal Header
              j.jsxs("div", {
                className: "flex items-start justify-between gap-4 border-b border-white/15 pb-4",
                children: [
                  j.jsxs("div", {
                    className: "flex flex-wrap items-center gap-2",
                    children: [
                      j.jsx("span", {
                        className: `${READOUT} text-accent`,
                        children: `CREDENTIAL #${String(selected.num).padStart(3, "0")}`,
                      }),
                      j.jsx("span", {
                        className: `${READOUT} border border-white/20 px-2 py-0.5 text-ink-2`,
                        children: CERT_STACKS.find((s) => s.id === selected.stack)?.label || selected.stack,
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

              // Modal Body
              j.jsxs("div", {
                className: "mt-5",
                children: [
                  j.jsx("h2", {
                    className: "font-display text-2xl md:text-3xl font-extralight leading-tight text-white",
                    children: selected.title,
                  }),
                  j.jsxs("div", {
                    className: "mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 border border-white/10 bg-white/[0.02] p-4",
                    children: [
                      j.jsxs("div", {
                        children: [
                          j.jsx("span", { className: `${READOUT} text-ink-4 block`, children: "Issuer" }),
                          j.jsx("span", { className: "text-sm text-ink mt-0.5 block", children: selected.issuer }),
                        ],
                      }),
                      j.jsxs("div", {
                        children: [
                          j.jsx("span", { className: `${READOUT} text-ink-4 block`, children: "Verification Host" }),
                          j.jsx("span", { className: "text-sm text-ink mt-0.5 block", children: getHostLabel(selected.url) }),
                        ],
                      }),
                    ],
                  }),

                  // Verification URL box
                  j.jsxs("div", {
                    className: "mt-4 border border-white/10 bg-black/50 p-3",
                    children: [
                      j.jsx("span", { className: `${READOUT} text-ink-4 block mb-1`, children: "Verification Link" }),
                      j.jsx("p", {
                        className: "text-xs text-ink-2 break-all font-mono",
                        children: selected.url,
                      }),
                    ],
                  }),

                  // Action Buttons
                  j.jsxs("div", {
                    className: "mt-5 flex flex-wrap gap-2.5",
                    children: [
                      j.jsx("a", {
                        href: selected.url,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: `${READOUT} cursor-pointer bg-white text-black px-4 py-2.5 hover:bg-white/90 transition-colors`,
                        children: "Open Verification Link ↗",
                      }),
                      selected.altUrl &&
                        j.jsx("a", {
                          href: selected.altUrl,
                          target: "_blank",
                          rel: "noopener noreferrer",
                          className: `${READOUT} cursor-pointer border border-white/30 px-4 py-2.5 text-ink hover:border-white transition-colors`,
                          children: `${selected.altLabel || "Alternate Link"} ↗`,
                        }),
                      j.jsx("button", {
                        type: "button",
                        onClick: () => copyUrl(selected.url),
                        className: `${READOUT} cursor-pointer border border-dashed border-white/35 px-4 py-2.5 text-ink-2 hover:border-white hover:text-ink transition-colors`,
                        children: copied ? "Copied ✓" : "Copy Link ⧉",
                      }),
                      j.jsx("button", {
                        type: "button",
                        onClick: () => setShowPreview((p) => !p),
                        className: `${READOUT} cursor-pointer border border-white/25 px-4 py-2.5 text-ink-2 hover:border-white hover:text-ink transition-colors`,
                        children: showPreview ? "Hide Preview" : "Show Preview",
                      }),
                    ],
                  }),

                  // Embedded Live Preview
                  showPreview &&
                    j.jsxs("div", {
                      className: "mt-4 border border-white/15 bg-black/60",
                      children: [
                        j.jsxs("div", {
                          className: "flex items-center justify-between border-b border-white/10 px-3 py-1.5",
                          children: [
                            j.jsx("span", {
                              className: `${READOUT} text-[10px] text-ink-3`,
                              children: `Live Preview • ${getHostLabel(selected.url)}`,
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
                          children: "If the issuer blocks embedded previews (X-Frame-Options), click Open Verification Link ↗ above.",
                        }),
                      ],
                    }),

                  // Other Profile Links inside Modal
                  j.jsxs("div", {
                    className: "mt-6 border-t border-white/15 pt-4",
                    children: [
                      j.jsx("span", {
                        className: `${READOUT} text-ink-4 block mb-2`,
                        children: "[ Other Profile & Credential Links ]",
                      }),
                      j.jsx("div", {
                        className: "flex flex-wrap gap-1.5",
                        children: OTHER_LINKS.map((link) =>
                          j.jsx(
                            "a",
                            {
                              href: link.url,
                              target: "_blank",
                              rel: "noreferrer",
                              className: `${READOUT} border border-white/15 px-2.5 py-1 text-[10px] text-ink-3 hover:border-white/50 hover:text-ink transition-colors`,
                              children: `${link.label} ↗`,
                            },
                            link.label
                          )
                        ),
                      }),
                    ],
                  }),
                ],
              }),

              // Modal Footer Prev / Next
              filtered.length > 1 &&
                j.jsxs("div", {
                  className: "mt-6 flex items-center justify-between border-t border-white/15 pt-4",
                  children: [
                    j.jsx("button", {
                      type: "button",
                      onClick: () => {
                        const prev = (selectedIndex - 1 + filtered.length) % filtered.length;
                        setSelected(filtered[prev]);
                        setCopied(false);
                      },
                      className: `${READOUT} cursor-pointer text-ink-2 hover:text-white`,
                      children: "← Previous",
                    }),
                    j.jsx("span", {
                      className: `${READOUT} text-ink-4`,
                      children: `${selectedIndex + 1} / ${filtered.length}`,
                    }),
                    j.jsx("button", {
                      type: "button",
                      onClick: () => {
                        const next = (selectedIndex + 1) % filtered.length;
                        setSelected(filtered[next]);
                        setCopied(false);
                      },
                      className: `${READOUT} cursor-pointer text-ink-2 hover:text-white`,
                      children: "Next →",
                    }),
                  ],
                }),
            ],
          }),
        }),
    ],
  });
}
