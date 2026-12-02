/* Visual viewport keyboard detection. No storage or learning state changes. */
(function () {
  "use strict";
  const viewport = window.visualViewport;
  if (!viewport || !window.matchMedia) return;
  const mobile = window.matchMedia("(max-width: 760px)");
  const root = document.documentElement;
  let baseline = viewport.height;
  let previousWidth = viewport.width;
  function editable(node) {
    return !!(node && (node.isContentEditable ||
      node.matches && node.matches("textarea:not([readonly]):not([disabled]), input:not([readonly]):not([disabled]):is([type=text],[type=search],[type=email],[type=url],[type=tel],[type=password],[type=number],:not([type]))")));
  }
  function update() {
    const focused = editable(document.activeElement);
    const scaleNormal = Math.abs(viewport.scale - 1) < 0.05;
    if (Math.abs(viewport.width - previousWidth) > 40) {
      baseline = viewport.height;
      previousWidth = viewport.width;
    }
    if (!focused && scaleNormal) baseline = viewport.height;
    const reduction = Math.max(baseline - viewport.height, window.innerHeight - viewport.height);
    const open = mobile.matches && focused && scaleNormal && reduction > 120;
    root.classList.toggle("jini-keyboard-open", open);
  }
  viewport.addEventListener("resize", update);
  window.addEventListener("resize", update);
  document.addEventListener("focusin", update);
  document.addEventListener("focusout", function () { window.requestAnimationFrame(update); });
  update();
}());
