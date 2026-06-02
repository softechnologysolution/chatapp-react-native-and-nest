# Scalability Strategy

## 100,000+ concurrent users

- Keep API stateless.
- Store session records in PostgreSQL and transient state in Redis.
- Use Socket.IO Redis Adapter for multi-node event fanout.
- Run separate worker service for notifications, media processing and fanout jobs.
- Partition messages by conversation ID when volume grows.
- Use cursor pagination for messages and conversations.
- Add read replicas for read-heavy queries.
- Add CDN/object storage for media.
- Use queue-based push notifications.

## Data growth

- Messages table should be indexed by `(conversation_id, created_at DESC)`.
- Archive old message attachments.
- Move very large analytics to OLAP storage.
