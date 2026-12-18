# MIHORA Quiz Widget Guide

Add a ready-made interactive VU MCQ quiz to any web page with **one script
tag**. No build step, no framework needed.

## Quick embed

```html
<script src="https://mihora-mcq-api.hr-5aa.workers.dev/widget.js"
  data-api-key="YOUR_API_KEY"
  data-term="midterm"
  data-count="10"></script>
```

One tag gives access to **all 435 subjects** — students choose any subject (or mixed All Subjects) inside the widget. Optional `data-subject="CS201"` starts on a single subject.

Get a free API key: sign up at https://study.mihora.tech/api/ and verify
your email (5,000 requests/day and 50,000 records/day free).

## Options

| Attribute       | Values                   | Default   |
|-----------------|--------------------------|-----------|
| `data-api-key`  | your free API key        | required  |
| `data-subject` | Optional starting subject code; omit for all-subjects mode | *(all subjects)* |
| `data-term`     | `midterm` \| `finalterm` | `midterm` |
| `data-count`    | 1-50 questions           | `10`      |

The quiz renders where the script tag sits: one question at a time, instant
right/wrong feedback, final score, and a "Try again" button.

## Attribution (built in)

Every widget shows:

> Powered by **MIHORA** · Made in collaboration with MIHORA · Practice more MCQs

This credit is baked into `widget.js`, links to
https://study.mihora.tech, and **cannot be removed via configuration** —
keeping it visible is a condition of free use.

## Always up to date

The widget calls the live MIHORA API, which serves the live data pool.
New MCQs added on study.mihora.tech appear in your widget automatically
within about 5 minutes. Nothing to reinstall or update on your side.

## Multiple widgets / dynamic loading

Use the npm package's `embedWidget()` helper — see [docs/NPM.md](NPM.md).
A static example page is in [`examples/widget.html`](../examples/widget.html).

## Troubleshooting

- **"Could not load MCQs. Check API key."** — the `data-api-key` is missing,
  wrong, or the daily quota (5,000 requests/day or 50,000 records/day) is
  used up. Check `GET /v1/usage`.
- **Wrong subject** — use the exact VU code, e.g. `CS201`, `MTH101`, `ENG101`.
  Browse all 435 codes via `GET /v1/subjects` or `GET /v1/catalog`
  (see [docs/API.md](API.md)).
