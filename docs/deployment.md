# Production Deployment Guide

## Backend

Recommended deployment:

- Docker image per backend release.
- PostgreSQL managed database.
- Redis managed cluster.
- Horizontal backend pods behind a load balancer.
- Socket.IO Redis Adapter enabled.
- Health endpoint: `/api/v1/admin/health`.

## Database

```bash
npm run db:generate
npm run db:migrate
```

## Environment variables

Set these in your deployment platform:

```txt
DATABASE_URL
REDIS_URL
JWT_ACCESS_SECRET
JWT_REFRESH_SECRET
CORS_ORIGIN
FCM_PROJECT_ID
FCM_CLIENT_EMAIL
FCM_PRIVATE_KEY
```

## Mobile

```bash
cd mobile
npm install
npx expo prebuild
eas build --platform android
eas build --platform ios
```

## Observability

- API metrics: latency, error rate, throughput.
- Socket metrics: active sockets, joins, emits, disconnects.
- Redis metrics: memory, connected clients, evictions.
- DB metrics: slow queries, locks, index scans.
