---
layout: page
permalink: /teaching/
title: teaching
description: Courses taught by Prof. Yoseob Han at Soongsil University.
nav: true
nav_order: 5
---

{% for term in site.data.courses %}
<div class="course-term">
  <h3>{{ term.term }}</h3>
  <table>
    <tbody>
      {% for c in term.courses %}
        <tr>
          <td>{{ c.code }}</td>
          <td>{% if c.url %}<a href="{{ c.url }}">{{ c.title }}</a>{% else %}{{ c.title }}{% endif %}</td>
        </tr>
      {% endfor %}
    </tbody>
  </table>
</div>
{% endfor %}

Video lectures: [YouTube](https://www.youtube.com/@hanyoseob).
