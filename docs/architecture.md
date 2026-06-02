# System Architecture

## Backend

The backend follows Clean Architecture with feature modules. Each major domain has a controller, service and repository.

```txt
Controller -> Service -> Repository -> Drizzle ORM -> PostgreSQL
Gateway -> Service -> Repository/Redis -> Socket.IO Redis Adapter
```

## Mobile

The mobile app uses Expo Router for routing, Zustand for client state, React Query for server cache, and Socket.IO client for realtime events.

## Realtime flow

1. User authenticates and receives access + refresh tokens.
2. Mobile connects to Socket.IO namespaces using the access token.
3. Client joins `conversation:{conversationId}` rooms.
4. `message:send` persists the message, then broadcasts `message:received`.
5. Presence and typing are stored in Redis with TTLs.
6. Redis Pub/Sub allows multiple backend instances to emit events across nodes.

## Main Redis keys

```txt
online:user:{userId}
typing:{conversationId}:{userId}
socket:user:{userId}
user:{userId}
conversation:{conversationId}
rate_limit:{ip}
```
