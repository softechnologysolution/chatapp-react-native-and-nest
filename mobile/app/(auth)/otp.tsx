import { Text, TextInput, View } from 'react-native';
import { Button } from '../../src/components/Button';

export default function OtpScreen() {
  return (
    <View className="flex-1 justify-center bg-white px-6">
      <Text className="mb-4 text-3xl font-bold text-ink">Verify OTP</Text>
      <TextInput className="mb-5 rounded-2xl border border-gray-200 px-4 py-3 text-center text-2xl tracking-widest" placeholder="000000" keyboardType="number-pad" />
      <Button title="Verify" />
    </View>
  );
}
