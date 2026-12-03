---
layout: page
title: research
permalink: /research/
description: What we work on.
nav: true
nav_order: 2
---

<p class="research-jump">
  {% for area in site.data.research %}
    <a class="link-pill" href="#{{ area.id }}">{{ area.title }}</a>
  {% endfor %}
</p>

{% for area in site.data.research %}
<section class="research-area research-area-core" id="{{ area.id }}">
  <div class="research-area-head">
    <p class="research-area-index">0{{ forloop.index }}</p>
    <h2 class="research-title">{{ area.title }}</h2>
    <p class="research-tagline">{{ area.tagline }}</p>
  </div>
  <div class="research-area-visual research-story-{{ area.visual }}"><div class="research-art">{% include lab-visual.liquid kind=area.visual %}</div></div>
  <div class="research-area-body">
    <p class="research-summary">{{ area.summary }}</p>
    <ul class="research-keywords">{% for keyword in area.keywords %}<li>{{ keyword }}</li>{% endfor %}</ul>
  </div>
  <div class="research-themes">
    <p class="research-group-label">Research themes</p>
    <div class="research-theme-grid">
      {% for theme in area.themes %}
      <article class="research-theme">
        <h3>{{ theme.title }}</h3>
        <p>{{ theme.description }}</p>
        <div class="research-theme-links">
          {% for l in theme.links %}
            {% if l.url contains "://" %}{% assign href = l.url %}{% else %}{% assign href = l.url | relative_url %}{% endif %}
            <a class="link-pill" href="{{ href }}">{% case l.kind %}{% when 'paper' %}<span class="pill-kind">Paper</span>{% when 'code' %}<span class="pill-kind">Code</span>{% when 'demo' %}<span class="pill-kind">Demo</span>{% endcase %}<span>{{ l.label }}</span></a>
          {% endfor %}
        </div>
      </article>
      {% endfor %}
    </div>
  </div>
</section>
{% endfor %}
