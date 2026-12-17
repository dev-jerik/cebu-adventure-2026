(() => {
  "use strict";

  const printButtons = document.querySelectorAll("[data-print]");
  printButtons.forEach((button) => {
    button.addEventListener("click", () => window.print());
  });

  const sections = ["home", "itinerary", "destinations", "essentials"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const navLinks = document.querySelectorAll("[data-nav]");

  const setActive = (id) => {
    navLinks.forEach((link) => {
      if (link.dataset.nav === id) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const sectionForHash = () => {
    const id = window.location.hash.replace(/^#/, "");
    if (id === "top" || id === "home") return "home";
    if (id === "day-0" || id === "day-1" || id === "day-2") return "itinerary";
    if (document.getElementById(id)) return id;
    return null;
  };

  let updatePending = false;

  const updateActive = (useHash = false) => {
    const probe = window.scrollY + Math.min(260, window.innerHeight * 0.3);
    let current = sections[0];

    sections.forEach((section) => {
      const top = section.getBoundingClientRect().top + window.scrollY;
      if (top <= probe) current = section;
    });

    const fromHash = useHash ? sectionForHash() : null;
    setActive(fromHash || current.id);
  };

  const requestUpdate = () => {
    if (updatePending) return;
    updatePending = true;
    window.setTimeout(() => {
      updatePending = false;
      updateActive(false);
    }, 80);
  };

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  window.addEventListener("hashchange", () => window.setTimeout(() => updateActive(true), 0));

  if (document.readyState === "complete") {
    updateActive(true);
  } else {
    window.addEventListener("load", () => updateActive(true));
  }
})();

(() => {
  "use strict";

  const brochure = document.querySelector(".brochure");
  if (!brochure) return;

  const track = brochure.querySelector(".brochure-track");
  const slides = Array.from(brochure.querySelectorAll(".slide"));
  const dots = Array.from(brochure.querySelectorAll(".brochure-dot"));
  const prev = brochure.querySelector("[data-brochure-prev]");
  const next = brochure.querySelector("[data-brochure-next]");
  const counter = brochure.querySelector("[data-brochure-counter]");
  const total = brochure.querySelector("[data-brochure-total]");
  const progress = brochure.querySelector("[data-brochure-progress]");
  const start = brochure.querySelector("[data-brochure-start]");
  if (!track || !slides.length || !prev || !next || !counter || !total || !progress) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const totalCount = slides.length;
  let index = 0;
  let programmaticTarget = null;
  let programmaticTimer = null;

  total.textContent = String(totalCount).padStart(2, "0");

  const clampIndex = (value) => Math.max(0, Math.min(totalCount - 1, value));

  const updateUI = (nextIndex) => {
    index = clampIndex(nextIndex);
    counter.textContent = String(index + 1).padStart(2, "0");
    progress.style.width = `${totalCount === 1 ? 100 : (index / (totalCount - 1)) * 100}%`;
    prev.disabled = index === 0;
    next.disabled = index === totalCount - 1;
    dots.forEach((dot, dotIndex) => {
      if (dotIndex === index) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }
    });
  };

  const goTo = (nextIndex, smooth = true) => {
    const target = clampIndex(nextIndex);
    const behavior = smooth && !reduceMotion.matches ? "smooth" : "auto";
    programmaticTarget = target;
    window.clearTimeout(programmaticTimer);
    programmaticTimer = window.setTimeout(() => {
      programmaticTarget = null;
    }, 1200);
    brochure.scrollTo({ left: target * brochure.clientWidth, behavior });
    updateUI(target);
  };

  const syncFromScroll = () => {
    if (programmaticTarget !== null) return;
    const width = brochure.clientWidth || 1;
    const next = Math.round(brochure.scrollLeft / width);
    if (next !== index) updateUI(next);
  };

  prev.addEventListener("click", () => goTo(index - 1));
  next.addEventListener("click", () => goTo(index + 1));
  if (start) start.addEventListener("click", () => goTo(0));
  const clearProgrammatic = () => {
    programmaticTarget = null;
    window.clearTimeout(programmaticTimer);
  };
  brochure.addEventListener("touchstart", clearProgrammatic, { passive: true });
  brochure.addEventListener("wheel", clearProgrammatic, { passive: true });
  brochure.querySelectorAll("[data-brochure-goto]").forEach((button) => {
    button.addEventListener("click", () => goTo(Number(button.dataset.brochureGoto)));
  });

  brochure.addEventListener("scroll", syncFromScroll, { passive: true });
  brochure.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(index + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      goTo(0, false);
    } else if (event.key === "End") {
      event.preventDefault();
      goTo(totalCount - 1, false);
    }
  });

  window.addEventListener("resize", () => {
    brochure.scrollTo({ left: index * brochure.clientWidth, behavior: "auto" });
    syncFromScroll();
  });

  const reset = () => {
    brochure.scrollLeft = 0;
    updateUI(0);
  };

  requestAnimationFrame(reset);
  window.setTimeout(reset, 100);
})();