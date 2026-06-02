import { Text } from 'react-native';
import { Screen } from '../../src/components/Screen';

export default function NotificationsSettingsScreen() {
  return (
    <Screen>
      <Text className="mb-5 text-3xl font-bold text-ink">Notifications Settings</Text>
      <Text className="text-muted">Configure notifications preferences.</Text>
    </Screen>
  );
}
