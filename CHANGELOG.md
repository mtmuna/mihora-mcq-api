# Changelog

All notable changes to the MIHORA MCQ API, widget and npm client.
Data updates (new MCQs/subjects) flow automatically from the live
study.mihora.tech pool and are not listed here.

## 2026-12-17 — self-serve API key signup

- Signup form on https://study.mihora.tech/api/ — verify your email with
  a code, set a password, free key issued (500/day, one per email,
  shown once with copy button),
  with abuse protection.

## 2026-12-17 — v1 launch

- **API live** at https://mihora-mcq-api.hr-5aa.workers.dev
  - `GET /v1/health`, `/v1/subjects`, `/v1/subjects/{code}`,
    `/v1/subjects/{code}/mcqs` (paginated, max 100/page),
    `/v1/subjects/{code}/quiz` (random, max 50),
    `/v1/search`, `/v1/usage`
  - 269,224 MCQs, 435 subjects, midterm + finalterm
  - Free tier: 500 requests/day per API key, `x-ratelimit-*` headers
  - Attribution block in every response; live data pool with ~5-minute
    edge cache (`dataSource`, `cacheTtlSeconds: 300`)
- **Widget live** at `/widget.js` — one script tag, interactive quiz,
  built-in "Powered by MIHORA · Made in collaboration with MIHORA" credit
- **Docs page live** at https://study.mihora.tech/api/
- **npm package** `mihora-mcq@1.0.0` published
  (https://www.npmjs.com/package/mihora-mcq)
- **This repository** opened with README, examples, full docs
  (`docs/API.md`, `docs/WIDGET.md`, `docs/BADGE.md`, `docs/NPM.md`),
  MIT license and contributing guide
