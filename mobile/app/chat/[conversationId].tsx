import { useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { Screen } from '../../src/components/Screen';
import { MessageComposer } from '../../src/features/messages/MessageComposer';
import { MessageList } from '../../src/features/messages/MessageList';

export default function ChatScreen() {
  const { conversationId } = useLocalSearchParams<{ conversationId: string }>();

  return (
    <Screen className="px-0">
      <View className="flex-1">
        <MessageList conversationId={conversationId} />
        <MessageComposer conversationId={conversationId} />
      </View>
    </Screen>
  );
}
