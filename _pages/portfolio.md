---
title: "Portfolio"
description: "Website design and development work by Altus Tech Services, with room for future technology projects, case studies, and verified customer results."
permalink: /portfolio/
tagline: "Websites designed around distinct organizations, audiences, content, and operating needs."
header:
  kicker: "Selected work"
  overlay_title: "Different organizations. Deliberately different websites."
  overlay_title_width: "15ch"
  overlay_image: /assets/images/hero/web-design.webp
  overlay_image_focal_point: "76% 50%"
  overlay_image_anchor_point: "73% 50%"
---

<section class="ats-section ats-section--intro">
  <div class="ats-prose-grid"><p class="ats-large-copy">A good portfolio should show judgment, not a row of identical templates.</p><p>This collection is the source of truth for Altus work. It currently emphasizes websites and is structured to accommodate future case studies, technology projects, reviews, and testimonials without turning them into separate systems.</p></div>
</section>

<section class="ats-section ats-section--flush-top">
  <div class="ats-portfolio-grid">
    {% assign all_work = site.portfolio | where_exp: 'item', 'item.featured.portfolio == true' | sort: 'sort_order' %}
    {% for item in all_work %}{% include portfolio_card.html item=item %}{% endfor %}
    <div class="ats-coming-soon"><span aria-hidden="true">+</span><h3>More coming soon</h3><p>Additional website and technology work will be added as it is ready to share.</p></div>
  </div>
</section>

{% include cta.html scheduler_id="portfolio-closing-scheduler" title="Have a project that needs this kind of attention?" text="We can start with a focused informational site, improve an existing platform, or scope a more complex build around your organization’s actual needs." %}

