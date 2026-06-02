import { Text } from 'react-native';
import { Screen } from '../../src/components/Screen';

export default function SecuritySettingsScreen() {
  return (
    <Screen>
      <Text className="mb-5 text-3xl font-bold text-ink">Security Settings</Text>
      <Text className="text-muted">Configure security preferences.</Text>
    </Screen>
  );
}
