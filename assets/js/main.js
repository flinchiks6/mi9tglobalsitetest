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

document.querySelector(".ascii-stamp")?.addEventListener("click", () => {
  showSecret("SYSTEM NOTE 001: ONE DEVICE. MULTIPLE POSSIBILITIES.");
});


/* One-shot reveal observer: no scroll event listener or per-frame work */
const revealTargets = document.querySelectorAll(
  ".section-heading,.filter-row,.system-card,.catalogue-note,.manifesto-content,.device-copy,.spec-panel"
);
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("reveal-ready");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  revealTargets.forEach((target) => revealObserver.observe(target));
}
