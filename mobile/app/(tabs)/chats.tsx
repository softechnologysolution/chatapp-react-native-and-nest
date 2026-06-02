import { router } from 'expo-router';
import { Text, View, Pressable } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { Screen } from '../../src/components/Screen';
import { useChatStore } from '../../src/store/chat.store';

export default function ChatsScreen() {
  const conversations = useChatStore((state) => state.conversations);

  return (
    <Screen>
      <Text className="mb-5 text-3xl font-bold text-ink">Chats</Text>
      <FlashList
        data={conversations}
        estimatedItemSize={72}
        ListEmptyComponent={<Text className="text-muted">No conversations yet.</Text>}
        renderItem={({ item }) => (
          <Pressable className="mb-3 rounded-2xl bg-gray-100 p-4" onPress={() => router.push(`/chat/${item.id}`)}>
            <View className="flex-row justify-between">
              <Text className="font-semibold text-ink">{item.title || 'Direct Chat'}</Text>
              <Text className="text-xs text-muted">{item.type}</Text>
            </View>
            <Text className="mt-1 text-muted" numberOfLines={1}>{item.description || 'Tap to open conversation'}</Text>
          </Pressable>
        )}
      />
    </Screen>
  );
}
