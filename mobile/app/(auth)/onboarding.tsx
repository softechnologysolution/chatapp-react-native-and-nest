import { Link } from 'expo-router';
import { Text, View } from 'react-native';
import { Button } from '../../src/components/Button';

export default function OnboardingScreen() {
  return (
    <View className="flex-1 justify-center bg-white px-6">
      <Text className="text-4xl font-bold text-ink">Enterprise Chat</Text>
      <Text className="mt-3 text-base text-muted">Secure messaging for teams, communities and customers.</Text>
      <Link href="/(auth)/login" asChild>
        <Button title="Login" className="mt-8" />
      </Link>
      <Link href="/(auth)/register" className="mt-4 text-center text-brand">
        Create new account
      </Link>
    </View>
  );
}
