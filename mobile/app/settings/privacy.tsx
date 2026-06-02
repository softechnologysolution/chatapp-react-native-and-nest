import { Text } from 'react-native';
import { Screen } from '../../src/components/Screen';

export default function PrivacySettingsScreen() {
  return (
    <Screen>
      <Text className="mb-5 text-3xl font-bold text-ink">Privacy Settings</Text>
      <Text className="text-muted">Configure privacy preferences.</Text>
    </Screen>
  );
}
