# MASTER PROMPT — Enterprise Real-Time Chat Application (React Native Expo SDK 55 + NestJS + PostgreSQL + Drizzle ORM + Redis)

Act as a Principal Software Architect, Senior React Native Engineer, Senior NestJS Engineer, Senior PostgreSQL Architect, Redis Architect, and Security Engineer.

Design and generate a complete production-ready real-time chat application similar to WhatsApp, Telegram, Messenger, Slack, and Discord.

---

# Technology Stack

## Mobile Application

* React Native
* Expo SDK 55
* Expo Router
* TypeScript
* NativeWind
* React Query (TanStack Query)
* Zustand
* React Hook Form
* Zod
* Expo Secure Store
* Expo Notifications
* Expo Image
* React Native Reanimated
* FlashList
* React Native Gesture Handler
* React Native Bottom Sheet

---

## Backend

* NestJS (Latest Version)
* TypeScript
* PostgreSQL
* Drizzle ORM
* Redis
* Socket.IO
* JWT Authentication
* Passport
* Class Validator
* Swagger
* Argon2 Password Hashing
* Multer
* Sharp
* Firebase Cloud Messaging

---

# Architecture Requirements

Follow:

* Clean Architecture
* Feature-Based Architecture
* Domain Driven Design (DDD)
* Repository Pattern
* Service Layer Pattern
* Event Driven Architecture
* Scalable Socket Architecture

---

# Core Features

Implement:

### Authentication

* Register
* Login
* Refresh Token
* Logout
* Logout All Devices
* Forgot Password
* Reset Password
* Email Verification
* OTP Verification

### User Management

* User Profiles
* Online Status
* Last Seen
* Privacy Settings
* User Search
* Profile Editing

### Chat System

* One-to-One Chats
* Group Chats
* Channels
* Broadcast Messages

### Messaging

* Text Messages
* Image Messages
* Video Messages
* Audio Messages
* Voice Notes
* File Attachments
* GIF Messages
* Location Messages
* Contact Sharing
* Poll Messages

### Real Time Features

* Socket Connection
* Typing Indicators
* Read Receipts
* Delivered Status
* Online Presence
* Live Reactions
* Message Updates
* Message Deletion

### Notification System

* Push Notifications
* In-App Notifications
* Mention Notifications
* Reply Notifications

---

# Database Design (PostgreSQL + Drizzle ORM)

Generate complete schema using Drizzle ORM.

---

# Users Table

```ts
users
```

Fields:

* id (uuid)
* username
* email
* phone
* passwordHash
* firstName
* lastName
* displayName
* bio
* avatar
* coverImage
* gender
* dateOfBirth
* country
* city
* timezone
* language
* isVerified
* isOnline
* lastSeenAt
* statusMessage
* accountStatus
* createdAt
* updatedAt
* deletedAt

Indexes:

* username
* email
* phone

---

# User Devices

```ts
user_devices
```

Fields:

* id
* userId
* deviceName
* platform
* pushToken
* refreshToken
* lastActiveAt
* ipAddress
* createdAt

---

# User Sessions

```ts
user_sessions
```

Fields:

* id
* userId
* refreshToken
* expiresAt
* deviceId
* createdAt

---

# Contacts

```ts
contacts
contact_requests
```

Features:

* Send Request
* Accept Request
* Reject Request
* Remove Contact

---

# Conversations

```ts
conversations
conversation_members
```

Conversation Types:

* Direct
* Group
* Channel

Fields:

* id
* type
* title
* description
* avatar
* ownerId
* createdAt
* updatedAt

---

# Conversation Members

Fields:

* id
* conversationId
* userId
* role

Roles:

* owner
* admin
* moderator
* member

---

# Messages

```ts
messages
```

Fields:

* id
* conversationId
* senderId
* type
* content
* metadata
* replyToMessageId
* forwardedFromMessageId
* editedAt
* deletedAt
* createdAt

Message Types:

* text
* image
* video
* audio
* voice
* file
* gif
* location
* contact
* poll
* system

---

# Message Attachments

```ts
message_attachments
```

Fields:

* id
* messageId
* fileName
* fileSize
* mimeType
* storageKey
* thumbnail
* width
* height
* duration
* createdAt

---

# Reactions

```ts
message_reactions
```

Fields:

* id
* messageId
* userId
* emoji
* createdAt

---

# Read Receipts

```ts
message_reads
```

Fields:

* id
* messageId
* userId
* readAt

---

# Notifications

```ts
notifications
```

Fields:

* id
* userId
* type
* title
* body
* data
* isRead
* createdAt

---

# User Blocking

```ts
blocked_users
reported_users
```

Features:

* Block User
* Unblock User
* Report User

---

# Redis Requirements

Use Redis for:

### Presence

Store:

```txt
online:user:{userId}
```

### Typing Indicators

Store:

```txt
typing:{conversationId}:{userId}
```

### Active Sockets

Store:

```txt
socket:user:{userId}
```

### User Cache

Store:

```txt
user:{userId}
```

### Conversation Cache

Store:

```txt
conversation:{conversationId}
```

### Rate Limiting

Store:

```txt
rate_limit:{ip}
```

### Socket Scaling

Use:

* Redis Pub/Sub
* Socket.IO Redis Adapter

---

# Socket.IO Architecture

Create namespaces:

```ts
/auth
/chat
/presence
/notification
```

---

# Socket Events

Authentication

```ts
auth:connect
auth:disconnect
```

Messaging

```ts
message:send
message:received
message:update
message:delete
message:read
```

Typing

```ts
typing:start
typing:stop
```

Presence

```ts
presence:update
user:online
user:offline
```

Reactions

```ts
reaction:add
reaction:remove
```

Conversation

```ts
conversation:create
conversation:update
conversation:delete
```

Members

```ts
member:add
member:remove
member:update
```

Notifications

```ts
notification:new
```

---

# NestJS Modules

Create:

```txt
src/
├── common/
├── config/
├── database/
├── redis/
├── auth/
├── users/
├── contacts/
├── conversations/
├── messages/
├── attachments/
├── notifications/
├── presence/
├── sockets/
├── search/
├── admin/
└── shared/
```

Each module must contain:

* controller
* service
* repository
* dto
* entity
* guards
* validators

---

# API Requirements

Generate complete REST APIs.

Authentication

```txt
POST /auth/register
POST /auth/login
POST /auth/refresh
POST /auth/logout
POST /auth/logout-all
POST /auth/forgot-password
POST /auth/reset-password
```

Users

```txt
GET /users/me
PATCH /users/me

GET /users/:id
GET /users/search
```

Conversations

```txt
POST /conversations
GET /conversations
GET /conversations/:id
PATCH /conversations/:id
DELETE /conversations/:id
```

Messages

```txt
POST /messages
GET /messages/:conversationId
PATCH /messages/:id
DELETE /messages/:id
```

Notifications

```txt
GET /notifications
PATCH /notifications/:id/read
```

---

# React Native Folder Structure

```txt
src/
├── app/
├── components/
├── features/
│   ├── auth/
│   ├── chats/
│   ├── messages/
│   ├── contacts/
│   ├── notifications/
│   └── profile/
├── api/
├── sockets/
├── hooks/
├── store/
├── theme/
├── lib/
├── constants/
├── utils/
└── types/
```

---

# Screens

Authentication

* Splash
* Onboarding
* Login
* Register
* OTP Verification
* Forgot Password

Main

* Home
* Chats
* Contacts
* Search
* Notifications
* Profile

Chat

* Chat List
* Direct Chat
* Group Chat
* Channel Chat
* Media Viewer
* User Profile

Settings

* Account
* Security
* Privacy
* Notifications
* Storage

---

# Zustand Stores

Create:

```txt
auth.store.ts
chat.store.ts
message.store.ts
socket.store.ts
notification.store.ts
user.store.ts
```

---

# Security Requirements

Implement:

* Argon2 Password Hashing
* Refresh Token Rotation
* JWT Access Tokens
* Device Tracking
* Rate Limiting
* Input Validation
* File Validation
* SQL Injection Protection
* XSS Protection
* Session Management

---

# Performance Requirements

Support:

* 100,000+ concurrent users
* Millions of messages
* Cursor Pagination
* Infinite Scroll
* Redis Caching
* Message Batching
* Optimized Queries
* Database Indexing

---

# Deliverables

Generate:

1. Complete System Architecture
2. Drizzle ORM Schema
3. PostgreSQL Schema
4. NestJS Module Structure
5. Repository Layer
6. Services Layer
7. REST APIs
8. Socket.IO Gateways
9. Redis Architecture
10. Authentication Flow
11. React Native Architecture
12. UI/UX Flow
13. State Management
14. Push Notification Flow
15. Security Architecture
16. Testing Strategy
17. Production Deployment Guide
18. Scalability Strategy

Build the application as an enterprise-grade messaging platform capable of scaling similarly to WhatsApp, Telegram, Discord, and Slack.
