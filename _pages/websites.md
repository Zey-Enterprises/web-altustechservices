---
title: Website design & development
excerpt: "I design new websites and improve existing ones around what your visitors need to find, understand, and do."
permalink: /websites/
---
{% assign sample = site.portfolio | where: "kind", "website" | where_exp: "work", "work.featured.websites == true" | sort: "sort_order" | first %}
{% if sample %}
<section class="mist"><div class="wrap block pair">
  <a href="{{ sample.url }}"><img class="preview" src="{{ sample.image }}" alt="{{ sample.image_alt }}" width="1200" height="800"></a>
  <div>{% if sample.slug == "integrated-fitness-coaching" %}<h2>A coaching site for prospective clients and readers</h2>
    <p>At Integrated Fitness Coaching, visitors can explore my coaching services or study training and nutrition on their own.</p>
    <p>I made pricing and scheduling easy to find from the service pages. Readers can explore articles and follow citations in a dedicated resource library.</p>
    {% else %}<h2>{{ sample.title }}</h2><p>{{ sample.excerpt }}</p>{% endif %}
    <a href="{{ sample.url }}">Explore {{ sample.title }} →</a>
  </div>
</div></section>
{% endif %}

<div class="wrap topics">
  <section class="split"><h2>New websites and redesigns</h2>
    <div><p>I start with your audience and the action that matters to you, whether that's an inquiry, a purchase, or a donation. I organize the pages, help write or edit the copy, and develop a visual style that fits your brand. I test the design on phones and larger screens.</p>
    <p>For existing sites, I can address slow pages, confusing navigation, broken forms, or WordPress plugin issues. If a migration makes sense, I'll plan the move and redirects so existing links keep working.</p></div>
  </section>
  <section class="split"><h2>Choosing a platform</h2>
    <div><p>For a site with occasional updates, a static site built with Jekyll can keep hosting simple. For frequent edits by several people, WordPress may suit your team better. I also build online stores, database-backed applications, and integrations with booking or customer management tools.</p>
    <p>For <a href="/portfolio/objective-law-initiative/">The Objective Law Initiative</a>, I built reusable publishing components so editors could link related legal materials without laying out every page by hand.</p></div>
  </section>
  <section class="split"><h2>Launch &amp; ownership</h2>
    <div><p>I handle domains, DNS, hosting, and deployment. Before launch, I check forms and mobile layouts, prepare search metadata, and configure analytics so you can see how visitors find and use the site.</p>
    <p>We'll agree on account ownership and access before launch. I can manage updates and hosting or set up your own accounts and document how to publish changes. Migration and training can be included in the quote.</p>
    <div class="actions"><a href="/portfolio/">More website projects →</a><a href="/pricing/">Website pricing →</a></div></div>
  </section>
</div>
{% include recommendations.html service="websites" %}
{% include cta.html title="Planning a website?" %}
