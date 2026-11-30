const previews = document.querySelectorAll(".research-preview video[data-src]");

if (previews.length) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const visibleFraction = 0.15;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target, intersectionRatio }) => {
        if (!reducedMotion.matches && intersectionRatio >= visibleFraction) {
          if (!target.hasAttribute("src")) target.src = target.dataset.src;
          target.play().catch(() => {});
        } else {
          target.pause();
        }
      });
    },
    { threshold: visibleFraction }
  );

  const updatePlayback = () => {
    observer.disconnect();

    previews.forEach((preview) => {
      if (reducedMotion.matches) {
        preview.pause();
        if (preview.hasAttribute("src")) {
          preview.removeAttribute("src");
          preview.load();
        }
      } else {
        observer.observe(preview);
      }
    });
  };

  reducedMotion.addEventListener("change", updatePlayback);
  updatePlayback();
}
