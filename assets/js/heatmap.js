// GitHub contribution heatmap. Counts only — includes private-repo
// contributions as anonymous counts, never titles or code.
(function () {
  var grid = document.getElementById("heatmap-grid");
  var total = document.getElementById("heatmap-total");
  if (!grid) return;
  // Skeleton squares immediately, so the section is graphical from
  // first paint while live data loads.
  for (var s = 0; s < 371; s++) {
    var sk = document.createElement("span");
    sk.className = "hm hm-0 hm-skeleton";
    grid.appendChild(sk);
  }
  fetch("https://github-contributions-api.jogruber.de/v4/hassan2bit?y=last")
    .then(function (r) { return r.json(); })
    .then(function (data) {
      var days = data.contributions || [];
      if (!days.length) return;
      grid.innerHTML = "";
      // Pad to start on Sunday so columns are weeks.
      var first = new Date(days[0].date + "T00:00:00Z");
      var pad = first.getUTCDay();
      for (var i = 0; i < pad; i++) {
        var blank = document.createElement("span");
        blank.className = "hm";
        blank.style.visibility = "hidden";
        grid.appendChild(blank);
      }
      days.forEach(function (d) {
        var cell = document.createElement("span");
        cell.className = "hm hm-" + Math.min(4, d.level || 0);
        cell.title = d.count + " contribution" + (d.count === 1 ? "" : "s") + " on " + d.date;
        grid.appendChild(cell);
      });
      var n = data.total && data.total.lastYear;
      if (total && n) total.textContent = n.toLocaleString() + " contributions in the last year ↗";
      var scroller = grid.parentElement;
      scroller.scrollLeft = scroller.scrollWidth;
    })
    .catch(function () { /* heatmap is decoration; fail silently */ });
})();
