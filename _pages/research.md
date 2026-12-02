---
layout: page
title: research
permalink: /research/
description: What we work on.
nav: true
nav_order: 2
---

{% assign core_areas = site.data.research | where_exp: "area", "area.visual" %}
{% assign related_areas = site.data.research | where_exp: "area", "area.visual == nil" %}

<p>
  {% for area in site.data.research %}
    <a class="link-pill" href="#{{ area.id }}">{{ area.title }}</a>
  {% endfor %}
</p>

{% for area in site.data.research %}
{% if area.id == core_areas.first.id %}<p class="research-group-label">Core research areas</p>{% endif %}
{% if area.id == related_areas.first.id %}<p class="research-group-label">Related research areas</p>{% endif %}
<section class="research-area{% if area.visual %} research-area-core{% endif %}" id="{{ area.id }}">
  {% if area.visual %}
    <div class="research-area-visual research-story-{{ area.visual }}"><div class="research-art">{% include lab-visual.liquid kind=area.visual %}</div></div>
  {% endif %}
  <div class="research-area-body">
  <h2 class="research-title">{{ area.title }}</h2>
  <p class="research-tagline">{{ area.tagline }}</p>
  {% if area.image %}
    <img class="research-img" src="{{ area.image | prepend: '/assets/img/research/' | relative_url }}" alt="{{ area.title }}" loading="lazy">
  {% endif %}
  {{ area.summary | markdownify }}
  {% if area.highlights %}
    <ul class="research-highlights">
      {% for h in area.highlights %}
        <li>
          <span class="research-highlight-title">{{ h.title }}</span>
          {% for l in h.links %}
            {% if l.url contains "://" %}{% assign href = l.url %}{% else %}{% assign href = l.url | relative_url %}{% endif %}
            <a class="link-pill" href="{{ href }}">{{ l.name }}</a>
          {% endfor %}
        </li>
      {% endfor %}
    </ul>
  {% endif %}
  </div>
</section>
{% endfor %}
