/* Show one page-top control across the word, expression and study screens. */
(function () {
  "use strict";
  const button = document.getElementById("page-top-button");
  if (!button) return;
  let pending = false;
  function update() {
    const hidden = window.scrollY < 300;
    if (button.hidden !== hidden) button.hidden = hidden;
  }
  function schedule() {
    if (pending) return;
    pending = true;
    window.requestAnimationFrame(function () { pending = false; update(); });
  }
  button.addEventListener("click", function () {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, left: 0, behavior: reducedMotion ? "instant" : "smooth" });
  });
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("pageshow", update);
  update();
}());
