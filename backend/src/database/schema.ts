import {
  boolean,
  date,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';

export const accountStatusEnum = pgEnum('account_status', ['active', 'suspended', 'deleted']);
export const conversationTypeEnum = pgEnum('conversation_type', ['direct', 'group', 'channel']);
export const conversationRoleEnum = pgEnum('conversation_role', ['owner', 'admin', 'moderator', 'member']);
export const messageTypeEnum = pgEnum('message_type', [
  'text',
  'image',
  'video',
  'audio',
  'voice',
  'file',
  'gif',
  'location',
  'contact',
  'poll',
  'system',
]);
export const requestStatusEnum = pgEnum('request_status', ['pending', 'accepted', 'rejected']);
export const notificationTypeEnum = pgEnum('notification_type', [
  'message',
  'mention',
  'reply',
  'reaction',
  'system',
  'contact_request',
]);

export const users = pgTable(
  'users',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    username: varchar('username', { length: 50 }).notNull(),
    email: varchar('email', { length: 255 }).notNull(),
    phone: varchar('phone', { length: 30 }),
    passwordHash: text('password_hash').notNull(),
    firstName: varchar('first_name', { length: 80 }),
    lastName: varchar('last_name', { length: 80 }),
    displayName: varchar('display_name', { length: 120 }),
    bio: text('bio'),
    avatar: text('avatar'),
    coverImage: text('cover_image'),
    gender: varchar('gender', { length: 30 }),
    dateOfBirth: date('date_of_birth'),
    country: varchar('country', { length: 80 }),
    city: varchar('city', { length: 120 }),
    timezone: varchar('timezone', { length: 120 }).default('UTC'),
    language: varchar('language', { length: 10 }).default('en'),
    isVerified: boolean('is_verified').default(false).notNull(),
    isOnline: boolean('is_online').default(false).notNull(),
    lastSeenAt: timestamp('last_seen_at', { withTimezone: true }),
    statusMessage: varchar('status_message', { length: 140 }),
    accountStatus: accountStatusEnum('account_status').default('active').notNull(),
    privacySettings: jsonb('privacy_settings').default({}),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => ({
    usernameIdx: uniqueIndex('users_username_idx').on(table.username),
    emailIdx: uniqueIndex('users_email_idx').on(table.email),
    phoneIdx: index('users_phone_idx').on(table.phone),
    searchIdx: index('users_search_idx').on(table.displayName, table.username),
  }),
);

export const userDevices = pgTable(
  'user_devices',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
    deviceName: varchar('device_name', { length: 120 }),
    platform: varchar('platform', { length: 50 }).notNull(),
    pushToken: text('push_token'),
    refreshToken: text('refresh_token'),
    lastActiveAt: timestamp('last_active_at', { withTimezone: true }).defaultNow().notNull(),
    ipAddress: varchar('ip_address', { length: 64 }),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    userIdx: index('user_devices_user_idx').on(table.userId),
    pushTokenIdx: index('user_devices_push_token_idx').on(table.pushToken),
  }),
);

export const userSessions = pgTable(
  'user_sessions',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
    refreshToken: text('refresh_token').notNull(),
    expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
    deviceId: uuid('device_id').references(() => userDevices.id, { onDelete: 'set null' }),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    userIdx: index('user_sessions_user_idx').on(table.userId),
    expiresIdx: index('user_sessions_expires_idx').on(table.expiresAt),
  }),
);

export const contacts = pgTable(
  'contacts',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    ownerId: uuid('owner_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
    contactUserId: uuid('contact_user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
    nickname: varchar('nickname', { length: 120 }),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    ownerIdx: index('contacts_owner_idx').on(table.ownerId),
    uniqueContact: uniqueIndex('contacts_owner_contact_unique').on(table.ownerId, table.contactUserId),
  }),
);

export const contactRequests = pgTable(
  'contact_requests',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    senderId: uuid('sender_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
    receiverId: uuid('receiver_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
    status: requestStatusEnum('status').default('pending').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    respondedAt: timestamp('responded_at', { withTimezone: true }),
  },
  (table) => ({
    receiverIdx: index('contact_requests_receiver_idx').on(table.receiverId),
    uniquePending: uniqueIndex('contact_requests_unique').on(table.senderId, table.receiverId),
  }),
);

export const conversations = pgTable(
  'conversations',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    type: conversationTypeEnum('type').notNull(),
    title: varchar('title', { length: 160 }),
    description: text('description'),
    avatar: text('avatar'),
    ownerId: uuid('owner_id').references(() => users.id, { onDelete: 'set null' }),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => ({
    typeIdx: index('conversations_type_idx').on(table.type),
    ownerIdx: index('conversations_owner_idx').on(table.ownerId),
  }),
);

export const conversationMembers = pgTable(
  'conversation_members',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    conversationId: uuid('conversation_id').references(() => conversations.id, { onDelete: 'cascade' }).notNull(),
    userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
    role: conversationRoleEnum('role').default('member').notNull(),
    mutedUntil: timestamp('muted_until', { withTimezone: true }),
    joinedAt: timestamp('joined_at', { withTimezone: true }).defaultNow().notNull(),
    leftAt: timestamp('left_at', { withTimezone: true }),
  },
  (table) => ({
    conversationIdx: index('conversation_members_conversation_idx').on(table.conversationId),
    userIdx: index('conversation_members_user_idx').on(table.userId),
    uniqueMember: uniqueIndex('conversation_members_unique').on(table.conversationId, table.userId),
  }),
);

export const messages = pgTable(
  'messages',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    conversationId: uuid('conversation_id').references(() => conversations.id, { onDelete: 'cascade' }).notNull(),
    senderId: uuid('sender_id').references(() => users.id, { onDelete: 'set null' }),
    type: messageTypeEnum('type').default('text').notNull(),
    content: text('content'),
    metadata: jsonb('metadata').default({}),
    replyToMessageId: uuid('reply_to_message_id'),
    forwardedFromMessageId: uuid('forwarded_from_message_id'),
    editedAt: timestamp('edited_at', { withTimezone: true }),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    conversationCreatedIdx: index('messages_conversation_created_idx').on(table.conversationId, table.createdAt),
    senderIdx: index('messages_sender_idx').on(table.senderId),
    typeIdx: index('messages_type_idx').on(table.type),
  }),
);

export const messageAttachments = pgTable(
  'message_attachments',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    messageId: uuid('message_id').references(() => messages.id, { onDelete: 'cascade' }).notNull(),
    fileName: varchar('file_name', { length: 255 }).notNull(),
    fileSize: integer('file_size').notNull(),
    mimeType: varchar('mime_type', { length: 120 }).notNull(),
    storageKey: text('storage_key').notNull(),
    thumbnail: text('thumbnail'),
    width: integer('width'),
    height: integer('height'),
    duration: integer('duration'),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    messageIdx: index('message_attachments_message_idx').on(table.messageId),
  }),
);

export const messageReactions = pgTable(
  'message_reactions',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    messageId: uuid('message_id').references(() => messages.id, { onDelete: 'cascade' }).notNull(),
    userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
    emoji: varchar('emoji', { length: 24 }).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    messageIdx: index('message_reactions_message_idx').on(table.messageId),
    uniqueReaction: uniqueIndex('message_reactions_unique').on(table.messageId, table.userId, table.emoji),
  }),
);

export const messageReads = pgTable(
  'message_reads',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    messageId: uuid('message_id').references(() => messages.id, { onDelete: 'cascade' }).notNull(),
    userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
    readAt: timestamp('read_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    messageIdx: index('message_reads_message_idx').on(table.messageId),
    uniqueRead: uniqueIndex('message_reads_unique').on(table.messageId, table.userId),
  }),
);

export const notifications = pgTable(
  'notifications',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
    type: notificationTypeEnum('type').notNull(),
    title: varchar('title', { length: 160 }).notNull(),
    body: text('body').notNull(),
    data: jsonb('data').default({}),
    isRead: boolean('is_read').default(false).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    userReadIdx: index('notifications_user_read_idx').on(table.userId, table.isRead),
  }),
);

export const blockedUsers = pgTable(
  'blocked_users',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    blockerId: uuid('blocker_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
    blockedUserId: uuid('blocked_user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    uniqueBlock: uniqueIndex('blocked_users_unique').on(table.blockerId, table.blockedUserId),
  }),
);

export const reportedUsers = pgTable(
  'reported_users',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    reporterId: uuid('reporter_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
    reportedUserId: uuid('reported_user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
    reason: varchar('reason', { length: 160 }).notNull(),
    details: text('details'),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => ({
    reporterIdx: index('reported_users_reporter_idx').on(table.reporterId),
  }),
);

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type Conversation = typeof conversations.$inferSelect;
export type Message = typeof messages.$inferSelect;
export type Notification = typeof notifications.$inferSelect;
