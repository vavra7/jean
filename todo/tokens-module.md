# Architecture plan: dynamic OAuth token storage

## Problem

The Google refresh token lives in an env var (`GOOGLE_REFRESH_TOKEN`). We want tokens stored dynamically so users can authorize their own accounts at runtime, and so more providers (microsoft) can be added later.

## Decisions

- **New `tokens` module** owns persistence of provider credentials (Mongo collection, one doc per provider: google, microsoft, …). Secrets encrypted at rest. This module is out of scope here — implemented separately; consumers only depend on its interface: existence check, upsert, get secret.
- **SMTP stays in env.** Only OAuth tokens are dynamic.
- **Client never sees the refresh token.** It receives the consent URL, performs authorization, and posts the resulting OAuth **code** to the API. The API exchanges the code and stores the token itself.
- **Access tokens are never stored.** The googleapis client mints short-lived access tokens in-memory from the stored refresh token on every Drive call.

## Target flow

1. Client requests auth → API returns Google consent URL (scope `drive`, offline access, forced consent prompt).
2. User authorizes → Google redirects back with `?code=` → client posts code to API.
3. API exchanges code for tokens → stores encrypted `{ refreshToken }` under provider `google` via tokens module → responds without exposing any token.
4. On upload/Drive requests, API loads the stored refresh token and calls Google; token refresh is handled transparently by the library.

## Consequences for google-drive integration

- `POST /google-drive/refresh-token` changes contract: no-code → `{ authUrl }`; with code → exchange + store, return success flag (no raw token).
- Upload path reads the google token from the tokens module instead of config.
- `GOOGLE_REFRESH_TOKEN` removed from config/env; replaced by an encryption-key env var required by the tokens module.

## Out of scope

- Tokens module implementation, microsoft/smtp implementations, user/auth system (single global credential per provider for now).