import { Text } from 'react-native';
import { Screen } from '../../src/components/Screen';
import { useNotificationStore } from '../../src/store/notification.store';

export default function NotificationsScreen() {
  const notifications = useNotificationStore((state) => state.notifications);
  return (
    <Screen>
      <Text className="mb-5 text-3xl font-bold text-ink">Notifications</Text>
      {notifications.length === 0 ? <Text className="text-muted">No notifications.</Text> : notifications.map((item) => <Text key={item.id}>{item.title}</Text>)}
    </Screen>
  );
}
