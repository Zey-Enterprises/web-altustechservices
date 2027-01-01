# Altus Tech Services website

Production website for [Altus Tech Services](https://altustechservices.com), part of the Zey Enterprises portfolio. The site uses Jekyll, Liquid, and classic Sass. The vendored Minimal Mistakes source remains available under its MIT license but is no longer imported. See DESIGN.md for the visual system.

## Local development

Arthur runs the site through shell helpers defined outside this repository. Both target `~/workspace/zey-enterprises/web-altustechservices` and use `JEKYLL_ENV=production`, host `0.0.0.0`, and port `4004`:

- `jekyll-serve ats` loads `_config.yml` and uses the production URL.
- `jekyll-serve ats-dev` loads `_config.yml,_config_dev.yml` and uses `https://dev.altustechservices.com` for generated absolute URLs.

These are alternative modes; they intentionally share a port and are never run simultaneously. The helper provides Jekyll's normal watch/regeneration behavior and uses `watchexec` to restart Jekyll when the active config changes.

During normal interactive development, do not run a separate Jekyll build or server. After an edit, allow the existing process to regenerate or restart, then inspect [http://127.0.0.1:4004](http://127.0.0.1:4004). If it is unavailable, report that rather than silently starting another process.

Ruby 3.x and Bundler are the underlying prerequisites for the external helpers.

## GitHub Pages deployment

Production uses ordinary GitHub Pages branch deployment from `main` at `/ (root)`. The production `CNAME` and `_config.yml` use `altustechservices.com` with an empty `baseurl`; DNS is managed separately.

The tracked pre-push hook at `scripts/git-hooks/pre-push` intercepts pushes to remotes named `dev` or `staging`. It creates a temporary detached worktree, rewrites the deployment URL and `CNAME` for `dev.altustechservices.com` or `staging.altustechservices.com`, creates a deployment-only commit, force-pushes it with lease to that remote's `main`, and cancels the original push. Other remote names are untouched, and the source worktree and source commit are not changed.

Install or refresh the local hook from the tracked copy:

```sh
install -m 0755 scripts/git-hooks/pre-push .git/hooks/pre-push
```

## Site structure

Substantive pages live in `_pages/`, which is explicitly listed under `include` in `_config.yml` and has page defaults scoped there:

- `index.md`
- `websites.md`
- `technology.md` (the old path is served by `tech-services.html`, a redirect that preserves fragments and query parameters with JavaScript)
- `portfolio.md`
- `pricing.md`
- `about.md`
- `contact.md`

`404.md` stays at the repository root as the error helper page. Normal configuration and repository files also remain at root.

Reusable page components live in `_includes/`. Layouts live in `_layouts/`. Altus-specific Sass is divided across `_sass/ats/`, while the locally vendored Minimal Mistakes foundation is under `_sass/minimal-mistakes/`. Production images and scripts live in `assets/`.

## Page metadata

Use `title` as the canonical page title and default hero heading. Use `excerpt` as the page's human-readable summary for page introductions, listing cards, portfolio details, sharing, and metadata. Add `description` only when a separate search-engine description is genuinely useful; SEO falls back from `description` to `excerpt` to the site description in `_config.yml`.

Use `custom_opening: true` only when supplying a page-specific H1. Projects use their own layout.

## Portfolio collection

`_portfolio/` is the single canonical collection for websites, case studies, reviews, testimonials, and technology projects. Do not create separate collections for those content types.

Common front matter:

```yaml
title: "Project name"
client: "Client name"
kind: "website" # or case-study, review, testimonial, technology-project
client_type: "Professional services"
excerpt: "Short listing and project-detail description."
website_url: "https://example.com"
image: "/assets/images/portfolio/example.webp"
image_alt: "Desktop view of the example website"
services:
  - "Web design"
  - "Web development"
technologies:
  - "Jekyll"
featured:
  home: true
  websites: true
  portfolio: true
sort_order: 10
```

The body becomes the detail narrative. Set `kind` to `website`, `technology-project`, or `case-study`. Use `featured` to choose placements. Web Design highlights the first featured website by sort order. Home and Portfolio list projects separately from quotes.

## Recommendations

Use only approved material in the repository. Keep private drafts outside the checkout. Create a Markdown file under `_portfolio/recommendations/` with YAML front matter and no body. The folder defaults to `published: false` and `sitemap: false`. Publication is the explicit approval switch. Set `published: true` only after obtaining permission for the quote and public attribution. Both are required. Use a unique filename across the collection. This also makes the detail URL public, though excluded from the sitemap and marked noindex. Never put a draft in the main project folder.

```yaml
---
kind: review # or testimonial
published: false
title: "" # public page title
excerpt: "" # public summary
quote: ""
attribution: ""
role: "" # optional approved role or organization
source_url: "" # optional HTTPS link
project: "" # optional project filename without extension
services: [technology, websites] # include only relevant areas
featured:
  home: false
  portfolio: true
sort_order: 10
---
```

Omit unused optional fields. Home shows the first selected quote. Portfolio, matching services, and associated projects show all applicable quotes in order. No matching entries means no section.

## Contact and scheduling

Canonical contact information, the prefilled email outline, service-area text, and the existing Google Calendar appointment URL are stored in `_data/contact.yml`. Update that file rather than duplicating contact details in page content.

The shared booking link in `_includes/book.html` opens the configured Google Calendar URL directly. No scheduling script is needed. Arrange onsite visits by email.

## Local reference material

`.codex/` contains supplied brand and historical reference material. It is read-only input, excluded from Jekyll output, and intentionally ignored by Git. Production assets must be copied into `assets/`; public pages must never reference `.codex/`.
