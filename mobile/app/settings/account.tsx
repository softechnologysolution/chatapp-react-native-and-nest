import { Text } from 'react-native';
import { Screen } from '../../src/components/Screen';

export default function AccountSettingsScreen() {
  return (
    <Screen>
      <Text className="mb-5 text-3xl font-bold text-ink">Account Settings</Text>
      <Text className="text-muted">Configure account preferences.</Text>
    </Screen>
  );
}
