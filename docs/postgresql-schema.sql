CREATE TYPE account_status AS ENUM ('active', 'suspended', 'deleted');
CREATE TYPE conversation_type AS ENUM ('direct', 'group', 'channel');
CREATE TYPE conversation_role AS ENUM ('owner', 'admin', 'moderator', 'member');
CREATE TYPE message_type AS ENUM ('text', 'image', 'video', 'audio', 'voice', 'file', 'gif', 'location', 'contact', 'poll', 'system');
CREATE TYPE request_status AS ENUM ('pending', 'accepted', 'rejected');
CREATE TYPE notification_type AS ENUM ('message', 'mention', 'reply', 'reaction', 'system', 'contact_request');

CREATE TABLE users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  username varchar(50) NOT NULL UNIQUE,
  email varchar(255) NOT NULL UNIQUE,
  phone varchar(30),
  password_hash text NOT NULL,
  first_name varchar(80),
  last_name varchar(80),
  display_name varchar(120),
  bio text,
  avatar text,
  cover_image text,
  gender varchar(30),
  date_of_birth date,
  country varchar(80),
  city varchar(120),
  timezone varchar(120) DEFAULT 'UTC',
  language varchar(10) DEFAULT 'en',
  is_verified boolean NOT NULL DEFAULT false,
  is_online boolean NOT NULL DEFAULT false,
  last_seen_at timestamptz,
  status_message varchar(140),
  account_status account_status NOT NULL DEFAULT 'active',
  privacy_settings jsonb DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  deleted_at timestamptz
);

CREATE INDEX users_phone_idx ON users(phone);
CREATE INDEX users_search_idx ON users(display_name, username);

CREATE TABLE user_devices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  device_name varchar(120),
  platform varchar(50) NOT NULL,
  push_token text,
  refresh_token text,
  last_active_at timestamptz NOT NULL DEFAULT now(),
  ip_address varchar(64),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE user_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  refresh_token text NOT NULL,
  expires_at timestamptz NOT NULL,
  device_id uuid REFERENCES user_devices(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type conversation_type NOT NULL,
  title varchar(160),
  description text,
  avatar text,
  owner_id uuid REFERENCES users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  deleted_at timestamptz
);

CREATE TABLE conversation_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id uuid NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role conversation_role NOT NULL DEFAULT 'member',
  muted_until timestamptz,
  joined_at timestamptz NOT NULL DEFAULT now(),
  left_at timestamptz,
  UNIQUE(conversation_id, user_id)
);

CREATE TABLE messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id uuid NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  sender_id uuid REFERENCES users(id) ON DELETE SET NULL,
  type message_type NOT NULL DEFAULT 'text',
  content text,
  metadata jsonb DEFAULT '{}',
  reply_to_message_id uuid,
  forwarded_from_message_id uuid,
  edited_at timestamptz,
  deleted_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX messages_conversation_created_idx ON messages(conversation_id, created_at DESC);
CREATE INDEX messages_sender_idx ON messages(sender_id);
