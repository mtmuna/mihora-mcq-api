# CDN / no-install usage
Widget (recommended, always latest):
```html
<script src="https://mihora-mcq-api.hr-5aa.workers.dev/widget.js" data-api-key="YOUR_API_KEY" data-subject="CS201" data-term="midterm" data-count="10"></script>
```
npm client via CDN (ESM):
```html
<script type="module">
import { createClient } from 'https://cdn.jsdelivr.net/npm/mihora-mcq@1/+esm';
const api = createClient({ apiKey: 'YOUR_API_KEY' });
console.log(await api.quiz('CS201', { count: 10 }));
</script>
```
Pin a version in production (e.g. mihora-mcq@1.0.1). Verify the CDN import after each release.
