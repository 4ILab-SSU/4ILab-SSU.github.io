---
layout: page
title: join us
permalink: /join/
description: 인공지능에 관심 있고 열정적인 분들을 기다립니다
nav: true
nav_order: 7
---

{% assign copy = site.data.join[page.lang] %}
{% assign rec = site.data.recruitment %}
{% assign counts = "postdocs,phd,ms,undergraduate" | split: "," %}
{% assign n_post = 0 %}{% assign n_grad = 0 %}{% assign n_ug = 0 %}
{% for group in site.data.members.groups %}
  {% if group.id == 'postdocs' %}{% assign n_post = group.members.size %}{% endif %}
  {% if group.id == 'phd' or group.id == 'ms' %}{% assign n_grad = n_grad | plus: group.members.size %}{% endif %}
  {% if group.id == 'undergraduate' %}{% assign n_ug = group.members.size %}{% endif %}
{% endfor %}
<div class="join-page">
  <section class="join-lead">
    <h2>{{ copy.lead_title }}</h2>
    <p>{{ copy.lead }}</p>
    <div class="join-lead-actions">
      <a class="join-button" href="mailto:{{ rec.email }}?subject={{ copy.mail_subject | url_encode }}">{{ copy.cta_primary }} <span aria-hidden="true">→</span></a>
      <a class="join-text-link" href="{{ '/research/' | relative_url }}">{{ copy.cta_secondary }} <span aria-hidden="true">↗</span></a>
    </div>
  </section>

  <section aria-labelledby="join-intro">
    <div class="join-heading"><h2 id="join-intro">{{ copy.intro_title }}</h2><a class="join-text-link" href="{{ '/people/' | relative_url }}#professor">{{ copy.intro_link }} <span aria-hidden="true">↗</span></a></div>
    <p class="join-intro">{{ copy.intro }}</p>
  </section>

  <section aria-labelledby="join-paths">
    <div class="join-heading"><h2 id="join-paths">{{ copy.paths_title }}</h2><p>{{ copy.paths_note }}</p></div>
    <ol class="join-paths">
      {% for path in copy.paths %}
      <li class="join-path"><span class="join-path-stage">{{ path.stage }}</span><h3>{{ path.title }}</h3><p>{{ path.text }}</p></li>
      {% endfor %}
    </ol>
    <p class="join-team"><strong>{{ copy.team_title }}.</strong> {{ copy.team | replace: '%P%', n_post | replace: '%G%', n_grad | replace: '%U%', n_ug }}</p>
  </section>

  <section aria-labelledby="join-roadmap">
    <div class="join-heading"><h2 id="join-roadmap">{{ copy.roadmap_title }}</h2><p>{{ copy.roadmap_note }}</p></div>
    <ol class="join-roadmap">
      {% for step in copy.roadmap %}<li><span class="join-step-number">0{{ forloop.index }}</span><h3>{{ step.title }}</h3><p>{{ step.text }}</p></li>{% endfor %}
    </ol>
  </section>

  <section aria-labelledby="join-achievements">
    <div class="join-heading"><h2 id="join-achievements">{{ copy.achievements_title }}</h2></div>
    {% include student-highlights.liquid %}
  </section>

  <section aria-labelledby="join-topics">
    <div class="join-heading"><h2 id="join-topics">{{ copy.topics_title }}</h2><a class="join-text-link" href="{{ '/research/' | relative_url }}">{{ copy.topics_link }} <span aria-hidden="true">↗</span></a></div>
    <div class="join-topics">
      {% for area in site.data.home.research.areas %}
      <a class="join-topic" href="{{ '/research/' | relative_url }}#{{ area.id }}"><span class="join-topic-label">{{ area.label }}</span><h3 lang="ko">{{ area.title }}</h3><p lang="ko">{{ area.description }}</p>{% assign detail = site.data.research | where: 'id', area.id | first %}{% if detail.keywords %}<span class="join-topic-keywords">{% for k in detail.keywords %}<span>{{ k }}</span>{% endfor %}</span>{% endif %}</a>
      {% endfor %}
    </div>
  </section>

  <section aria-labelledby="join-faq">
    <div class="join-heading"><h2 id="join-faq">{{ copy.faq_title }}</h2></div>
    <div class="join-faq">
      {% for item in copy.faq %}<details><summary>{{ item.q }}</summary><p>{{ item.a }}</p></details>{% endfor %}
    </div>
  </section>

  <section aria-labelledby="join-apply">
    <div class="join-heading"><h2 id="join-apply">{{ copy.apply_title }}</h2></div>
    <ol class="join-apply">
      {% for step in copy.apply %}<li><span class="join-step-number">0{{ forloop.index }}</span><div><h3>{{ step.title }}</h3><p>{{ step.text }}</p></div></li>{% endfor %}
    </ol>
    <p class="join-contact"><a href="mailto:{{ rec.email }}?subject={{ copy.mail_subject | url_encode }}">{{ rec.email }}</a></p>
    <div class="join-forms"><span>{{ copy.forms_title }}</span>{% for resource in rec.resources %}<a class="link-pill" href="{{ resource.url | escape }}">{{ resource.title | escape }} ↗</a>{% endfor %}</div>
    <div class="table-responsive"><table class="join-who">
      <thead><tr>{% for h in copy.who_head %}<th>{{ h }}</th>{% endfor %}</tr></thead>
      <tbody>{% for row in copy.who %}<tr><td>{{ row[0] }}</td><td>{{ row[1] }}</td></tr>{% endfor %}</tbody>
    </table></div>
  </section>

  <p class="join-explore"><strong>{{ copy.explore_title }}</strong> <a href="{{ '/people/' | relative_url }}">{{ copy.explore[0] }}</a> · <a href="{{ '/research/' | relative_url }}">{{ copy.explore[1] }}</a> · <a href="{{ '/lab-life/' | relative_url }}">{{ copy.explore[2] }}</a></p>
</div>
