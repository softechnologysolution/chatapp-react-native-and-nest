import { create } from 'zustand';

export type Conversation = {
  id: string;
  type: 'direct' | 'group' | 'channel';
  title?: string;
  description?: string;
};

type ChatState = {
  conversations: Conversation[];
  setConversations: (conversations: Conversation[]) => void;
  upsertConversation: (conversation: Conversation) => void;
};

export const useChatStore = create<ChatState>((set) => ({
  conversations: [],
  setConversations: (conversations) => set({ conversations }),
  upsertConversation: (conversation) =>
    set((state) => ({
      conversations: [conversation, ...state.conversations.filter((item) => item.id !== conversation.id)],
    })),
}));
