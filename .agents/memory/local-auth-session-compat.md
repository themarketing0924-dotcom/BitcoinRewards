---
name: Local email/password auth alongside Replit Auth
description: How to add a local email/password login without breaking existing Replit Auth (OIDC) sessions
---

When adding a local email/password signup/login route to an app that already uses Replit Auth (OIDC via Passport), the local login route must call `req.login()` with the same session object shape as the OIDC strategy produces: `{ claims: { sub, email, first_name, last_name, profile_image_url }, access_token, expires_at }`.

**Why:** The `isAuthenticated` middleware and `/api/auth/user` endpoint read `req.user.claims.*` regardless of which login method was used. If the local auth route stores a differently-shaped session object, authenticated requests silently fail (401) even though login succeeded.

**How to apply:** When implementing any additional auth provider (local password, magic link, etc.) in an app using Replit Auth, always construct the session payload to match the existing OIDC claims shape before calling `req.login()`. Passwords should be hashed with bcrypt/bcryptjs and stored in a `password` column separate from OIDC users (nullable, since OIDC users won't have one).
