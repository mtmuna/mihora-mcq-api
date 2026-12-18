# Errors
All errors are JSON: `{ "error": "...", "attribution": {...} }`.
| Status | Meaning | Fix |
|---|---|---|
| 400 | Missing/invalid params (e.g. search without `q` or `subject` — both are required; invalid `term`; `count` outside 1-50; `per_page` outside its range) | Add/fix the required params |
| 401 | No key, invalid or revoked key | Send `x-api-key`; get key: https://study.mihora.tech/api/ |
| 404 | Subject/route not found | Check code at /v1/subjects or /v1/catalog |
| 429 | Daily limit reached (5,000 requests/day or 50,000 records/day) | Wait for UTC day reset; check /v1/usage |
Rate headers: `x-ratelimit-limit`, `x-ratelimit-remaining` (authenticated responses).
