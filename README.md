<p align="center"><img src="assets/logo.svg" alt="MIHORA Tech" width="112"></p>

# MIHORA MCQ API + Widget

Free Virtual University MCQs for your own website, portal or app — **269,224 MCQs, 435 subjects**, midterm + finalterm.

**Live API:** https://mihora-mcq-api.hr-5aa.workers.dev
**Docs:** https://study.mihora.tech/api/
**Free tier:** 5,000 requests/day and 50,000 records/day per API key. Get a key: sign up at https://study.mihora.tech/api/, set a password and verify your email with the code we send (one key per email, shown once — copy and save it). Lost key / higher limit: hr@mihora.tech.

## Embeddable widget (one script tag)

Paste this into any web page and a ready quiz appears, with the
"Powered by MIHORA · Made in collaboration with MIHORA" credit built in:

```html
<script src="https://mihora-mcq-api.hr-5aa.workers.dev/widget.js"
  data-api-key="YOUR_API_KEY"
  data-term="midterm"
  data-count="10"></script>
```

One tag gives access to **all 435 subjects** — students choose any subject (or mixed All Subjects) inside the widget. Optional `data-subject="CS201"` starts on a single subject.

## API quickstart

```bash
curl -H "x-api-key: YOUR_API_KEY" \
  "https://mihora-mcq-api.hr-5aa.workers.dev/v1/subjects/CS201/quiz?term=midterm&count=10"
```

Endpoints: `/v1/health`, `/v1/catalog`, `/v1/subjects`, `/v1/subjects/{code}`,
`/v1/subjects/{code}/mcqs?term=&page=&per_page=` (max 100 per page),
`/v1/subjects/{code}/quiz?term=&count=` (default 28, max 50),
`/v1/quiz?term=&count=` (mixed all-subjects quiz, default 10, max 50),
`/v1/search?q=&subject=&page=&per_page=` (`q` and `subject` both required, max 50 per page),
`/v1/usage`, `/widget.js`.

Every response includes an attribution block. Visible "Powered by MIHORA"
credit linking to https://study.mihora.tech is required. No bulk
downloading/redistributing the full bank, no reselling raw data.

## Attribution badge

```html
<a href="https://study.mihora.tech" target="_blank" rel="noopener"
   style="display:inline-block;padding:6px 12px;border-radius:999px;background:#2563eb;color:#fff;font:600 13px system-ui;text-decoration:none">
  Powered by MIHORA
</a>
```

Made in collaboration with [MIHORA VU Study](https://study.mihora.tech) — free VU past papers, MCQs and demo exams.

## Documentation

- [Full API reference](docs/API.md) — every endpoint, params, limits, terms
- [Widget guide](docs/WIDGET.md) — embed options and troubleshooting
- [Attribution badge](docs/BADGE.md) — copy-paste "Powered by MIHORA" badge
- [npm package](docs/NPM.md) — `npm install mihora-mcq`
- [CDN / no-install usage](docs/CDN.md) — use the client without npm
- [Accounts](docs/AUTH.md) — sign up, sign in, manage your key
- [Errors](docs/ERRORS.md) — status codes and how to fix them
- [Terms](docs/TERMS.md) — free-tier limits and attribution rules
- [OpenAPI spec](openapi.json) · [Postman collection](postman_collection.json)
- [Changelog](CHANGELOG.md) · [Contributing](CONTRIBUTING.md) · [MIT License](LICENSE)

## npm package

```bash
npm install mihora-mcq
```

```js
import { createClient, embedWidget } from 'mihora-mcq';
const api = createClient('YOUR_API_KEY');
const catalog = await api.catalog();
const quiz = await api.quiz('CS201', { term: 'midterm', count: 10 });
const mixed = await api.mixedQuiz({ term: 'midterm', count: 10 });
console.log(quiz.mcqs, quiz.attribution);
// Browser widget (all-subjects mode by default):
embedWidget({ apiKey: 'YOUR_API_KEY', term: 'midterm', count: 10 });
```

Package: https://www.npmjs.com/package/mihora-mcq · Repo: https://github.com/mtmuna/mihora-mcq-api
