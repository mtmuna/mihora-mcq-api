# Changelog

All notable changes to the MIHORA MCQ API, widget and npm client.
Data updates (new MCQs/subjects) flow automatically from the live
study.mihora.tech pool and are not listed here.

## 2026-12-18 — free tier raised, docs + npm client fixes

- **Free tier raised to 5,000 requests/day and 50,000 records/day per
  API key** (was 500 requests/day at launch). Check both counters any
  time with `GET /v1/usage` (`limit`/`usedToday`/`remaining` for
  requests, `records.limit`/`records.usedToday`/`records.remaining`
  for records).
- Catalog and mixed all-subjects quiz documented as first-class
  endpoints: `GET /v1/catalog` and `GET /v1/quiz?term=&count=`
  (default count 10, max 50). Subject quiz
  `GET /v1/subjects/{code}/quiz` defaults to count 28 (max 50).
- Search documented accurately: `q` **and** `subject` are both
  required, with `page`/`per_page` pagination (default 50, max 50).
- npm `mihora-mcq@1.2.0`: new `catalog()` and `mixedQuiz()` methods,
  `search(q, subject)` now requires the subject (types + runtime
  error), and `embedWidget()` opens in all-subjects mode by default
  (pass `subject` to start on one subject).

## 2026-12-17 — self-serve API key signup

- Signup form on https://study.mihora.tech/api/ — verify your email with
  a code, set a password, free key issued (500/day at the time, one per
  email, shown once with copy button),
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
