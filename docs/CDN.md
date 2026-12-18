# CDN / no-install usage

Get a free API key first: sign up at https://study.mihora.tech/api/
(5,000 requests/day and 50,000 records/day free).

Widget (recommended, always latest, all-subjects mode by default):
```html
<script src="https://mihora-mcq-api.hr-5aa.workers.dev/widget.js" data-api-key="YOUR_API_KEY" data-term="midterm" data-count="10"></script>
```

npm client via CDN (ESM). `createClient` takes your API key string:
```html
<script type="module">
import { createClient } from 'https://cdn.jsdelivr.net/npm/mihora-mcq@1.2.0/+esm';
const api = createClient('YOUR_API_KEY');
console.log(await api.catalog());
console.log(await api.mixedQuiz({ count: 10 }));
console.log(await api.quiz('CS201', { count: 10 }));
</script>
```

Pin a version in production (current: `mihora-mcq@1.2.0`, as above).
Verify the CDN import after each release.
