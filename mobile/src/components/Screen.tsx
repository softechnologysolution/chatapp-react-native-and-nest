import { SafeAreaView } from 'react-native-safe-area-context';
import { ViewStyle } from 'react-native';

type Props = {
  children: React.ReactNode;
  className?: string;
  style?: ViewStyle;
};

export function Screen({ children, className = '', style }: Props) {
  return (
    <SafeAreaView className={`flex-1 bg-white px-5 pt-4 ${className}`} style={style}>
      {children}
    </SafeAreaView>
  );
}
