import { useEffect, useState, useSyncExternalStore } from 'react';
import { Redirect } from 'expo-router';
import { Image } from 'expo-image';
import { Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
  useReducedMotion,
} from 'react-native-reanimated';
import { createThemedStyles } from '../src/theme/tokens';
import { PrimaryButton } from '../src/components/ui/PrimaryButton';
import { useSocialStore } from '../src/store/useSocialStore';

export default function EntryRoute() {
  const styles = useStyles();
  const hydrated = useSyncExternalStore(
    useSocialStore.persist.onFinishHydration,
    useSocialStore.persist.hasHydrated,
    () => false,
  );
  const [animationDone, setAnimationDone] = useState(false);
  const [loadDelayed, setLoadDelayed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (hydrated) return;
    const timer = setTimeout(() => setLoadDelayed(true), 8000);
    return () => clearTimeout(timer);
  }, [hydrated, attempt]);
  const reducedMotion = useReducedMotion();
  const onboarded = useSocialStore((state) => state.hasOnboarded);
  const isGuest = useSocialStore((state) => state.isGuest);
  const isAuthenticated = useSocialStore((state) => state.isAuthenticated);
  const logoScale = useSharedValue(reducedMotion ? 1 : 0.86);
  const logoOpacity = useSharedValue(reducedMotion ? 1 : 0);
  const textOpacity = useSharedValue(reducedMotion ? 1 : 0);
  useEffect(() => {
    logoOpacity.value = withTiming(1, {
      duration: reducedMotion ? 0 : 420,
      easing: Easing.out(Easing.cubic),
    });
    logoScale.value = withTiming(1, {
      duration: reducedMotion ? 0 : 900,
      easing: Easing.out(Easing.back(1.15)),
    });
    textOpacity.value = withDelay(
      reducedMotion ? 0 : 420,
      withTiming(1, { duration: reducedMotion ? 0 : 360 }),
    );
    const timeout = setTimeout(() => setAnimationDone(true), reducedMotion ? 0 : 1500);
    return () => clearTimeout(timeout);
  }, [logoOpacity, logoScale, textOpacity, reducedMotion]);
  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));
  const textStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ translateY: (1 - textOpacity.value) * 7 }],
  }));
  if (hydrated && animationDone)
    return (
      <Redirect
        href={isGuest || isAuthenticated ? '/(tabs)' : onboarded ? '/(auth)' : '/onboarding'}
      />
    );
  return (
    <View style={styles.container}>
      <Animated.View style={[styles.logoFrame, logoStyle]}>
        <Image
          source={require('../assets/images/logo/Silm-transparent.png')}
          contentFit="contain"
          style={styles.logo}
        />
      </Animated.View>
      <Animated.View style={[styles.brandCopy, textStyle]}>
        <Text style={styles.brand}>SILM</Text>
        <Text style={styles.tagline}>A World at Peace, People Connected.</Text>
      </Animated.View>
      {!hydrated && loadDelayed && (
        <View style={styles.retry}>
          <Text style={styles.loadMessage}>
            Your saved profile is taking longer than expected to load.
          </Text>
          <PrimaryButton
            title="Try again"
            onPress={() => {
              setLoadDelayed(false);
              setAttempt((n) => n + 1);
              void useSocialStore.persist.rehydrate();
            }}
          />
        </View>
      )}
    </View>
  );
}

const useStyles = createThemedStyles((colors) => ({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.canvas,
    paddingHorizontal: 24,
  },
  retry: { gap: 16, marginTop: 24 },
  loadMessage: { color: colors.ink, textAlign: 'center' },
  logoFrame: {
    width: 116,
    height: 116,
    borderRadius: 34,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.brand,
    shadowOpacity: 0.13,
    shadowRadius: 25,
    shadowOffset: { width: 0, height: 8 },
    elevation: 5,
  },
  logo: { width: 94, height: 94, borderRadius: 27 },
  brandCopy: { alignItems: 'center', marginTop: 22 },
  brand: { color: colors.brandDeep, fontSize: 24, fontWeight: '800', letterSpacing: 3 },
  tagline: { color: colors.secondary, fontSize: 11, textAlign: 'center', marginTop: 7 },
}));
