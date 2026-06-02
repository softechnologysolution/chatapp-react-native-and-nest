import { Text } from 'react-native';
import { Screen } from '../../src/components/Screen';

export default function StorageSettingsScreen() {
  return (
    <Screen>
      <Text className="mb-5 text-3xl font-bold text-ink">Storage Settings</Text>
      <Text className="text-muted">Configure storage preferences.</Text>
    </Screen>
  );
}
