# npm Package: `mihora-mcq`

Official JavaScript client for the MIHORA MCQ API + widget embedder.
Works in Node 18+ and modern browsers. It always calls the **live** API,
so your app gets new MCQs automatically — no package update needed for
data changes.

- **Package:** https://www.npmjs.com/package/mihora-mcq
- **Free key:** sign up at https://study.mihora.tech/api/ and verify
  your email (5,000 requests/day and 50,000 records/day free)

## Install

```bash
npm install mihora-mcq
```

## Usage

```js
import { createClient, embedWidget } from 'mihora-mcq';

const api = createClient('YOUR_API_KEY');

const health   = await api.health();                    // no key needed server-side
const catalog  = await api.catalog();                   // all subjects + per-term counts
const subjects = await api.subjects();                  // all 435 subjects
const subject  = await api.subject('CS201');            // one subject
const page     = await api.mcqs('CS201', { term: 'midterm', page: 1, perPage: 50 });
const quiz     = await api.quiz('CS201', { term: 'midterm', count: 10 }); // default count 28
const mixed    = await api.mixedQuiz({ term: 'midterm', count: 10 });    // all subjects, default 10
const hits     = await api.search('pointer', 'CS201');  // subject is required
const usage    = await api.usage();                     // requests + records used today

console.log(quiz.mcqs, quiz.attribution);
```

## Embed the widget from JS

```js
import { embedWidget } from 'mihora-mcq';

// All-subjects mode by default (students pick any of the 435 subjects):
embedWidget({
  apiKey: 'YOUR_API_KEY',
  term: 'midterm',   // or 'finalterm'
  count: 10,
  // subject: 'CS201',                       // optional: start on one subject
  // target: document.getElementById('quiz'), // optional mount point
});
```

The widget includes the "Powered by MIHORA · Made in collaboration with
MIHORA" credit automatically. See [docs/WIDGET.md](WIDGET.md) and the full
endpoint reference in [docs/API.md](API.md).

## Limits

Free tier: 5,000 requests/day and 50,000 records/day per API key.
Visible "Powered by MIHORA" attribution linking to
https://study.mihora.tech is required; no bulk
downloading/redistributing the full bank, no reselling raw data.
