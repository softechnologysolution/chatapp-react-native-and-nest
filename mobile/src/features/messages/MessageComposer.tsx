import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { chatApi } from "../../../src/api/chat.api";
import { useAuthStore } from "../../../src/store/auth.store";
import { useMessageStore } from "../../../src/store/message.store";

export function MessageComposer({
  conversationId,
}: {
  conversationId: string;
}) {
  const [content, setContent] = useState("");
  const user = useAuthStore((state) => state.user);
  const addMessage = useMessageStore((state) => state.addMessage);

  const send = async () => {
    if (!content.trim()) return;
    const message: any = await chatApi.sendMessage({
      conversationId,
      type: "text",
      content: content.trim(),
    });
    addMessage({ ...message, senderId: user?.id });
    setContent("");
  };

  return (
    <View className="flex-row items-center gap-3 border-t border-gray-100 px-4 py-3">
      <TextInput
        className="flex-1 rounded-2xl bg-gray-100 px-4 py-3"
        placeholder="Message"
        value={content}
        onChangeText={setContent}
        multiline
      />
      <Pressable onPress={send} className="rounded-2xl bg-brand px-4 py-3">
        <Text className="font-semibold text-white">Send</Text>
      </Pressable>
    </View>
  );
}
