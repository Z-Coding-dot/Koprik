import { GlassView, isLiquidGlassAvailable, isGlassEffectAPIAvailable } from 'expo-glass-effect';
import { useTheme } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { useEffect } from 'react';
import * as Haptics from 'expo-haptics';
import { BlurView } from 'expo-blur';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useAnimatedStyle,
  interpolateColor,
  useSharedValue,
  withTiming,
  withSequence,
  withSpring,
} from 'react-native-reanimated';
import { tabBarBottom, tabBarHeight } from './metrics';
import { createThemedStyles } from '../../theme/tokens';
import { showTabBar, tabBarOffset } from './scrollVisibility';

type Route = { key: string; name: string };
type Props = { state: { index: number; routes: Route[] }; navigateToTab: (key: string) => void };
const tabMeta: Record<string, { label: string; icon: keyof typeof Feather.glyphMap }> = {
  index: { label: 'Home', icon: 'home' },
  reels: { label: 'Reels', icon: 'play' },
  create: { label: 'Create', icon: 'plus' },
  notifications: { label: 'Activity', icon: 'heart' },
  profile: { label: 'Profile', icon: 'user' },
};

function ReelsIcon({ color }: { color: string }) {
  return (
    <View
      style={{
        width: 21,
        height: 21,
        borderRadius: 6,
        borderWidth: 2,
        borderColor: color,
        overflow: 'hidden',
        alignItems: 'center',
      }}
    >
      <View
        style={{
          width: '100%',
          height: 5,
          borderBottomWidth: 1.7,
          borderColor: color,
          flexDirection: 'row',
          justifyContent: 'space-evenly',
        }}
      >
        {[0, 1].map((key) => (
          <View
            key={key}
            style={{
              width: 1.7,
              height: 5,
              backgroundColor: color,
              transform: [{ rotate: '-32deg' }],
            }}
          />
        ))}
      </View>
      <View
        style={{
          marginTop: 2.5,
          marginLeft: 1.5,
          borderLeftWidth: 6,
          borderLeftColor: color,
          borderTopWidth: 3.5,
          borderBottomWidth: 3.5,
          borderTopColor: 'transparent',
          borderBottomColor: 'transparent',
        }}
      />
    </View>
  );
}
function TabItem({
  route,
  index,
  currentIndex,
  navigateToTab,
  dark,
}: {
  route: Route;
  index: number;
  currentIndex: number;
  navigateToTab: (key: string) => void;
  dark: boolean;
}) {
  const styles = useStyles();
  const active = index === currentIndex;
  const scale = useSharedValue(1);
  const selection = useSharedValue(active ? 1 : 0);
  useEffect(() => {
    selection.value = withTiming(active ? 1 : 0, { duration: 240 });
  }, [active, selection]);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  const pillStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      selection.value,
      [0, 1],
      [
        dark ? 'rgba(36,54,43,0)' : 'rgba(220,239,227,0)',
        dark ? 'rgba(36,54,43,0.94)' : 'rgba(220,239,227,0.90)',
      ],
    ),
  }));
  const iconColor = active ? (dark ? '#B5E5CA' : '#075B3C') : dark ? '#A3B0A7' : '#607168';
  const meta = tabMeta[route.name];
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected: active }}
      accessibilityLabel={meta.label}
      onPress={() => {
        showTabBar();
        Haptics.selectionAsync();
        // Reanimated shared values are intentionally mutable in event handlers.
        // eslint-disable-next-line react-hooks/immutability
        scale.value = withSequence(
          withSpring(0.9, { damping: 14 }),
          withSpring(1, { damping: 15 }),
        );
        navigateToTab(route.key);
      }}
      style={styles.item}
    >
      <Animated.View
        style={[
          styles.iconPill,
          route.name === 'create' ? styles.createPill : pillStyle,
          animatedStyle,
        ]}
      >
        {route.name === 'reels' ? (
          <ReelsIcon color={iconColor} />
        ) : (
          <Feather
            name={meta.icon}
            size={route.name === 'create' ? 22 : 21}
            color={route.name === 'create' ? '#FFFFFF' : iconColor}
          />
        )}
      </Animated.View>
    </Pressable>
  );
}

export function LiquidTabBar({ state, navigateToTab }: Props) {
  const styles = useStyles();
  const insets = useSafeAreaInsets();
  const { dark } = useTheme();
  const nativeGlass =
    Platform.OS === 'ios' && isGlassEffectAPIAvailable() && isLiquidGlassAvailable();
  const bottom = tabBarBottom(insets.bottom);
  useEffect(() => {
    showTabBar();
  }, [state.index]);
  const dockMotion = useAnimatedStyle(() => ({
    transform: [{ translateY: tabBarOffset.value * (bottom + tabBarHeight + 6) }],
    opacity: 1 - tabBarOffset.value,
  }));
  return (
    <Animated.View pointerEvents="box-none" style={[styles.dock, dockMotion, { bottom }]}>
      <View style={styles.glass}>
        {nativeGlass ? (
          <GlassView
            pointerEvents="none"
            glassEffectStyle="regular"
            colorScheme={dark ? 'dark' : 'light'}
            style={[StyleSheet.absoluteFill, { borderRadius: tabBarHeight / 2 }]}
          />
        ) : (
          <>
            <BlurView
              intensity={72}
              tint={dark ? 'dark' : 'light'}
              style={StyleSheet.absoluteFill}
            />
            <View
              style={[
                StyleSheet.absoluteFill,
                {
                  backgroundColor:
                    Platform.OS === 'android'
                      ? dark
                        ? 'rgba(21,32,27,0.80)'
                        : 'rgba(249,254,250,0.81)'
                      : dark
                        ? 'rgba(14,30,22,0.32)'
                        : 'rgba(248,255,250,0.36)',
                },
              ]}
            />
          </>
        )}
        <View
          pointerEvents="none"
          style={[
            styles.rim,
            { borderTopColor: dark ? 'rgba(255,255,255,0.34)' : 'rgba(255,255,255,0.92)' },
          ]}
        />
        <View style={styles.tabRow}>
          {state.routes.map(
            (route, index) =>
              route.name !== 'explore' && (
                <TabItem
                  key={route.key}
                  route={route}
                  index={index}
                  currentIndex={state.index}
                  navigateToTab={navigateToTab}
                  dark={dark}
                />
              ),
          )}
        </View>
      </View>
    </Animated.View>
  );
}

const useStyles = createThemedStyles((colors) => ({
  dock: {
    position: 'absolute',
    left: 12,
    right: 12,
    height: tabBarHeight,
    borderRadius: tabBarHeight / 2,
    shadowColor: '#10271C',
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.11,
    shadowRadius: 18,
    elevation: 12,
  },
  glass: {
    flex: 1,
    borderRadius: tabBarHeight / 2,
    overflow: 'hidden',
  },
  rim: {
    ...StyleSheet.absoluteFill,
    borderRadius: tabBarHeight / 2,
    borderWidth: 1,
    borderColor: colors.glassEdge,
  },
  tabRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 4,
  },
  item: { flex: 1, alignItems: 'center', justifyContent: 'center', height: '100%' },
  iconPill: {
    width: 58,
    maxWidth: '94%',
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  createPill: {
    width: 37,
    height: 37,
    borderRadius: 14,
    backgroundColor: colors.brand,
    shadowColor: colors.brand,
    shadowOpacity: 0.24,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
}));
