import { Redirect } from 'expo-router';
import { useAuthStore } from '../src/store/auth.store';

export default function Index() {
  const token = useAuthStore((state) => state.accessToken);
  return <Redirect href={token ? '/(tabs)/chats' : '/(auth)/onboarding'} />;
}
