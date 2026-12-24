import { Tabs } from 'expo-router';
import { useColors } from '../../src/theme/tokens';
import { LiquidTabBar } from '../../src/components/navigation/LiquidTabBar';

export default function TabLayout() {
  const colors = useColors();
  return (
    <Tabs
      backBehavior="history"
      tabBar={(props) =>
        props.state.routes[props.state.index].name === 'create' ? null : <LiquidTabBar {...props} />
      }
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.brand,
        sceneStyle: { backgroundColor: colors.canvas },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="reels" options={{ title: 'Reels' }} />
      <Tabs.Screen name="create" options={{ title: 'Create' }} />
      <Tabs.Screen name="notifications" options={{ title: 'Activity' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
      <Tabs.Screen name="explore" options={{ title: 'Explore', href: null }} />
    </Tabs>
  );
}
