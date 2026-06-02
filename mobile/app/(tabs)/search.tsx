import { Text, TextInput } from 'react-native';
import { Screen } from '../../src/components/Screen';

export default function SearchScreen() {
  return (
    <Screen>
      <Text className="mb-5 text-3xl font-bold text-ink">Search</Text>
      <TextInput className="rounded-2xl border border-gray-200 px-4 py-3" placeholder="Search people, chats or messages" />
    </Screen>
  );
}
