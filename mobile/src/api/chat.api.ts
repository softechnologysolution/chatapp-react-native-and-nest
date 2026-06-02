import { apiClient } from './client';

export const chatApi = {
  conversations: () => apiClient('/conversations'),
  messages: (conversationId: string, cursor?: string) => apiClient(`/messages/${conversationId}${cursor ? `?cursor=${cursor}` : ''}`),
  sendMessage: (payload: unknown) => apiClient('/messages', { method: 'POST', body: JSON.stringify(payload) }),
};
