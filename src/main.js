import { isAdminEnabled } from "./admin-enabled.js";
import { applySiteContent, loadSiteContent } from "./content.js";

loadSiteContent().then((content) => applySiteContent(content));

const downloadToggle = document.querySelector(".js-download-toggle");
const downloadChoices = document.getElementById("download-choices");

function setDownloadOpen(open) {
  if (!downloadToggle || !downloadChoices) return;
  downloadChoices.hidden = !open;
  downloadToggle.setAttribute("aria-expanded", open ? "true" : "false");
}

downloadToggle?.addEventListener("click", () => {
  setDownloadOpen(downloadChoices.hidden);
});

document.addEventListener("click", (event) => {
  if (!downloadChoices || downloadChoices.hidden) return;
  if (event.target.closest(".download-menu")) return;
  setDownloadOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setDownloadOpen(false);
});

downloadChoices?.addEventListener("click", () => setDownloadOpen(false));

const tipStatus = document.getElementById("tip-status");
document.querySelectorAll(".js-tip").forEach((link) => {
  link.addEventListener("click", async (event) => {
    event.preventDefault();
    if (link.getAttribute("aria-busy") === "true") return;
    link.setAttribute("aria-busy", "true");
    if (tipStatus) {
      tipStatus.hidden = true;
      tipStatus.textContent = "";
    }
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ choice: link.dataset.tip }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.url) {
        throw new Error(data.error || "Checkout could not be started.");
      }
      window.location.assign(data.url);
    } catch (err) {
      if (tipStatus) {
        tipStatus.hidden = false;
        tipStatus.textContent = err instanceof Error ? err.message : "Checkout could not be started.";
      }
      link.setAttribute("aria-busy", "false");
    }
  });
});

const header = document.querySelector(".site-header");
const onScroll = () => {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

if (isAdminEnabled()) {
  document.getElementById("auth-dialog")?.remove();
  const openAdmin = (event) => {
    event?.preventDefault();
    window.location.assign("/admin.html");
  };
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest(".secret-t");
    if (!trigger) return;
    openAdmin(event);
  });
  if (window.location.hash === "#admin") openAdmin();
} else {
  document.getElementById("auth-dialog")?.remove();
}

const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-in"));
}

/** Animated spectrum backdrop — nods to CHUNK's shared frequency graph. */
function initSpectrum() {
  const canvas = document.getElementById("spectrum");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  let w = 0;
  let h = 0;
  let raf = 0;
  let t0 = performance.now();

  const bands = 96;
  const phases = Float32Array.from({ length: bands }, (_, i) => i * 0.37);
  const speeds = Float32Array.from({ length: bands }, (_, i) => 0.35 + (i % 7) * 0.07);
  const bases = Float32Array.from({ length: bands }, (_, i) => {
    const x = i / (bands - 1);
    // Slightly louder midrange, softer extremes — like a channel spectrum.
    return 0.22 + 0.55 * Math.sin(Math.PI * x) ** 1.4 + 0.08 * Math.sin(x * 18);
  });

  function resize() {
    const rect = canvas.parentElement?.getBoundingClientRect() ?? canvas.getBoundingClientRect();
    w = Math.max(1, Math.floor(rect.width));
    h = Math.max(1, Math.floor(rect.height));
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawFrame(now) {
    const t = (now - t0) / 1000;
    ctx.clearRect(0, 0, w, h);

    // Soft grid
    ctx.strokeStyle = "rgba(74, 106, 112, 0.18)";
    ctx.lineWidth = 1;
    const vLines = 12;
    for (let i = 1; i < vLines; i++) {
      const x = (w * i) / vLines;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let db = 0; db < 5; db++) {
      const y = h * (0.18 + db * 0.16);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const barW = w / bands;
    const floor = h * 0.88;

    // Spectrum fill
    ctx.beginPath();
    ctx.moveTo(0, floor);
    for (let i = 0; i < bands; i++) {
      const pulse = reduceMotion
        ? 0
        : 0.18 * Math.sin(t * speeds[i] + phases[i]) +
          0.1 * Math.sin(t * 1.7 + i * 0.21);
      const amp = Math.max(0.05, Math.min(1, bases[i] + pulse));
      const y = floor - amp * h * 0.62;
      const x = i * barW + barW * 0.5;
      if (i === 0) ctx.lineTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.lineTo(w, floor);
    ctx.closePath();

    const grad = ctx.createLinearGradient(0, h * 0.2, 0, floor);
    grad.addColorStop(0, "rgba(57, 174, 169, 0.55)");
    grad.addColorStop(0.45, "rgba(162, 213, 171, 0.22)");
    grad.addColorStop(1, "rgba(57, 174, 169, 0.02)");
    ctx.fillStyle = grad;
    ctx.fill();

    // EQ-ish curve overlay (gold)
    ctx.beginPath();
    for (let i = 0; i < bands; i++) {
      const xNorm = i / (bands - 1);
      const bump =
        0.12 * Math.exp(-((xNorm - 0.22) ** 2) / 0.008) -
        0.1 * Math.exp(-((xNorm - 0.48) ** 2) / 0.006) +
        0.14 * Math.exp(-((xNorm - 0.72) ** 2) / 0.01);
      const y = h * (0.42 - bump) + (reduceMotion ? 0 : Math.sin(t * 0.6 + i * 0.05) * 2);
      const x = i * barW + barW * 0.5;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = "rgba(212, 188, 93, 0.85)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // COMP nodes (magenta)
    const comps = [0.18, 0.34, 0.5, 0.64, 0.78, 0.9];
    for (const c of comps) {
      const x = c * w;
      const y = h * (0.34 + 0.08 * Math.sin(t * 0.9 + c * 8));
      ctx.fillStyle = "rgba(242, 0, 133, 0.9)";
      ctx.fillRect(x - 3, y - 3, 6, 6);
    }

    // RS reduction hints (green micro bars)
    ctx.fillStyle = "rgba(111, 221, 130, 0.35)";
    for (let i = 0; i < bands; i += 2) {
      const xNorm = i / (bands - 1);
      const depth =
        0.35 *
        Math.max(
          0,
          Math.sin(xNorm * Math.PI * 3 + t * 0.4) * 0.5 +
            0.35 +
            (reduceMotion ? 0 : 0.15 * Math.sin(t * 1.2 + i))
        );
      const bh = depth * h * 0.18;
      ctx.fillRect(i * barW + 1, h * 0.22, Math.max(1, barW - 2), bh);
    }

    if (running && !reduceMotion) raf = requestAnimationFrame(drawFrame);
  }

  let running = false;
  let heroVisible = true;

  function start() {
    if (running || reduceMotion || document.hidden || !heroVisible) return;
    running = true;
    t0 = performance.now();
    raf = requestAnimationFrame(drawFrame);
  }

  function stop() {
    running = false;
    cancelAnimationFrame(raf);
    raf = 0;
  }

  resize();
  if (reduceMotion) drawFrame(performance.now());

  const hero = canvas.closest(".hero");
  if (hero && "IntersectionObserver" in window) {
    const heroWatch = new IntersectionObserver((entries) => {
      heroVisible = entries.some((entry) => entry.isIntersecting);
      if (heroVisible) start();
      else stop();
    });
    heroWatch.observe(hero);
  } else {
    start();
  }

  window.addEventListener("resize", () => {
    resize();
    if (reduceMotion) drawFrame(performance.now());
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });
}

initSpectrum();
