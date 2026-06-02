# Testing Strategy

## Backend

- Unit tests for services and repositories.
- E2E tests for auth, conversations, messages and notifications.
- Integration tests using test PostgreSQL and Redis containers.
- Socket tests for message send, typing, read receipts and reactions.
- Security tests for invalid JWT, expired sessions and blocked users.

## Mobile

- Component tests for forms and chat components.
- Store tests for Zustand state transitions.
- API client tests for token refresh.
- E2E flows with Detox or Maestro.

## Load testing

- REST: k6 for login, message list and send APIs.
- Socket: artillery for connection, room join and message fanout.
