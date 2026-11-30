const previews = new Map(
  Array.from(document.querySelectorAll(".research-preview-toggle"), (button) => [
    button.querySelector("video[data-src]"),
    { button, hint: button.querySelector(".research-preview-hint"), pausedByUser: false },
  ])
);

if (previews.size) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const visibleFraction = 0.15;

  const playPreview = (video, hint) => {
    video.muted = true;
    video.playsInline = true;
    if (!video.hasAttribute("src")) video.src = video.dataset.src;

    // Safari may require the call to play() to happen directly in a tap handler.
    video.play().catch((error) => {
      if (error.name === "NotAllowedError" && video.paused) hint.hidden = false;
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target: video, intersectionRatio }) => {
        const { hint, pausedByUser } = previews.get(video);
        if (document.hidden || intersectionRatio < visibleFraction) {
          video.pause();
        } else if (!reducedMotion.matches && !pausedByUser) {
          playPreview(video, hint);
        } else if (video.paused) {
          hint.hidden = false;
        }
      });
    },
    { threshold: visibleFraction }
  );

  previews.forEach((preview, video) => {
    const { button, hint } = preview;
    button.addEventListener("click", () => {
      preview.pausedByUser = button.getAttribute("aria-pressed") === "true";
      if (preview.pausedByUser) {
        video.pause();
        hint.hidden = false;
      } else {
        playPreview(video, hint);
      }
    });

    video.addEventListener("playing", () => {
      button.setAttribute("aria-pressed", "true");
      hint.hidden = true;
    });
    video.addEventListener("pause", () => {
      button.setAttribute("aria-pressed", "false");
    });
  });

  const updatePlayback = () => {
    observer.disconnect();
    if (document.hidden) {
      previews.forEach((_, video) => video.pause());
      return;
    }

    previews.forEach(({ hint }, video) => {
      if (reducedMotion.matches) {
        video.pause();
        if (video.hasAttribute("src")) {
          video.removeAttribute("src");
          video.load();
        }
        hint.hidden = false;
      }
      observer.observe(video);
    });
  };

  reducedMotion.addEventListener("change", updatePlayback);
  document.addEventListener("visibilitychange", updatePlayback);
  updatePlayback();
}
