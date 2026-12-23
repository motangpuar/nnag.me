---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
short: ""        # name used in the footer
date: {{ .Date }}
weight: 50       # lowest weight leads the homepage
eyebrow: ""      # small label above the headline
summary: ""      # one sentence, shown on the homepage and in lists
cover: ""        # image file in this folder
tags: []
links: []        # - { name: "Source code", url: "https://..." }
draft: true
---
