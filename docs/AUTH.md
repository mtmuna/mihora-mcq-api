# Accounts: sign up, sign in, manage your key

Dashboard: https://study.mihora.tech/api/dashboard/
(sign up at https://study.mihora.tech/api/)

## Get a free key

1. Sign up at https://study.mihora.tech/api/ with your name, email,
   website/app and use case, and set a password.
2. We email you a 6-digit verification code. Enter it to verify your email.
3. Your free API key (5,000 requests/day and 50,000 records/day) is shown
   once — copy and save it. Manage, regenerate or revoke it anytime in
   the dashboard.

One key per email. Never share your key publicly; if it leaks, regenerate
it in the dashboard.

## Sign in

Two ways, same account and key:

- **Email + password** — the password you set at signup (the form has a
  strength meter and a "Generate strong password" button; save it in your
  password manager).
- **Email code** — request a 6-digit code by email, no password needed.
  Codes expire shortly after they are sent; if yours expires, request a
  new one. Never share a code with anyone — MIHORA will never ask for it.

Forgot your password? Use "Forgot password?" in the dashboard and follow
the emailed instructions. You can change your password and sign out other
sessions in the dashboard.

For your security, sign-in may be temporarily paused after repeated
incorrect attempts. Wait a while and try again, or use an email code.

## Account endpoints (for dashboard integrations)

| Endpoint | Auth | Purpose |
|---|---|---|
| `POST /v1/auth/request-otp` | — | Email a verification/sign-in code |
| `POST /v1/auth/verify-otp` | — | Verify the code; issues your key on first signup |
| `POST /v1/auth/login` | — | Sign in with email + password |
| `GET /v1/account` | Bearer | Your account, masked key and today's usage |
| `POST /v1/account/regenerate` | Bearer | Replace your key with a new one (shown once) |
| `POST /v1/account/revoke` | Bearer | Revoke your current key |
| `POST /v1/auth/logout` | Bearer | Sign out this session |

Account actions are available from the dashboard and the signup page.
Lost access or need a higher limit: hr@mihora.tech.
