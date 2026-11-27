# AI Literacy for Librarians

A beginner manual for librarians running AI literacy sessions and helping patrons with AI tools. Printable patron-handout templates, step-by-step guides, and a static HTML site &mdash; written in plain English, step by step, never condescending.

Published by Asdale Dynamics, LLC. Education only &mdash; not medical advice.

## What is included

- `docs/ai-librarian-manual.md` &mdash; beginner manual: what AI is, tools patrons ask about, how to talk about AI, privacy and safety basics, and step-by-step help for chatbots and image generators.
- `docs/patron-handout-template.md` &mdash; fill-in printable patron handout template plus a completed chatbot-session example.
- `docs/running-ai-literacy-session.md` &mdash; practical guide to planning and leading a 60-minute AI literacy session.
- `site/` &mdash; static HTML site (index.html, manual.html, handout.html, session.html) with working local links.
- `test/validate.js` &mdash; automated offline validation tests (run with `node --test`).

## Usage

Open the static site locally:

```bash
cd /workspace/kilo-lab/ai-for-librarians-guide
python3 -m http.server 8000 --directory site
```

Then open http://localhost:8000 in your browser. The site pages link to one another with relative links, so no build step or internet connection is needed.

Print patron handouts:

```bash
# Open the handout template and print it single-sided, one copy per patron
xdg-open docs/patron-handout-template.md
```

Read the guides offline:

```bash
# Open any guide in your default editor or markdown viewer
xdg-open docs/ai-librarian-manual.md
xdg-open docs/running-ai-literacy-session.md
```

Run the automated validation tests:

```bash
node --test test/validate.js
```

## About Asdale Dynamics, LLC

This project is published by Asdale Dynamics, LLC, an Indiana company formed in October 2026 by Dylan Asdale, a registered nurse turned AI author. Asdale Dynamics, LLC focuses on beginner-friendly AI education, books, guides, and practical tools. Learn more at dylanasdale.github.io and through the book *The Massive AI Manual*.

This project is education only. It is not medical advice, and library staff should never present AI output as professional medical, legal, or financial advice.

Copyright (c) 2026 Asdale Dynamics, LLC
