# npm Package: `mihora-mcq`

Official JavaScript client for the MIHORA MCQ API + widget embedder.
Works in Node 18+ and modern browsers. It always calls the **live** API,
so your app gets new MCQs automatically — no package update needed for
data changes.

- **Package:** https://www.npmjs.com/package/mihora-mcq
- **Free key:** email hr@mihora.tech with your name + site link

## Install

```bash
npm install mihora-mcq
```

## Usage

```js
import { createClient, embedWidget } from 'mihora-mcq';

const api = createClient('YOUR_API_KEY');

const health   = await api.health();                    // no key needed server-side
const subjects = await api.subjects();                  // all 435 subjects
const subject  = await api.subject('CS201');            // one subject
const page     = await api.mcqs('CS201', { term: 'midterm', page: 1, perPage: 50 });
const quiz     = await api.quiz('CS201', { term: 'midterm', count: 10 });
const hits     = await api.search('pointer', 'CS201');
const usage    = await api.usage();                     // limit / usedToday / remaining

console.log(quiz.mcqs, quiz.attribution);
```

## Embed the widget from JS

```js
import { embedWidget } from 'mihora-mcq';

embedWidget({
  apiKey: 'YOUR_API_KEY',
  subject: 'CS201',
  term: 'midterm',   // or 'finalterm'
  count: 10,
  // target: document.getElementById('quiz'),  // optional mount point
});
```

The widget includes the "Powered by MIHORA · Made in collaboration with
MIHORA" credit automatically. See [docs/WIDGET.md](WIDGET.md) and the full
endpoint reference in [docs/API.md](API.md).

## Limits

Free tier: 5,000 requests/day per API key. Visible "Powered by MIHORA"
attribution linking to https://study.mihora.tech is required; no bulk
downloading/redistributing the full bank, no reselling raw data.
