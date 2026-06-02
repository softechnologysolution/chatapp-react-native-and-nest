import { router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { Text, TextInput, View } from 'react-native';
import { Button } from '../../src/components/Button';
import { useAuthStore } from '../../src/store/auth.store';
import { getPlatform } from '../../src/utils/getPlatform';

type FormValues = { identifier: string; password: string };

export default function LoginScreen() {
  const login = useAuthStore((state) => state.login);
  const { control, handleSubmit } = useForm<FormValues>({ defaultValues: { identifier: '', password: '' } });

  const onSubmit = async (values: FormValues) => {
    await login({ ...values, platform: getPlatform(), deviceName: 'Expo Device' });
    router.replace('/(tabs)/chats');
  };

  return (
    <View className="flex-1 justify-center bg-white px-6">
      <Text className="mb-8 text-3xl font-bold text-ink">Login</Text>
      <Controller
        control={control}
        name="identifier"
        render={({ field: { value, onChange } }) => (
          <TextInput className="mb-3 rounded-2xl border border-gray-200 px-4 py-3" placeholder="Email, username or phone" value={value} onChangeText={onChange} autoCapitalize="none" />
        )}
      />
      <Controller
        control={control}
        name="password"
        render={({ field: { value, onChange } }) => (
          <TextInput className="mb-5 rounded-2xl border border-gray-200 px-4 py-3" placeholder="Password" secureTextEntry value={value} onChangeText={onChange} />
        )}
      />
      <Button title="Login" onPress={handleSubmit(onSubmit)} />
    </View>
  );
}
