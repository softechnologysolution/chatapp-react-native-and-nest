export type ID = string;

export type ApiResponse<T> = {
  data: T;
  message?: string;
};

export type ConversationType = 'direct' | 'group' | 'channel';
export type MessageType = 'text' | 'image' | 'video' | 'audio' | 'voice' | 'file' | 'gif' | 'location' | 'contact' | 'poll' | 'system';
