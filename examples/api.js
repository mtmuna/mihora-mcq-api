// MIHORA MCQ API example — get a free key: sign up at https://study.mihora.tech/api/
// Free tier: 5,000 requests/day and 50,000 records/day per API key.
const API = 'https://mihora-mcq-api.hr-5aa.workers.dev';
const headers = { 'x-api-key': 'YOUR_API_KEY' };

// Catalog: all subjects with per-term counts
const catalog = await (await fetch(`${API}/v1/catalog`, { headers })).json();
console.log(catalog.totalSubjects, catalog.totalMcqs);

// Paginated MCQs for one subject (response field is per_page)
const res = await fetch(`${API}/v1/subjects/CS201/mcqs?term=midterm&page=1&per_page=50`, {
  headers,
});
const data = await res.json();
console.log(data.total, data.per_page, data.mcqs[0], data.attribution);

// Mixed all-subjects quiz (default count 10, max 50)
const mixed = await (await fetch(`${API}/v1/quiz?term=midterm&count=10`, { headers })).json();
console.log(mixed.code, mixed.count, mixed.mcqs.length);

// Search within one subject (q and subject are both required)
const hits = await (await fetch(`${API}/v1/search?q=pointer&subject=CS201&page=1&per_page=50`, { headers })).json();
console.log(hits.total, hits.results.length);
