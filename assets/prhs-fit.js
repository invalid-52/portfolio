// Dynamically fits .prhs-loader inside .stage .frame across any screen size or orientation.
function fitPrhsToBox() {
  const frame = document.querySelector(".stage .frame");
  const prhs = document.querySelector(".prhs-loader");
  if (!frame || !prhs) return;

  const fr = frame.getBoundingClientRect();
  if (fr.width <= 0 || fr.height <= 0) return;

  const isPortrait = window.innerHeight > window.innerWidth;
  const maxW = fr.width * (isPortrait ? 0.88 : 0.86);
  const maxH = fr.height * (isPortrait ? 0.48 : 0.68);

  // Temporarily reset scale to 1 to measure natural dimensions
  const naturalW = prhs.scrollWidth || prhs.offsetWidth;
  const naturalH = prhs.scrollHeight || prhs.offsetHeight;
  if (!naturalW || !naturalH) return;

  const scale = Math.min(maxW / naturalW, maxH / naturalH, 1.35);
  prhs.style.setProperty("--prhs-scale", Math.max(0.35, scale).toFixed(4));
}

function initPrhsFit() {
  let ro = null;

  const attach = () => {
    const frame = document.querySelector(".stage .frame");
    const prhs = document.querySelector(".prhs-loader");
    if (!frame || !prhs) return false;

    fitPrhsToBox();
    if (!ro && typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(fitPrhsToBox);
      ro.observe(frame);
      ro.observe(prhs);
    }
    return true;
  };

  if (!attach()) {
    const mo = new MutationObserver(() => {
      if (attach()) {
        // Re-measure after Space Grotesk font loads
        document.fonts?.ready?.then(fitPrhsToBox);
        mo.disconnect();
      }
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  } else {
    document.fonts?.ready?.then(fitPrhsToBox);
  }

  window.addEventListener("resize", fitPrhsToBox, { passive: true });
  window.addEventListener("orientationchange", () => {
    requestAnimationFrame(fitPrhsToBox);
    setTimeout(fitPrhsToBox, 120);
  });
  window.screen?.orientation?.addEventListener?.("change", fitPrhsToBox);
}

initPrhsFit();
