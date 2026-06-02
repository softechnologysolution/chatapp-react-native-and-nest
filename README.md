# Enterprise Real-Time Chat Application

A production-oriented monorepo scaffold for an enterprise messaging platform using:

- React Native + Expo SDK 55 + Expo Router
- NestJS + TypeScript
- PostgreSQL + Drizzle ORM
- Redis + Socket.IO Redis Adapter
- JWT authentication, refresh-token rotation, device sessions
- Push notification architecture
- Clean Architecture + feature-based modules

## Monorepo structure

```txt
enterprise-realtime-chat-app/
├── backend/
├── mobile/
├── docs/
├── docker-compose.yml
├── .env.example
└── README.md
```

## Start locally

```bash
cp .env.example .env
docker compose up -d postgres redis
cd backend
cp .env.example .env
npm install
npm run db:generate
npm run db:migrate
npm run start:dev
```

In a new terminal:

```bash
cd mobile
cp .env.example .env
npm install
npm run start
```

## Included

- Drizzle ORM schema for users, devices, sessions, contacts, conversations, members, messages, attachments, reactions, reads, notifications, blocking and reporting.
- REST APIs for auth, users, conversations, messages and notifications.
- Socket.IO gateways for chat, presence and notifications.
- Redis keys for presence, typing, active sockets, cache and rate limiting.
- Expo Router mobile app with auth, tabs, chat screen, Zustand stores, API client and socket client.
- Deployment, security, testing and scalability docs.

## Notes

This is a strong enterprise starter codebase. Before live production launch, connect real email/SMS providers, upload storage, Firebase credentials, load testing, observability, CI/CD secrets and app-store signing.
