import { create } from 'zustand';

export type Message = {
  id: string;
  conversationId: string;
  senderId: string;
  type: string;
  content?: string;
  createdAt: string;
};

type MessageState = {
  byConversation: Record<string, Message[]>;
  setMessages: (conversationId: string, messages: Message[]) => void;
  addMessage: (message: Message) => void;
};

export const useMessageStore = create<MessageState>((set) => ({
  byConversation: {},
  setMessages: (conversationId, messages) =>
    set((state) => ({ byConversation: { ...state.byConversation, [conversationId]: messages } })),
  addMessage: (message) =>
    set((state) => ({
      byConversation: {
        ...state.byConversation,
        [message.conversationId]: [message, ...(state.byConversation[message.conversationId] ?? [])],
      },
    })),
}));
