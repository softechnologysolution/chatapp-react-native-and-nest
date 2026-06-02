import { Text, TextInput, View } from 'react-native';
import { Button } from '../../src/components/Button';

export default function ForgotPasswordScreen() {
  return (
    <View className="flex-1 justify-center bg-white px-6">
      <Text className="mb-4 text-3xl font-bold text-ink">Forgot password</Text>
      <TextInput className="mb-5 rounded-2xl border border-gray-200 px-4 py-3" placeholder="Email" autoCapitalize="none" />
      <Button title="Send reset link" />
    </View>
  );
}
