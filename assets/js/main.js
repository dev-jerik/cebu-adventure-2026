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