# Errors
All errors are JSON: `{ "error": "...", "attribution": {...} }`.
| Status | Meaning | Fix |
|---|---|---|
| 400 | Missing/invalid params (e.g. search without q/subject) | Add required params |
| 401 | No key, invalid or revoked key | Send `x-api-key`; get key: https://study.mihora.tech/api/ |
| 404 | Subject/route not found | Check code at /v1/subjects |
| 429 | 5,000/day limit reached | Wait for UTC day reset; check /v1/usage |
Rate headers: `x-ratelimit-limit`, `x-ratelimit-remaining` (authenticated responses).
