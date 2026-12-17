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
  const hero = document.querySelector(".hero");
  if (!hero) return;

  const slides = Array.from(hero.querySelectorAll(".hero-img"));
  const dots = Array.from(hero.querySelectorAll("[data-hero-slide]"));
  const pauseButton = hero.querySelector("[data-hero-pause]");
  if (!slides.length || !dots.length || !pauseButton) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let index = 0;
  let timer = null;
  let paused = reduceMotion.matches;

  const showSlide = (nextIndex) => {
    index = (nextIndex + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === index);
    });
    dots.forEach((dot, dotIndex) => {
      if (dotIndex === index) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }
    });
  };

  const start = () => {
    if (paused || reduceMotion.matches || timer) return;
    timer = window.setInterval(() => showSlide(index + 1), 7000);
  };

  const stop = () => {
    if (!timer) return;
    window.clearInterval(timer);
    timer = null;
  };

  const setPaused = (value) => {
    paused = value;
    pauseButton.classList.toggle("is-paused", paused);
    pauseButton.setAttribute("aria-label", paused ? "Play slideshow" : "Pause slideshow");
    if (paused) stop();
    else start();
  };

  dots.forEach((dot, dotIndex) => {
    dot.addEventListener("click", () => {
      showSlide(dotIndex);
      if (!paused) {
        stop();
        start();
      }
    });
  });

  pauseButton.addEventListener("click", () => setPaused(!paused));

  hero.addEventListener("mouseenter", stop);
  hero.addEventListener("mouseleave", () => {
    if (!paused) start();
  });
  hero.addEventListener("focusin", stop);
  hero.addEventListener("focusout", (event) => {
    if (!hero.contains(event.relatedTarget) && !paused) start();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else if (!paused) start();
  });

  reduceMotion.addEventListener("change", () => {
    if (reduceMotion.matches) setPaused(true);
    else if (!paused) start();
  });

  if (paused) {
    pauseButton.classList.add("is-paused");
    pauseButton.setAttribute("aria-label", "Play slideshow");
  } else {
    start();
  }
})();