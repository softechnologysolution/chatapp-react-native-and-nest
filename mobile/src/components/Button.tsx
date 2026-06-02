import { Pressable, Text } from 'react-native';

type Props = {
  title: string;
  onPress?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary';
};

export function Button({ title, onPress, className = '', variant = 'primary' }: Props) {
  const base = variant === 'primary' ? 'bg-brand' : 'bg-gray-100';
  const text = variant === 'primary' ? 'text-white' : 'text-ink';
  return (
    <Pressable onPress={onPress} className={`rounded-2xl px-5 py-4 ${base} ${className}`}>
      <Text className={`text-center font-semibold ${text}`}>{title}</Text>
    </Pressable>
  );
}
