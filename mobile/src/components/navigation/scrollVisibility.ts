import { useIsFocused } from 'expo-router';
import {
  makeMutable,
  useAnimatedScrollHandler,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

export const tabBarOffset = makeMutable(0);
const tabBarHidden = makeMutable(false);

export function showTabBar() {
  tabBarHidden.value = false;
  tabBarOffset.value = withTiming(0, { duration: 210 });
}

export function useTabBarScrollHandler(enabled = true) {
  const focused = useIsFocused();
  const previousY = useSharedValue(0);
  const distance = useSharedValue(0);
  return useAnimatedScrollHandler({
    onScroll: (event) => {
      if (!enabled || !focused) return;
      const end = Math.max(0, event.contentSize.height - event.layoutMeasurement.height);
      const currentY = Math.min(end, Math.max(0, event.contentOffset.y));
      const movement = currentY - previousY.value;
      previousY.value = currentY;
      // Accumulate slow drags too, and ignore overscroll at either edge.
      distance.value = movement * distance.value < 0 ? movement : distance.value + movement;
      if ((currentY < 8 || distance.value <= -10) && tabBarHidden.value) {
        tabBarHidden.value = false;
        tabBarOffset.value = withTiming(0, { duration: 210 });
        distance.value = 0;
      } else if (currentY > 16 && distance.value >= 14 && !tabBarHidden.value) {
        tabBarHidden.value = true;
        tabBarOffset.value = withTiming(1, { duration: 210 });
        distance.value = 0;
      }
    },
  });
}
