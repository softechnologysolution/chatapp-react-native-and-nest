# Security Architecture

## Authentication

- Argon2 password hashing.
- Short-lived JWT access tokens.
- Long-lived refresh tokens with rotation.
- Refresh tokens are stored hashed in `user_sessions`.
- Device tracking via `user_devices`.

## API hardening

- Helmet security headers.
- Global validation pipe with whitelist and transform.
- Rate limiting with Nest throttler and Redis-ready design.
- Drizzle parameterized queries reduce SQL injection risk.
- File validation checks size and MIME metadata before upload workflows.

## Production checklist

- Use strong secrets from a secrets manager.
- Enforce HTTPS only.
- Enable request logging and audit trails.
- Add CSP rules for web clients.
- Configure Firebase service account securely.
- Add malware scanning for uploaded attachments.
- Add admin moderation tools for reports and abuse.
