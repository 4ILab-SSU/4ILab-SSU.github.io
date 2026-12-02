---
layout: default
title: 4ILab
permalink: /
description: "We explore AI for medical imaging, multimodal understanding, and trustworthy media. Meet the people and ideas at 4ILab, Soongsil University."
---

{% assign home = site.data.home %}
<div class="lab-home">
  {% capture journal_count %}{% bibliography_count --query @article %}{% endcapture %}
  {% capture conference_count %}{% bibliography_count --query @inproceedings %}{% endcapture %}
  {% assign ongoing_projects = site.data.grants | where: 'status', 'ongoing' %}
  <section class="home-hero" aria-labelledby="home-heading">
    <div class="hero-copy">
      <h1 id="home-heading">{{ home.hero.name }}</h1>
      <p class="hero-full-name">{{ home.hero.full_name | escape }}</p>
      <p class="hero-korean-name" lang="ko">{{ home.hero.name_ko | escape }}</p>
      <p class="hero-affiliation"><span>{{ home.hero.affiliation }}</span><span>{{ home.hero.location }}</span></p>
      <p class="hero-tagline">{{ home.hero.headline }} <span>{{ home.hero.headline_accent }}</span></p>
      <p class="hero-description" lang="ko">{{ home.hero.description }}</p>
      <div class="home-actions">
        <a class="home-button" href="{{ '/research/' | relative_url }}">Explore our research <span aria-hidden="true">↗</span></a>
        <a class="text-link" href="{{ '/join/' | relative_url }}">{{ home.join.primary_label }} <span aria-hidden="true">→</span></a>
      </div>
    </div>
    <dl class="glance-stats" aria-label="Lab at a glance">
      <div><dt>Journal papers</dt><dd>{{ journal_count | strip }}</dd></div>
      <div><dt>Conference papers</dt><dd>{{ conference_count | strip }}</dd></div>
      <div><dt>Patents filed &amp; registered</dt><dd>{{ site.data.patents.size }}</dd></div>
      <div><dt>Ongoing funded projects</dt><dd>{{ ongoing_projects.size }}</dd></div>
    </dl>
  </section>

  <section class="home-glance" aria-label="Published in">
    <div class="glance-venues"><p class="section-label">PUBLISHED IN</p><ul>{% for venue in home.glance.venues %}<li>{{ venue }}</li>{% endfor %}</ul></div>
  </section>

  <section class="home-section" aria-labelledby="research-heading">
    <div class="section-heading"><div><p class="section-label">01 / {{ home.research.eyebrow }}</p><h2 id="research-heading" lang="ko">{{ home.research.title }}</h2><p lang="ko">{{ home.research.description }}</p></div><a class="text-link" href="{{ '/research/' | relative_url }}">All research <span aria-hidden="true">↗</span></a></div>
    <div class="research-stories">
      {% for area in home.research.areas %}
      <a class="research-story research-story-{{ area.visual }}" href="{{ '/research/' | relative_url }}#{{ area.id }}">
        <div class="research-art">{% include lab-visual.liquid kind=area.visual %}<span class="art-number">0{{ forloop.index }}</span></div>
        <div class="research-story-body"><p class="section-label">{{ area.label }}</p><h3 lang="ko">{{ area.title }}</h3><p lang="ko">{{ area.description }}</p><div class="story-bottom"><span>{{ area.tags }}</span><span aria-hidden="true">↗</span></div></div>
      </a>
      {% endfor %}
    </div>
  </section>

  <section class="research-spotlight" aria-labelledby="spotlight-heading">
    <div class="spotlight-intro"><p class="section-label">02 / RESEARCH IN FOCUS</p><h2 id="spotlight-heading">New ideas. <br>Shared with <br>the world.</h2><p>{{ site.data.highlight.title }}</p><a class="text-link" href="{{ '/publications/' | relative_url }}">Browse publications <span aria-hidden="true">↗</span></a></div>
    <div class="spotlight-papers">
      {% for paper in site.data.highlight.items %}
      <a class="spotlight-paper" href="{{ paper.url | default: '/publications/' | relative_url }}"><span class="paper-index">0{{ forloop.index }} / {{ paper.venue | default: 'FEATURED RESEARCH' }}</span><h3>{{ paper.short_title | default: paper.title }}</h3>{% if paper.summary %}<p lang="ko">{{ paper.summary }}</p>{% endif %}<div class="paper-bottom"><span>{{ paper.authors }}</span><span aria-hidden="true">↗</span></div></a>
      {% endfor %}
      {% if site.data.highlight.note %}<p class="spotlight-note">{{ site.data.highlight.note }}</p>{% endif %}
    </div>
  </section>

  {% assign professor = site.data.members.groups | where: 'id', 'professor' | first %}{% assign professor = professor.members | first %}
  <section class="home-section home-pi" aria-labelledby="pi-heading">
    <img src="{{ professor.photo | prepend: '/assets/img/members/' | relative_url }}" alt="{{ home.pi.name | escape }}" width="413" height="531" loading="lazy" decoding="async">
    <div class="pi-copy">
      <p class="section-label">03 / PRINCIPAL INVESTIGATOR</p>
      <h2 id="pi-heading">{{ home.pi.name }}</h2>
      <p class="pi-role" lang="ko">{{ home.pi.role }}</p>
      <p class="pi-description" lang="ko">{{ home.pi.description }}</p>
      <ul class="pi-credentials">{% for item in home.pi.credentials %}<li lang="ko">{{ item }}</li>{% endfor %}</ul>
      <a class="text-link" href="{{ '/professor/' | relative_url }}">View profile <span aria-hidden="true">↗</span></a>
    </div>
  </section>

  <section class="home-section home-projects" aria-labelledby="projects-heading">
    <div class="section-heading"><div><p class="section-label">04 / FUNDED RESEARCH</p><h2 id="projects-heading">Ongoing funded projects</h2></div><a class="text-link" href="{{ '/projects/' | relative_url }}">All projects <span aria-hidden="true">↗</span></a></div>
    {% assign ongoing_sorted = ongoing_projects | sort: 'start' | reverse %}
    <ol class="home-project-list">
      {% for g in ongoing_sorted %}
      <li><span class="project-index">0{{ forloop.index }}</span><div><h3 lang="ko">{{ g.title }}</h3><p><span>{{ g.agency }}</span>{% if g.ministry %}, <span>{{ g.ministry }}</span>{% endif %} · {{ g.start }} – {{ g.end }}</p></div></li>
      {% endfor %}
    </ol>
  </section>

  <section class="home-section people-story" aria-labelledby="people-heading">
    <div class="section-heading"><div><p class="section-label">05 / {{ home.people.eyebrow }}</p><h2 id="people-heading" lang="ko">{{ home.people.title | newline_to_br }}</h2><p lang="ko">{{ home.people.description }}</p></div><a class="text-link" href="{{ '/join/' | relative_url }}">{{ home.join.primary_label }} <span aria-hidden="true">↗</span></a></div>
    {% include student-highlights.liquid %}
    {% assign member_count = 0 %}{% for group in site.data.members.groups %}{% assign member_count = member_count | plus: group.members.size %}{% endfor %}
    <div class="people-links"><p class="team-count">{{ member_count }} <span>people. Shared curiosity.</span></p><a class="text-link" href="{{ '/people/' | relative_url }}">Get to know 4ILab <span aria-hidden="true">↗</span></a><a class="text-link" href="{{ '/photos/' | relative_url }}">View photo albums <span aria-hidden="true">↗</span></a></div>
  </section>

  <section class="home-section home-news" aria-labelledby="news-heading"><div><p class="section-label">06 / LATEST UPDATES</p><h2 id="news-heading">What's happening.</h2><a class="text-link" href="{{ '/news/' | relative_url }}">All news <span aria-hidden="true">↗</span></a></div><div class="news-stream">{% assign recent_news = site.news | sort: 'date' | reverse %}{% for item in recent_news limit: 3 %}<article class="news-item"><time datetime="{{ item.date | date_to_xmlschema }}">{{ item.date | date: '%Y.%m.%d' }}</time><div>{% include news-content.liquid item=item %}</div></article>{% endfor %}</div></section>

  <section class="home-join" aria-labelledby="join-heading"><div><p class="section-label">{{ home.join.eyebrow }}</p><h2 id="join-heading" lang="ko">{{ home.join.title }}</h2><p lang="ko">{{ home.join.description }}</p></div><div class="join-actions"><a class="home-button" href="{{ '/join/' | relative_url }}">{{ home.join.primary_label }} <span aria-hidden="true">↗</span></a><a class="text-link" href="mailto:{{ site.data.recruitment.email }}">{{ home.join.secondary_label }} <span aria-hidden="true">→</span></a></div></section>
</div>
