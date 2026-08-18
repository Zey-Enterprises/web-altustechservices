(function () {
  var browserYear = new Date().getFullYear();

  Array.prototype.slice.call(document.querySelectorAll("[data-ats-current-year]")).forEach(function (node) {
    var buildYear = parseInt(node.getAttribute("data-build-year"), 10);
    if (!Number.isFinite(buildYear)) return;
    node.textContent = String(Math.max(buildYear, browserYear));
  });
})();
