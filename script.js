const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    menuButton.querySelector("span").textContent = isOpen ? "×" : "☰";
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      menuButton.querySelector("span").textContent = "☰";
    });
  });
}

// Reveal content as it enters view. The page stays readable if motion is reduced
// or the browser does not support IntersectionObserver.
const revealTargets = document.querySelectorAll(
  ".intro-grid, .work-heading, .work-card, .services-head, .service-card, " +
  ".deliverables-head, .deliverable-grid article, .solutions-head, .solution-card, " +
  ".confidence-head, .comparison, .confidence-note, .process-grid, .contact-main"
);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reduceMotion) {
  document.documentElement.classList.add("motion-ready");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });

  revealTargets.forEach((element, index) => {
    element.classList.add("reveal-in");
    if (element.matches(".service-card, .deliverable-grid article, .solution-card, .work-card")) {
      element.style.transitionDelay = `${(index % 4) * 70}ms`;
    }
    revealObserver.observe(element);
  });
} else {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
