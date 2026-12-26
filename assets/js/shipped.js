// Appends recent public GitHub pushes to the shipped feed.
// Private work arrives via _data/shipped.yml (GitHub Actions in those
// repos publish commit titles). This only reads public data, no token.
(function () {
  var feed = document.getElementById("shipped-feed");
  if (!feed || !window.fetch) return;
  var NOISE = /^(merge|wip|typo|chore\(deps\)|bump)/i;
  function clean(msg) {
    return msg.split("\n")[0]
      .replace(/^(feat|fix|perf|refactor|docs|style|test|chore)(\([^)]*\))?!?:\s*/i, "")
      .trim();
  }
  function tagOf(msg) {
    var m = msg.match(/^(feat|fix|perf|refactor|docs)/i);
    if (!m) return "built";
    return { feat: "shipped", fix: "fixed", perf: "shipped", refactor: "built", docs: "wrote" }[m[1].toLowerCase()];
  }
  fetch("https://api.github.com/users/hassan2bit/events/public?per_page=30")
    .then(function (r) { return r.ok ? r.json() : []; })
    .then(function (events) {
      var pushes = events.filter(function (e) { return e.type === "PushEvent"; }).slice(0, 6);
      return Promise.all(pushes.map(function (e) {
        return fetch("https://api.github.com/repos/" + e.repo.name + "/commits/" + e.payload.head)
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (c) { return c ? { repo: e.repo.name, date: e.created_at, commit: c } : null; })
          .catch(function () { return null; });
      }));
    })
    .then(function (items) {
      var seen = {};
      feed.querySelectorAll(".shipped-title").forEach(function (el) {
        seen[el.textContent.toLowerCase().replace(/\s+/g, " ").trim()] = true;
      });
      var added = 0;
      items.filter(Boolean).forEach(function (item) {
        if (added >= 5) return;
        var raw = item.commit.commit.message;
        if (NOISE.test(raw)) return;
        var title = clean(raw);
        if (!title || seen[title.toLowerCase()]) return;
        seen[title.toLowerCase()] = true;
        added++;
        var day = document.createElement("p");
        day.className = "shipped-day";
        day.textContent = new Date(item.date).toLocaleDateString("en-GB",
          { day: "2-digit", month: "short", year: "numeric" }).toUpperCase();
        var row = document.createElement("div");
        row.className = "shipped-row";
        var rail = document.createElement("div");
        rail.className = "shipped-rail";
        rail.innerHTML = '<span class="shipped-dot"></span><span class="shipped-line"></span>';
        var cards = document.createElement("div");
        cards.className = "shipped-cards";
        var card = document.createElement("article");
        card.className = "shipped-card";
        var t = document.createElement("p");
        t.className = "shipped-title";
        var tag = document.createElement("span");
        tag.className = "shipped-tag";
        tag.textContent = tagOf(raw);
        t.appendChild(tag);
        t.appendChild(document.createTextNode(" " + title));
        var chips = document.createElement("p");
        chips.className = "shipped-chips";
        var chip = document.createElement("span");
        chip.textContent = item.repo.split("/")[1];
        chips.appendChild(chip);
        var ref = document.createElement("a");
        ref.className = "shipped-ref";
        ref.href = item.commit.html_url;
        ref.textContent = "↗ reference";
        card.appendChild(t); card.appendChild(chips); card.appendChild(ref);
        cards.appendChild(card);
        row.appendChild(rail); row.appendChild(cards);
        feed.appendChild(day); feed.appendChild(row);
      });
    })
    .catch(function () { /* curated feed already rendered */ });
})();
