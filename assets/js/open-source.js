// Live enhancement for /open-source/.
//
// The page already renders verified contributions from
// _data/contributions.yml. This script asks the GitHub API for merged PRs
// authored by HassanAmirii in other people's repositories and adds any that
// are not already listed, so new merged work shows up without a site rebuild.
// If the request fails or is rate-limited, the static list stays as-is.
(function () {
  "use strict";

  var list = document.getElementById("merged-pr-list");
  var stat = document.getElementById("stat-merged");
  var note = document.getElementById("live-note");
  if (!list || !window.fetch) return;

  var query = "author:HassanAmirii type:pr is:merged -user:HassanAmirii";
  var url =
    "https://api.github.com/search/issues?q=" +
    encodeURIComponent(query) +
    "&per_page=100&sort=created&order=desc";

  fetch(url, { headers: { Accept: "application/vnd.github+json" } })
    .then(function (res) {
      if (!res.ok) throw new Error("GitHub API " + res.status);
      return res.json();
    })
    .then(function (data) {
      var known = {};
      list.querySelectorAll("[data-contribution-url]").forEach(function (li) {
        known[li.getAttribute("data-contribution-url")] = true;
      });

      var added = 0;
      (data.items || []).forEach(function (item) {
        if (known[item.html_url]) return;
        // repository_url looks like https://api.github.com/repos/owner/repo
        var repo = item.repository_url.split("/repos/")[1] || "";
        var date = (item.pull_request && item.pull_request.merged_at) ||
          item.closed_at || item.created_at;

        var li = document.createElement("li");
        li.setAttribute("data-contribution-url", item.html_url);

        var repoSpan = document.createElement("span");
        repoSpan.className = "contrib-repo";
        repoSpan.textContent = repo;

        var link = document.createElement("a");
        link.href = item.html_url;
        link.textContent = "#" + item.number + " " + item.title;

        var time = document.createElement("time");
        time.dateTime = date;
        time.textContent = new Date(date).toLocaleDateString("en-GB", {
          day: "2-digit", month: "short", year: "numeric"
        });

        li.appendChild(repoSpan);
        li.appendChild(link);
        li.appendChild(time);
        list.appendChild(li);
        added += 1;
      });

      if (added > 0) {
        if (stat) stat.textContent = String(list.children.length);
        if (note) {
          note.hidden = false;
          note.textContent =
            "live check: " + added + " newer merged pr" +
            (added === 1 ? "" : "s") + " added from github.";
        }
      }
    })
    .catch(function () {
      // Offline or rate-limited: keep the verified static list.
    });
})();
