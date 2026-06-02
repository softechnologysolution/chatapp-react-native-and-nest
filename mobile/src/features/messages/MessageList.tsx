import { Text, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useMessageStore } from '../../../src/store/message.store';

export function MessageList({ conversationId }: { conversationId: string }) {
  const messages = useMessageStore((state) => state.byConversation[conversationId] ?? []);

  return (
    <FlashList
      className="flex-1 px-5"
      data={messages}
      inverted
      estimatedItemSize={64}
      ListEmptyComponent={<Text className="mt-10 text-center text-muted">Start the conversation.</Text>}
      renderItem={({ item }) => (
        <View className="mb-2 max-w-[80%] rounded-2xl bg-gray-100 px-4 py-3">
          <Text className="text-ink">{item.content}</Text>
        </View>
      )}
    />
  );
}
