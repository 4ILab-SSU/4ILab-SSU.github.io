---
layout: page
title: lab life
permalink: /lab-life/
nav: true
nav_order: 6
dropdown: true
children:
  - title: news
    permalink: /news/
  - title: photos
    permalink: /photos/
  - title: calendar
    permalink: /calendar/
---

{% assign recent_news = site.news | sort: 'date' | reverse %}
{% assign albums = site.data.photos | where_exp: 'album', 'album.images.size > 0' | sort: 'date' | reverse %}
<div class="lab-life-grid">
  <section class="lab-life-card lab-life-news" aria-labelledby="lab-life-news">
    <div class="lab-life-heading"><h2 id="lab-life-news">Lab news</h2><a class="link-pill" href="{{ '/news/' | relative_url }}">All news</a></div>
    {% for item in recent_news limit: 4 %}
    <article class="lab-life-news-item"><time datetime="{{ item.date | date_to_xmlschema }}">{{ item.date | date: '%Y.%m.%d' }}</time><div>{% include news-content.liquid item=item %}</div></article>
    {% endfor %}
  </section>
  <section class="lab-life-card lab-life-photos" aria-labelledby="lab-life-photos">
    <div class="lab-life-heading"><h2 id="lab-life-photos">Photo albums</h2><a class="link-pill" href="{{ '/photos/' | relative_url }}">View photo albums</a></div>
    <div class="lab-life-thumbs">
      {% for album in albums limit: 6 %}
      <a href="{{ '/photos/' | relative_url }}#album-{{ album.date }}"><img src="{{ album.images.first | prepend: '/assets/img/photos/' | relative_url }}" alt="{{ album.title | escape }}" loading="lazy" decoding="async" width="320" height="240"><span><time datetime="{{ album.date }}">{{ album.date }}</time> {{ album.title }}</span></a>
      {% endfor %}
    </div>
  </section>
  <section class="lab-life-card lab-life-calendar" aria-labelledby="lab-life-calendar">
    <div class="lab-life-heading"><h2 id="lab-life-calendar">Conference calendar</h2><a class="link-pill" href="{{ '/calendar/' | relative_url }}">Open the calendar</a></div>
    <p>Submission deadlines and dates for the AI conferences we follow.</p>
    <ul class="lab-life-conferences">{% for conference in site.data.conferences.conferences %}<li>{{ conference.name }}</li>{% endfor %}</ul>
  </section>
</div>
