(() => {
  const chapters = [...document.querySelectorAll(".chapter")];
  const buttons = [...document.querySelectorAll(".story-nav button")];
  const output = document.getElementById("storyTime");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("has-observer");
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

    const chapterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const label = entry.target.dataset.time || "Recorrido";
        output.textContent = label;
        buttons.forEach((button) => {
          button.setAttribute("aria-current", String(button.dataset.target === entry.target.id));
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    chapters.forEach((chapter) => chapterObserver.observe(chapter));
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const target = document.getElementById(button.dataset.target);
      if (target) target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    });
  });
})();
