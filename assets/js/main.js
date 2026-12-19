/* PROJECT DAVINCI — interaction layer
   Filters, mobile menu, live clock, scroll progress,
   cursor glow, reveal-on-scroll, easter egg. */

/* ---------- catalogue filters ---------- */
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".system-card");

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const selected = button.dataset.filter;
    cards.forEach((card) => {
      card.hidden = selected !== "all" && card.dataset.status !== selected;
    });
  });
});

/* ---------- mobile menu ---------- */
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
menuButton?.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

/* ---------- live clock ---------- */
const clocks = document.querySelectorAll("[data-clock]");
function tickClock() {
  const now = new Date();
  const time = now.toLocaleTimeString("en-GB", { hour12: false });
  clocks.forEach((el) => (el.textContent = time));
}
tickClock();
setInterval(tickClock, 1000);

/* ---------- scroll progress ---------- */
const progressBar = document.querySelector(".scroll-progress span");
if (progressBar) {
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progressBar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---------- cursor glow (desktop, motion-safe) ---------- */
const glow = document.querySelector(".cursor-glow");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (glow && !reduceMotion && matchMedia("(hover:hover)").matches) {
  let gx = innerWidth / 2, gy = innerHeight / 3, tx = gx, ty = gy, raf;
  const loop = () => {
    gx += (tx - gx) * 0.08;
    gy += (ty - gy) * 0.08;
    glow.style.left = gx + "px";
    glow.style.top = gy + "px";
    if (Math.abs(tx - gx) > 0.5 || Math.abs(ty - gy) > 0.5) raf = requestAnimationFrame(loop);
  };
  addEventListener("pointermove", (e) => {
    tx = e.clientX; ty = e.clientY;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);
  }, { passive: true });
}

/* ---------- secret toast ---------- */
const toast = document.querySelector(".secret-toast");
let toastTimer;
function showSecret(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

let typed = "";
let typedTimer;
document.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.altKey || event.metaKey || event.key.length !== 1) return;
  typed = (typed + event.key.toLowerCase()).slice(-7);
  clearTimeout(typedTimer);
  typedTimer = setTimeout(() => { typed = ""; }, 1800);
  if (typed === "davinci") {
    showSecret("DAVINCI // DEVICE 001 — THE HARDWARE IS ONLY THE BEGINNING.");
    typed = "";
  }
});

const stamp = document.querySelector(".ascii-stamp");
stamp?.addEventListener("click", () => {
  showSecret("SYSTEM NOTE 001: ONE DEVICE. MULTIPLE POSSIBILITIES.");
});
stamp?.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    showSecret("SYSTEM NOTE 001: ONE DEVICE. MULTIPLE POSSIBILITIES.");
  }
});

/* ---------- reveal on scroll ---------- */
const revealTargets = document.querySelectorAll(
  ".section-head,.system-card,.catalogue-note,.manifesto-inner,.device-copy,.spec-panel,.compatibility-inner"
);
if ("IntersectionObserver" in window && !reduceMotion) {
  document.documentElement.classList.add("reveal-ready");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
  revealTargets.forEach((target) => revealObserver.observe(target));
}
