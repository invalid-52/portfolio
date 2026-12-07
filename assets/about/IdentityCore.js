import { St as getReact, bt as getJsx, wt as interop } from "../index-D3k1s_9w.js";
import { DOMAINS } from "./data/atlas.data.js";

const R = interop(getReact(), 1);
const j = getJsx();

export default function IdentityCore({ activeDomain, activeChapter, selectedTech, scrollProgress = 0 }) {
  const wrapRef = R.useRef(null);
  const [pointer, setPointer] = R.useState({ x: 0, y: 0 });
  const [reduced, setReduced] = R.useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  R.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const onPointerMove = (e) => {
    if (reduced || !wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointer({ x: nx, y: ny });
  };

  const resetPointer = () => setPointer({ x: 0, y: 0 });

  const activeIdx = Math.max(0, DOMAINS.findIndex((d) => d.id === activeDomain));
  const rotDeg = reduced ? 0 : scrollProgress * 36 + activeIdx * 18;
  const tx = reduced ? 0 : pointer.x * 8;
  const ty = reduced ? 0 : pointer.y * 8;

  const vertices = DOMAINS.map((d, i) => {
    const angle = ((i * 72 - 90 + rotDeg) * Math.PI) / 180;
    const radius = d.id === activeDomain ? 112 : 96;
    return {
      ...d,
      x: 160 + Math.cos(angle) * radius,
      y: 160 + Math.sin(angle) * radius,
    };
  });

  return j.jsxs("div", {
    ref: wrapRef,
    onPointerMove: onPointerMove,
    onPointerLeave: resetPointer,
    className: "relative border border-white/15 bg-black/40 p-4 select-none",
    role: "img",
    "aria-label": "Spatial Intelligence Core visualization",
    children: [
      j.jsxs("div", {
        className: "flex items-center justify-between mb-2",
        children: [
          j.jsx("span", { className: "atlas-micro", children: "SYS // IDENTITY CORE" }),
          j.jsx("span", {
            className: "atlas-micro text-accent",
            children: selectedTech ? selectedTech.name : activeDomain ? DOMAINS[activeIdx]?.short : `CH.${activeChapter || "01"}`,
          }),
        ],
      }),
      j.jsxs("svg", {
        viewBox: "0 0 320 320",
        className: "w-full max-w-[340px] mx-auto block",
        style: {
          transform: `translate3d(${tx}px, ${ty}px, 0)`,
          transition: reduced ? "none" : "transform 0.35s cubic-bezier(0.16,1,0.3,1)",
        },
        children: [
          // Architectural concentric reference rings
          j.jsx("circle", { cx: 160, cy: 160, r: 128, fill: "none", stroke: "rgba(255,255,255,0.07)", strokeDasharray: "2 4" }),
          j.jsx("circle", { cx: 160, cy: 160, r: 96, fill: "none", stroke: "rgba(255,255,255,0.12)" }),
          j.jsx("circle", { cx: 160, cy: 160, r: 52, fill: "none", stroke: "rgba(255,255,255,0.16)", strokeDasharray: "4 3" }),
          // Crosshair axes
          j.jsx("line", { x1: 20, y1: 160, x2: 300, y2: 160, stroke: "rgba(255,255,255,0.07)" }),
          j.jsx("line", { x1: 160, y1: 20, x2: 160, y2: 300, stroke: "rgba(255,255,255,0.07)" }),

          // Inter-domain lattice edges
          vertices.map((v, i) => {
            const next = vertices[(i + 1) % vertices.length];
            const opp = vertices[(i + 2) % vertices.length];
            const isHighlighted = v.id === activeDomain || next.id === activeDomain;
            return j.jsxs(
              R.Fragment,
              {
                children: [
                  j.jsx("line", {
                    x1: v.x,
                    y1: v.y,
                    x2: next.x,
                    y2: next.y,
                    stroke: isHighlighted ? "rgba(255,93,58,0.65)" : "rgba(255,255,255,0.16)",
                    strokeWidth: isHighlighted ? 1.5 : 1,
                  }),
                  j.jsx("line", {
                    x1: v.x,
                    y1: v.y,
                    x2: opp.x,
                    y2: opp.y,
                    stroke: "rgba(255,255,255,0.09)",
                    strokeWidth: 0.8,
                  }),
                  j.jsx("line", {
                    x1: 160,
                    y1: 160,
                    x2: v.x,
                    y2: v.y,
                    stroke: v.id === activeDomain ? "rgba(255,93,58,0.8)" : "rgba(255,255,255,0.15)",
                    strokeDasharray: v.id === activeDomain ? "none" : "3 3",
                  }),
                ],
              },
              v.id
            );
          }),

          // Central geometric core
          j.jsx("polygon", {
            points: "160,136 184,160 160,184 136,160",
            fill: "rgba(255,93,58,0.12)",
            stroke: "#ff5d3a",
            strokeWidth: 1.2,
          }),
          j.jsx("circle", { cx: 160, cy: 160, r: 5, fill: "#f4efe9" }),

          // Domain vertex nodes
          vertices.map((v) => {
            const active = v.id === activeDomain;
            return j.jsxs(
              "g",
              {
                children: [
                  j.jsx("circle", {
                    cx: v.x,
                    cy: v.y,
                    r: active ? 7 : 4.5,
                    fill: active ? "#ff5d3a" : "#0c0b0d",
                    stroke: active ? "#ffffff" : "rgba(255,255,255,0.6)",
                    strokeWidth: 1.5,
                  }),
                  j.jsx("text", {
                    x: v.x,
                    y: v.y < 160 ? v.y - 12 : v.y + 18,
                    textAnchor: "middle",
                    fill: active ? "#ffffff" : "rgba(244,239,233,0.65)",
                    fontSize: "9",
                    fontFamily: "Geist Mono, monospace",
                    letterSpacing: "0.08em",
                    children: v.short.toUpperCase(),
                  }),
                ],
              },
              v.id
            );
          }),
        ],
      }),
      j.jsxs("div", {
        className: "flex items-center justify-between mt-2 pt-2 border-t border-white/10",
        children: [
          j.jsx("span", { className: "atlas-micro", children: "5 DOMAINS • 25 CAPABILITIES" }),
          j.jsx("span", { className: "atlas-micro", children: `${Math.round(scrollProgress * 100)}% DEPTH` }),
        ],
      }),
    ],
  });
}
