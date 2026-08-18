# Altus Tech Services website

Production website for [Altus Tech Services](https://altustechservices.com), part of the Zey Enterprises portfolio. The site is a fast, static Jekyll build with a locally vendored and customized Minimal Mistakes 4.28.0 foundation, used under its MIT license.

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
- `tech-services.md`
- `portfolio.md`
- `pricing.md`
- `about.md`
- `contact.md`

`404.md` stays at the repository root as the error helper page. Normal configuration and repository files also remain at root.

Reusable page components live in `_includes/`. Layouts live in `_layouts/`. Altus-specific Sass is divided across `_sass/ats/`, while the locally vendored Minimal Mistakes foundation is under `_sass/minimal-mistakes/`. Production images and scripts live in `assets/`.

## Portfolio collection

`_portfolio/` is the single canonical collection for websites, case studies, reviews, testimonials, and technology projects. Do not create separate collections for those content types.

Common front matter:

```yaml
title: "Project name"
client: "Client name"
kind: "website" # or case-study, review, testimonial, technology-project
client_type: "Professional services"
summary: "Short listing description."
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

The body becomes the project-detail narrative. Templates tolerate fields that do not apply to every `kind`. To add a review or case study, create one file in `_portfolio/`, select the appropriate `kind`, omit inapplicable website fields, and set the desired `featured` placements.

## Contact and scheduling

Canonical contact information, the prefilled email outline, service-area text, and the existing Google Calendar appointment URL are stored in `_data/contact.yml`. Update that file rather than duplicating contact details in page content.

The Google Calendar desktop scheduling proxy is implemented in `_includes/google_scheduling_proxy_button.html`. It uses Google's scheduling popover on desktop and the ordinary appointment URL on mobile or when the scheduling script is unavailable.

## Hero system

`_includes/page__hero.html`, `assets/js/ats-hero-carousel.js`, and the related Altus Sass implement the reusable overlay system. Supported front matter includes:

- `overlay_title`
- `kicker`
- `overlay_filter`
- `overlay_color`
- `overlay_image` or multiple `overlay_images`
- `overlay_interval`
- per-image `focal_point` and `anchor_point`
- `overlay_title_width` and `mobile_overlay_title_width`
- action buttons

The carousel respects reduced-motion preferences and retains a useful static first image without JavaScript.

## Local reference material

`.codex/` contains supplied brand and historical reference material. It is read-only input, excluded from Jekyll output, and intentionally ignored by Git. Production assets must be copied into `assets/`; public pages must never reference `.codex/`.
