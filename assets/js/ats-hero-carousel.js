(function () {
  "use strict";
  var overlays = Array.prototype.slice.call(document.querySelectorAll("[data-ats-overlay]"));
  if (!overlays.length) return;
  var dimensions = new Map();
  function clamp(value, min, max) { return Math.min(Math.max(value, min), max); }
  function parsePoint(value) {
    var parts = String(value || "50% 50%").trim().split(/\s+/);
    function axis(token) {
      token = String(token || "50%").toLowerCase();
      if (token === "left" || token === "top") return 0;
      if (token === "center") return 0.5;
      if (token === "right" || token === "bottom") return 1;
      if (token.indexOf("%") !== -1) return clamp(parseFloat(token) / 100, 0, 1);
      var number = parseFloat(token); return Number.isFinite(number) ? clamp(number > 1 ? number / 100 : number, 0, 1) : 0.5;
    }
    return { x: axis(parts[0]), y: axis(parts[1] || "50%") };
  }
  function imageSize(url) {
    if (dimensions.has(url)) return dimensions.get(url);
    var promise = new Promise(function (resolve, reject) { var image = new Image(); image.onload = function () { resolve({ width: image.naturalWidth, height: image.naturalHeight }); }; image.onerror = reject; image.src = url; });
    dimensions.set(url, promise); return promise;
  }
  function position(overlay, slide, size) {
    var width = overlay.clientWidth, height = overlay.clientHeight; if (!width || !height || !size.width || !size.height) return;
    var focal = parsePoint(slide.dataset.focalPoint), anchor = parsePoint(slide.dataset.anchorPoint), scale = Math.max(width / size.width, height / size.height), renderedWidth = size.width * scale, renderedHeight = size.height * scale;
    var left = clamp(anchor.x * width - focal.x * renderedWidth, width - renderedWidth, 0), top = clamp(anchor.y * height - focal.y * renderedHeight, height - renderedHeight, 0);
    slide.style.backgroundPosition = left + "px " + top + "px";
  }
  function positionAll(overlay) { Array.prototype.slice.call(overlay.querySelectorAll("[data-ats-overlay-slide]")).forEach(function (slide) { var url = slide.dataset.atsOverlayImage; if (!url) return; imageSize(url).then(function (size) { position(overlay, slide, size); }).catch(function () { slide.style.backgroundPosition = "center"; }); }); }
  function carousel(overlay) {
    if (!overlay.hasAttribute("data-ats-overlay-carousel")) return;
    var slides = Array.prototype.slice.call(overlay.querySelectorAll("[data-ats-overlay-slide]")); if (slides.length < 2) return;
    var interval = parseInt(overlay.dataset.atsOverlayInterval, 10) || 5200, media = window.matchMedia("(prefers-reduced-motion: reduce)"), current = 0, timer;
    function advance() { slides[current].classList.remove("is-active"); slides[current].setAttribute("aria-hidden", "true"); current = (current + 1) % slides.length; slides[current].classList.add("is-active"); slides[current].removeAttribute("aria-hidden"); }
    function schedule() { window.clearInterval(timer); if (!media.matches && !document.hidden) timer = window.setInterval(advance, interval); }
    if (media.addEventListener) media.addEventListener("change", schedule); document.addEventListener("visibilitychange", schedule); schedule();
  }
  overlays.forEach(function (overlay) { positionAll(overlay); carousel(overlay); if (window.ResizeObserver) new ResizeObserver(function () { positionAll(overlay); }).observe(overlay); else window.addEventListener("resize", function () { positionAll(overlay); }); });
})();

