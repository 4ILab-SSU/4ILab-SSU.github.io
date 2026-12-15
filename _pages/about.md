---
layout: default
title: 4I Lab
permalink: /
description: "We explore AI for medical imaging, multimodal understanding, and trustworthy media. Meet the people and ideas at 4I Lab, Soongsil University."
---

{% assign home = site.data.home %}
<div class="lab-home ax-home">
  <section class="ax-hero" aria-labelledby="home-heading">
    <div class="hero-field" aria-hidden="true"><canvas></canvas></div>
    <div class="ax-hero-copy">
      <p class="ax-eyebrow" lang="en">Integrated Information &amp; Intelligence Imaging Laboratory</p>
      <h1 id="home-heading" class="ax-hero-title">{{ home.hero.headline }} <span>{{ home.hero.headline_accent }}</span></h1>
      <p class="ax-hero-sub" lang="ko">{{ home.hero.description }}</p>
      <div class="ax-actions">
        <a class="ax-btn ax-btn-fill" href="{{ '/join/' | relative_url }}">{{ home.join.primary_label }}</a>
        <a class="ax-btn" href="{{ '/research/' | relative_url }}">Explore our research <span aria-hidden="true">›</span></a>
      </div>
    </div>
  </section>

  <section class="ax-section ax-band" aria-labelledby="spotlight-heading">
    <header class="ax-head"><p class="ax-eyebrow">RESEARCH IN FOCUS</p><h2 id="spotlight-heading">Accepted at <br>top-tier venues.</h2><p>{{ site.data.highlight.title }}</p></header>
    <div class="ax-gallery">
      <ul class="ax-gallery-track">
        {% for paper in site.data.highlight.items %}
        <li><a class="ax-tile ax-paper" href="{{ paper.url | default: '/publications/' | relative_url }}"><span class="ax-paper-figure{% unless paper.figure %} is-empty{% endunless %}">{% if paper.figure %}<img src="{{ paper.figure | prepend: '/assets/img/highlight/' | relative_url }}" alt="{{ paper.short_title | default: paper.title | escape }} — main figure" width="{{ paper.figure_width }}" height="{{ paper.figure_height }}" loading="lazy" decoding="async">{% else %}<span aria-hidden="true">{{ paper.venue }}</span>{% endif %}{% if paper.accepted %}<span class="ax-paper-badge"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3.2 8.4l3 3 6.6-6.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><b>Accepted</b><span>{{ paper.accepted }}</span></span>{% endif %}</span><span class="ax-tile-label"><span>{{ paper.venue | default: 'FEATURED RESEARCH' }}</span>{% if paper.impact_factor %}<span class="ax-paper-chip">IF {{ paper.impact_factor }}</span>{% endif %}{% if paper.acceptance_rate %}<span class="ax-paper-chip">Acceptance rate {{ paper.acceptance_rate }}%</span>{% endif %}</span><h3>{{ paper.short_title | default: paper.title }}</h3>{% if paper.summary %}<p lang="ko">{{ paper.summary }}</p>{% endif %}{% if paper.congrats %}<span class="ax-paper-cheer"><span class="ax-paper-faces">{% for n in paper.congrats %}{% for g in site.data.members.groups %}{% for m in g.members %}{% if m.name == n and m.photo %}<img src="{{ m.photo | prepend: '/assets/img/members/' | relative_url }}" alt="" width="40" height="40" loading="lazy" decoding="async">{% endif %}{% endfor %}{% endfor %}{% endfor %}</span><span>Congratulations 🎉 {{ paper.congrats | join: ' · ' }}</span></span>{% endif %}<span class="ax-tile-foot">{{ paper.authors }}</span></a></li>
        {% endfor %}
      </ul>
      <div class="ax-gallery-nav"><button type="button" data-dir="-1" aria-label="Previous"><span aria-hidden="true">‹</span></button><button type="button" data-dir="1" aria-label="Next"><span aria-hidden="true">›</span></button></div>
    </div>
    {% if site.data.highlight.note %}<p class="ax-note">{{ site.data.highlight.note }}</p>{% endif %}
    <p class="ax-more"><a class="ax-link" href="{{ '/publications/' | relative_url }}">Browse publications <span aria-hidden="true">›</span></a></p>
  </section>

  <section class="ax-statement" aria-label="4I Lab">
    <p class="ax-statement-text" lang="ko">{{ home.statement }}</p>
  </section>

  <section class="ax-section" id="research" aria-labelledby="research-heading">
    <header class="ax-head"><p class="ax-eyebrow">{{ home.research.eyebrow }}</p><h2 id="research-heading" lang="ko">{{ home.research.title }}</h2><p lang="ko">{{ home.research.description }}</p></header>
    <div class="research-stories">
      {% for area in home.research.areas %}
      <a class="research-story research-story-{{ area.visual }}" href="{{ '/research/' | relative_url }}#{{ area.id }}">
        <div class="research-art">{% include lab-visual.liquid kind=area.visual %}<span class="art-number">0{{ forloop.index }}</span></div>
        <div class="research-story-body"><p class="section-label">{{ area.label }}</p><h3 lang="ko">{{ area.title }}</h3><p lang="ko">{{ area.description }}</p><div class="story-bottom"><span>{{ area.tags }}</span><span aria-hidden="true">↗</span></div></div>
      </a>
      {% endfor %}
    </div>
    <p class="ax-more"><a class="ax-link" href="{{ '/research/' | relative_url }}">All research <span aria-hidden="true">›</span></a></p>
  </section>

  <section class="ax-section" aria-labelledby="news-heading">
    <header class="ax-head"><p class="ax-eyebrow">LATEST UPDATES</p><h2 id="news-heading">What's happening.</h2></header>
    <div class="ax-news">{% assign recent_news = site.news | sort: 'date' | reverse %}{% for item in recent_news limit: 3 %}<article class="ax-tile ax-news-item"><div class="ax-news-meta"><time datetime="{{ item.date | date_to_xmlschema }}">{{ item.date | date: '%Y.%m.%d' }}</time>{% include news-kind.liquid item=item %}</div><div class="ax-news-body">{% include news-content.liquid item=item %}</div></article>{% endfor %}</div>
    <p class="ax-more"><a class="ax-link" href="{{ '/news/' | relative_url }}">All news <span aria-hidden="true">›</span></a></p>
  </section>

  <section class="ax-cta" id="join" aria-labelledby="join-heading">
    <p class="ax-eyebrow">{{ home.join.eyebrow }}</p>
    <h2 id="join-heading" lang="ko">{{ home.join.title }}</h2>
    <p class="ax-cta-text" lang="ko">{{ home.join.description }}</p>
    <div class="ax-actions"><a class="ax-btn ax-btn-fill" href="mailto:{{ site.data.recruitment.email }}">{{ site.data.recruitment.email }}</a><a class="ax-btn" href="{{ '/join/' | relative_url }}">{{ home.join.primary_label }} <span aria-hidden="true">›</span></a></div>
    <p class="ax-cta-note" lang="ko">{{ home.join.action_note }}</p>
  </section>

  <section class="home-collaborators" aria-label="Collaborators">
    <p class="section-label">COLLABORATORS</p>
    <div class="logo-marquee">
      <div class="logo-track">
        <ul>{% for c in site.data.collaborators %}<li><img src="{{ c.logo | prepend: '/assets/img/collaborators/' | relative_url }}" alt="{{ c.name | escape }}" width="{{ c.width }}" height="{{ c.height }}" loading="lazy" decoding="async"></li>{% endfor %}</ul>
        <ul aria-hidden="true">{% for c in site.data.collaborators %}<li><img src="{{ c.logo | prepend: '/assets/img/collaborators/' | relative_url }}" alt="" width="{{ c.width }}" height="{{ c.height }}" loading="lazy" decoding="async"></li>{% endfor %}</ul>
      </div>
    </div>
  </section>
</div>
<script src="{{ '/assets/js/hero-field.js' | relative_url | bust_file_cache }}" defer></script>
<script src="{{ '/assets/js/home-motion.js' | relative_url | bust_file_cache }}" defer></script>
