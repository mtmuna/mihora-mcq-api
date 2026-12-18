# MIHORA MCQ API — Full Reference

Free Virtual University (VU) MCQs for your own website, portal or app:
**269,224 MCQs, 435 subjects**, midterm + finalterm.

- **Base URL:** `https://mihora-mcq-api.hr-5aa.workers.dev`
- **Docs page:** https://study.mihora.tech/api/
- **Free tier:** 5,000 requests/day and 50,000 records/day per API key
- **Get a free key:** sign up at https://study.mihora.tech/api/ — set a password, verify your email with the code we send, and your key is shown once on screen (copy and save it). One key per email. Lost key / higher limit: **hr@mihora.tech**

The API always serves the live MIHORA data pool — there is no bundled or
stale copy. New MCQs added on study.mihora.tech appear in the API (and the
widget) automatically within about 5 minutes (edge cache). Responses carry
`dataSource`, `cacheTtlSeconds: 300` and an `attribution` block.

## Authentication

Send your key in the `x-api-key` header on every `/v1/*` request except
`/v1/health`:

```bash
curl -H "x-api-key: YOUR_API_KEY" \
  "https://mihora-mcq-api.hr-5aa.workers.dev/v1/subjects/CS201/quiz?term=midterm&count=10"
```

No key or an invalid key returns `401`. CORS is open, so browser calls work.

## Rate limits

- 5,000 requests/day per API key (free tier)
- 50,000 records/day per API key (free tier) — MCQs returned to your key
- Rate headers on responses: `x-ratelimit-limit`, `x-ratelimit-remaining`
- Check your own usage any time with `GET /v1/usage`

## Endpoints

### Accounts

Sign up and manage your key at https://study.mihora.tech/api/ or the
dashboard at https://study.mihora.tech/api/dashboard/ — see [AUTH.md](AUTH.md).

### `GET /v1/health` (no key needed)

Service status.

```json
{ "ok": true, "api": "MIHORA MCQ API", "version": "v1", "freeDailyLimit": 5000 }
```

### `GET /v1/catalog`

Discovery catalog: every subject with midterm/finalterm counts, totals,
per-subject links and extraction examples (all-subjects quiz, subject
MCQs, search, one-tag widget). Response includes `totalSubjects`,
`totalMcqs`, `totals` (`midterm`/`finalterm`), `subjects[]` (each with
`code`, `title`, `midtermCount`, `finaltermCount`, `total` and `links`)
and `extraction`.

```bash
curl -H "x-api-key: YOUR_API_KEY" \
  "https://mihora-mcq-api.hr-5aa.workers.dev/v1/catalog"
```

### `GET /v1/subjects`

All 435 subjects with code, title and MCQ counts.

```bash
curl -H "x-api-key: YOUR_API_KEY" \
  "https://mihora-mcq-api.hr-5aa.workers.dev/v1/subjects"
```

### `GET /v1/subjects/{code}`

One subject's metadata, e.g. `/v1/subjects/CS201` (codes are case-insensitive).

### `GET /v1/subjects/{code}/mcqs`

Paginated MCQs for a subject.

| Param      | Values                          | Default   |
|------------|---------------------------------|-----------|
| `term`     | `midterm` \| `finalterm`        | `midterm` |
| `page`     | 1, 2, 3, ...                    | `1`       |
| `per_page` | 1-100                           | `50`      |

```bash
curl -H "x-api-key: YOUR_API_KEY" \
  "https://mihora-mcq-api.hr-5aa.workers.dev/v1/subjects/CS201/mcqs?term=midterm&page=1&per_page=50"
```

Response includes `total`, `totalPages`, `page`, `per_page`, `mcqs[]`
(each with `question`, `options[]`, `correctIndex`) and `attribution`.
Note the response field is `per_page` (snake_case), matching the query
parameter.

### `GET /v1/subjects/{code}/quiz`

Random quiz set for a subject — ideal for practice/exam screens.

| Param   | Values                   | Default   |
|---------|--------------------------|-----------|
| `term`  | `midterm` \| `finalterm` | `midterm` |
| `count` | 1-50                     | `28`      |

```bash
curl -H "x-api-key: YOUR_API_KEY" \
  "https://mihora-mcq-api.hr-5aa.workers.dev/v1/subjects/ACC311/quiz?term=finalterm&count=28"
```

### `GET /v1/quiz`

Mixed quiz drawn from **all 435 subjects** — no subject code needed.
Each MCQ in the response also carries its `subject`.

| Param   | Values                   | Default   |
|---------|--------------------------|-----------|
| `term`  | `midterm` \| `finalterm` | `midterm` |
| `count` | 1-50                     | `10`      |

```bash
curl -H "x-api-key: YOUR_API_KEY" \
  "https://mihora-mcq-api.hr-5aa.workers.dev/v1/quiz?term=midterm&count=10"
```

Response includes `code: "ALL"`, `term`, `count`, `subjects`, `mcqs[]`
and `attribution`.

### `GET /v1/search`

Search MCQs within one subject. Both `q` and `subject` are **required**
(there is no global search); omitting either returns `400`.

| Param      | Values                          | Default   |
|------------|---------------------------------|-----------|
| `q`        | search text (required)          | —         |
| `subject`  | subject code, e.g. `CS201` (required) | —   |
| `page`     | 1, 2, 3, ...                    | `1`       |
| `per_page` | 1-50                            | `50`      |

```bash
curl -H "x-api-key: YOUR_API_KEY" \
  "https://mihora-mcq-api.hr-5aa.workers.dev/v1/search?q=pointer&subject=CS201&page=1&per_page=50"
```

Response includes `code`, `q`, `page`, `per_page`, `total`, `totalPages`,
`results[]` and `attribution`.

### `GET /v1/usage`

Your key's usage today: `limit`, `usedToday`, `remaining` for requests,
plus `records: { limit, usedToday, remaining }` for the
50,000 records/day allowance.

### `GET /widget.js` (no key needed to load)

The embeddable quiz widget script. See [docs/WIDGET.md](WIDGET.md).

## JavaScript example

```js
const res = await fetch(
  'https://mihora-mcq-api.hr-5aa.workers.dev/v1/subjects/CS201/mcqs?term=midterm&page=1&per_page=50',
  { headers: { 'x-api-key': 'YOUR_API_KEY' } },
);
const data = await res.json();
console.log(data.total, data.mcqs[0], data.attribution);
```

Or use the npm client — see [docs/NPM.md](NPM.md). Runnable examples live in
[`examples/`](../examples).

## Terms

- Visible **"Powered by MIHORA"** credit linking to
  https://study.mihora.tech is required wherever MCQs are shown. The widget
  includes it automatically and it must not be removed.
- No bulk downloading or redistributing the full MCQ bank.
- No reselling raw data.
- Keys may be revoked for abuse (scraping patterns, quota evasion).
- MCQ wording is served exactly as stored; please report errors to
  hr@mihora.tech instead of editing questions silently.

Made in collaboration with [MIHORA VU Study](https://study.mihora.tech) —
free VU past papers, MCQs and demo exams.
