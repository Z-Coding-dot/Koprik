import { Stack } from 'expo-router';
import { useColors } from '../../src/theme/tokens';

export default function AuthLayout() {
  const colors = useColors();
  return (
    <Stack
      screenOptions={{
        navigationBarHidden: true,
        autoHideHomeIndicator: true,
        headerShown: false,
        animation: 'slide_from_right',
        contentStyle: { backgroundColor: colors.canvas },
      }}
    />
  );
}
