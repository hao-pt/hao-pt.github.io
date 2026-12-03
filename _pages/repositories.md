---
layout: page
permalink: /repositories/
title: repositories
description: My research projects are open-sourced at GitHub.
nav: false
nav_order: 4
---

{% if site.data.repositories.github_users %}

## GitHub users

<ul>
{% for user in site.data.repositories.github_users %}
  <li><a href="https://github.com/{{ user }}">{{ user }}</a></li>
{% endfor %}
</ul>

{% endif %}

{% if site.data.repositories.github_repos %}

## GitHub repositories

<ul>
{% for repo in site.data.repositories.github_repos %}
  <li><a href="https://github.com/{{ repo }}">{{ repo }}</a></li>
{% endfor %}
</ul>

{% endif %}
