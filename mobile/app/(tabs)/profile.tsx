import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { Button } from '../../src/components/Button';
import { Screen } from '../../src/components/Screen';
import { useAuthStore } from '../../src/store/auth.store';

export default function ProfileScreen() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  return (
    <Screen>
      <Text className="mb-2 text-3xl font-bold text-ink">{user?.displayName || user?.username || 'Profile'}</Text>
      <Text className="mb-8 text-muted">{user?.email}</Text>
      <View className="gap-3">
        <Button title="Account settings" variant="secondary" onPress={() => router.push('/settings/account')} />
        <Button title="Privacy settings" variant="secondary" onPress={() => router.push('/settings/privacy')} />
        <Button title="Logout" onPress={logout} />
      </View>
    </Screen>
  );
}
