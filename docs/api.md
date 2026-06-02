# REST API

Base URL:

```txt
/api/v1
```

## Auth

```txt
POST /auth/register
POST /auth/login
POST /auth/refresh
POST /auth/logout
POST /auth/logout-all
POST /auth/forgot-password
POST /auth/reset-password
```

## Users

```txt
GET /users/me
PATCH /users/me
GET /users/:id
GET /users/search?q=
```

## Conversations

```txt
POST /conversations
GET /conversations
GET /conversations/:id
PATCH /conversations/:id
DELETE /conversations/:id
```

## Messages

```txt
POST /messages
GET /messages/:conversationId?cursor=&limit=
PATCH /messages/:id
DELETE /messages/:id
POST /messages/:id/read
POST /messages/:id/reactions
```

## Notifications

```txt
GET /notifications
PATCH /notifications/:id/read
```
