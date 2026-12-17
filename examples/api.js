// MIHORA MCQ API example — get a free key: hr@mihora.tech
const API = 'https://mihora-mcq-api.hr-5aa.workers.dev';
const res = await fetch(`${API}/v1/subjects/CS201/mcqs?term=midterm&page=1&per_page=50`, {
  headers: { 'x-api-key': 'YOUR_API_KEY' },
});
const data = await res.json();
console.log(data.total, data.mcqs[0], data.attribution);
