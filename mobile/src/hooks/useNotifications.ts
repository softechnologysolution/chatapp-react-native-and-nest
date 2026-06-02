import * as Notifications from 'expo-notifications';

export async function registerForPushNotifications() {
  const permissions = await Notifications.requestPermissionsAsync();
  if (!permissions.granted) return null;
  const token = await Notifications.getExpoPushTokenAsync();
  return token.data;
}
