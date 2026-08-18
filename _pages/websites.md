---
title: "Website Design, Development & Improvement"
description: "Professional new websites, redesigns, rescue work, migrations, maintenance, and custom web development for small businesses and organizations."
permalink: /websites/
tagline: "A clear, fast, maintainable website—plus the technical work around it. We can build new, improve what exists, or untangle a setup that has become difficult to manage."
header:
  kicker: "Website services"
  overlay_title: "A website built around the business—not the tool."
  overlay_title_width: "14ch"
  overlay_image: /assets/images/hero/web-design.webp
  overlay_image_focal_point: "76% 50%"
  overlay_image_anchor_point: "73% 50%"
  actions:
    - label: "Discuss your website"
      url: /contact/
      class: "ats-button ats-button--light"
    - label: "See website work"
      url: /portfolio/
      class: "ats-button ats-button--outline-light"
---

<section class="ats-section ats-section--intro">
  <div class="ats-section-heading"><p class="ats-kicker">New or existing</p><h2>From a focused informational site to a custom web application.</h2></div>
  <div class="ats-prose-grid">
    <p class="ats-large-copy">Altus is especially well suited to professional, business, and organizational websites where clarity, credibility, and reliable operation matter.</p>
    <p>We also handle sophisticated work when the problem calls for it: WordPress, ecommerce, database-backed sites, custom applications, unusual integrations, and migrations. The implementation is chosen around what customers need and how your business actually operates—not sold as the product.</p>
  </div>
</section>

<section class="ats-section ats-section--tint">
  <div class="ats-section-heading ats-section-heading--center"><p class="ats-kicker">Capabilities</p><h2>Everything your website needs to work reliably.</h2><p>You can engage us for one part or for the whole project.</p></div>
  <div class="ats-capability-grid">
    <article><h3>Plan &amp; structure</h3><ul><li>Goals and requirements</li><li>Information architecture</li><li>User experience</li><li>Content organization</li><li>Platform and hosting choices</li></ul></article>
    <article><h3>Design &amp; build</h3><ul><li>Responsive web design</li><li>Custom components</li><li>WordPress and static sites</li><li>Ecommerce and databases</li><li>Custom web applications</li></ul></article>
    <article><h3>Connect &amp; measure</h3><ul><li>Forms and lead capture</li><li>Analytics</li><li>Conversion tracking</li><li>System integrations</li><li>Google Business Profile help</li></ul></article>
    <article><h3>Launch &amp; operate</h3><ul><li>Domains and DNS</li><li>Hosting and SSL</li><li>Deployment</li><li>Migrations and redirects</li><li>Maintenance and improvements</li></ul></article>
  </div>
</section>

<section class="ats-section ats-rescue">
  <div><p class="ats-kicker">Website rescue</p><h2>Already have a website that has become hard to manage?</h2></div>
  <div>
    <p>You do not have to agree to a rebuild before we will help. We can investigate the system you have, stabilize the urgent parts, and identify which changes are worth making.</p>
    <div class="ats-tag-cloud"><span>WordPress themes</span><span>Page builders</span><span>Plugins</span><span>Forms</span><span>Email delivery</span><span>Hosting</span><span>Domains</span><span>Redirects</span><span>Analytics</span><span>Site structure</span><span>Copy</span><span>Integrations</span></div>
    <p>Sometimes a targeted repair is the right answer. Sometimes the accumulated cost and risk make a rebuild more sensible. We will explain the tradeoff.</p>
  </div>
</section>

<section class="ats-section">
  <div class="ats-section-heading"><p class="ats-kicker">Content, search, and marketing foundations</p><h2>Make the site understandable to people—and to search engines.</h2></div>
  <div class="ats-three-column">
    <article><h3>Content support</h3><p>Light editing and organization may fit within a website scope. Substantial copywriting or content development adds work, and we need enough substantive source material from you to produce accurate, credible content.</p></article>
    <article><h3>SEO fundamentals</h3><p>We build sound technical and on-page foundations: semantic structure, useful metadata, crawlability, performance, accessible content, redirects, and search-friendly organization.</p></article>
    <article><h3>Measurement</h3><p>We can configure analytics and conversion tracking so you can understand which pages and actions support the business. Selected engagements may also include advertising or social-media work.</p></article>
  </div>
</section>

<section class="ats-section ats-managed">
  <div class="ats-section-heading ats-section-heading--center"><p class="ats-kicker">Hosting and management</p><h2>Choose the operating model that fits.</h2></div>
  <div class="ats-two-cards">
    <article><h3>Altus-managed</h3><p>We may manage hosting, source infrastructure, registrar or domain settings, DNS, deployment, and maintenance for a modest ongoing fee. When reasonable, we can provide self-service access to relevant systems.</p></article>
    <article><h3>Client-managed</h3><p>We can establish or configure client-owned vendor accounts, deploy the site there, and provide migration, documentation, or handoff as appropriate. That additional setup and handoff work may affect project cost.</p></article>
  </div>
  <p class="ats-centered-note">Infrastructure ownership, access, and management arrangements are established clearly as part of the project scope.</p>
</section>

<section class="ats-section">
  <div class="ats-section-heading ats-section-heading--split"><div><p class="ats-kicker">Website portfolio</p><h2>Recent work</h2></div><a class="ats-text-link" href="{{ '/portfolio/' | relative_url }}">View all work <span aria-hidden="true">→</span></a></div>
  <div class="ats-portfolio-grid">
    {% assign website_work = site.portfolio | where: 'kind', 'website' | where_exp: 'item', 'item.featured.websites == true' | sort: 'sort_order' %}
    {% for item in website_work %}{% include portfolio_card.html item=item %}{% endfor %}
    <div class="ats-coming-soon"><span aria-hidden="true">+</span><h3>More coming soon</h3><p>Additional website and technology work will be added as it is ready to share.</p></div>
  </div>
</section>

{% include cta.html scheduler_id="websites-closing-scheduler" title="What should your website do better?" text="Tell us whether you are starting new, planning a redesign, or trying to fix a complicated existing setup. A free 30-minute remote consultation can help establish fit and likely next steps." %}
