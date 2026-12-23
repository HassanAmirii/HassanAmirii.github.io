# hassanamirii.github.io

Hassan Amiri's portfolio, projects, blog and open-source contributions.
Plain Jekyll — GitHub Pages builds and deploys it automatically on push.
No CMS, no database, no build step to run by hand.

## Structure

- `index.html` — home (identity card)
- `projects/index.html` — project cards, driven by `_data/projects.yml`
- `blog/index.html` — one writing list: on-site posts + external entries
- `open-source/index.html` — contributions, driven by `_data/contributions.yml`
- `_posts/` — blog entries (Markdown)
- `_drafts/example-post.md` — copy this to start a post
- `assets/css/main.css`, `assets/js/open-source.js`

## Publishing a post that lives here

1. Copy `_drafts/example-post.md` to `_posts/YYYY-MM-DD-your-slug.md`.
2. Set `title`, `date`, `description`; delete the `external_url`/`source`
   lines and keep `layout: post`.
3. Write Markdown, commit, push. It appears at `/blog/your-slug/`.

## Linking a post that lives elsewhere (X, Hashnode, Bear…)

Same as above, but keep `layout: redirect` and set:

```yaml
external_url: "https://example.com/your-post"
source: "x"
```

It shows in the same `/blog/` list with a ↗ and the source label, and its
own `/blog/your-slug/` URL redirects outward.

## Open-source contributions

Verified entries live in `_data/contributions.yml`, each labelled by kind
(`merged_pr`, `direct_commit`, `closed_pr`). Add new verified work there.

The page also checks the GitHub API in the visitor's browser
(`assets/js/open-source.js`) for merged PRs by `HassanAmirii` in other
people's repos and adds any that aren't listed yet, so new merged work
appears without a rebuild. If the API is unreachable or rate-limited, the
static verified list is shown unchanged.

## Local preview (optional)

GitHub Pages builds the site on push, so this is only for checking changes
beforehand. With Ruby installed:

```sh
gem install jekyll bundler
jekyll serve
```

Then open http://localhost:4000.

## Images and GIFs in posts

Standard Markdown works, and media scales to the column width on mobile:

```md
![alt text](/assets/images/my-diagram.png)
![demo](/assets/images/demo.gif)
```

Put image/GIF files in `assets/images/` in this repo, or link an external
image URL the same way. Captions: wrap in a figure if you want one.
