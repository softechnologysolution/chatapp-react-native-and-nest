import { router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { Text, TextInput, View } from 'react-native';
import { Button } from '../../src/components/Button';
import { useAuthStore } from '../../src/store/auth.store';
import { getPlatform } from '../../src/utils/getPlatform';

type FormValues = { username: string; email: string; password: string };

export default function RegisterScreen() {
  const register = useAuthStore((state) => state.register);
  const { control, handleSubmit } = useForm<FormValues>({ defaultValues: { username: '', email: '', password: '' } });

  const onSubmit = async (values: FormValues) => {
    await register({ ...values, platform: getPlatform(), deviceName: 'Expo Device' });
    router.replace('/(tabs)/chats');
  };

  return (
    <View className="flex-1 justify-center bg-white px-6">
      <Text className="mb-8 text-3xl font-bold text-ink">Create account</Text>
      {(['username', 'email', 'password'] as const).map((name) => (
        <Controller
          key={name}
          control={control}
          name={name}
          render={({ field: { value, onChange } }) => (
            <TextInput
              className="mb-3 rounded-2xl border border-gray-200 px-4 py-3"
              placeholder={name}
              secureTextEntry={name === 'password'}
              value={value}
              onChangeText={onChange}
              autoCapitalize="none"
            />
          )}
        />
      ))}
      <Button title="Register" onPress={handleSubmit(onSubmit)} />
    </View>
  );
}
