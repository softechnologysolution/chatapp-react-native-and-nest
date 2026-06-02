import { Text } from 'react-native';
import { Screen } from '../../src/components/Screen';

export default function ContactsScreen() {
  return (
    <Screen>
      <Text className="mb-5 text-3xl font-bold text-ink">Contacts</Text>
      <Text className="text-muted">Search users and manage contact requests here.</Text>
    </Screen>
  );
}
