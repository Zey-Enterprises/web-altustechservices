---
title: "Contact"
description: "Email Altus Tech Services about a website or technology project, or schedule a free 30-minute consultation."
permalink: /contact/
tagline: "Choose the path that fits: send useful project details by email, or schedule a free 30-minute conversation about goals and fit."
header:
  kicker: "Start here"
  overlay_title: "Tell us what you are trying to accomplish."
  overlay_title_width: "13ch"
  overlay_image: /assets/images/hero/business-systems.webp
  overlay_image_focal_point: "76% 50%"
  overlay_image_anchor_point: "73% 50%"
---

{% assign contact = site.data.contact %}
{% capture email_href %}mailto:{{ contact.email }}?subject={{ contact.email_subject | uri_escape }}&body={{ contact.email_body | uri_escape }}{% endcapture %}

<section class="ats-section ats-contact-options">
  <article class="ats-contact-card ats-contact-card--primary">
    <p class="ats-card-number">01</p><h2>Email us about the project or problem</h2><p>The email link opens a useful outline so you can share the context that will help us respond. Fill in what you know and leave the rest blank.</p><a class="ats-button ats-button--light" href="{{ email_href | strip }}">Open a pre-addressed email</a><p class="ats-contact-direct">Or write directly to <a href="mailto:{{ contact.email }}">{{ contact.email }}</a>.</p>
  </article>
  <article class="ats-contact-card">
    <p class="ats-card-number">02</p><h2>Schedule a free consultation</h2><p>The free 30-minute remote consultation is for discussing goals, evaluating fit, understanding broad scope, and identifying likely next steps. It is not a free substantive consulting session.</p>{% include google_scheduling_proxy_button.html id="contact-scheduler" label="Schedule a free consultation" class="ats-button" %}
  </article>
</section>

<section class="ats-section ats-contact-prep">
  <div><p class="ats-kicker">Helpful context</p><h2>You do not need a perfect brief.</h2><p>Any of these details can help us understand the situation faster:</p></div>
  <ul class="ats-check-list"><li>Your business or organization</li><li>The website or relevant links</li><li>What you want to accomplish</li><li>What is happening now</li><li>Current vendors, platforms, or equipment</li><li>Desired timing</li><li>Remote or onsite preference</li><li>Location, if onsite</li></ul>
</section>

<section class="ats-section ats-location-grid">
  <article><p class="ats-kicker">Remote</p><h2>Nationwide</h2><p>Website projects, consulting, implementation, and most troubleshooting are available remotely across the United States. Remote work is strongly preferred.</p></article>
  <article><p class="ats-kicker">Onsite</p><h2>Colorado Front Range</h2><p>Onsite service is available by arrangement in Bailey, Conifer, nearby mountain communities, the Denver metro area, and the broader Front Range.</p></article>
  <article><p class="ats-kicker">Local consultation</p><h2>Bailey &amp; Conifer</h2><p>When seeing the environment is genuinely useful, Bailey and Conifer prospects may schedule a free 30-minute onsite consultation.</p></article>
</section>

<section class="ats-section ats-availability"><h2>Scheduled professional service</h2><p>Altus is not a round-the-clock emergency-response provider. Work and response expectations are scheduled and established clearly for the engagement.</p></section>

