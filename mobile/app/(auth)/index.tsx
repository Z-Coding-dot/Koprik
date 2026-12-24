import { Feather, FontAwesome5 } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useSocialStore } from '../../src/store/useSocialStore';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useColors, createThemedStyles, radius } from '../../src/theme/tokens';

export default function AuthWelcomeScreen() {
  const colors = useColors();
  const styles = useStyles();
  const setGuest = useSocialStore((state) => state.setGuest);
  const [notice, setNotice] = useState('');
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.brandBlock}>
          <Image
            source={require('../../assets/images/logo/Silm-transparent.png')}
            contentFit="contain"
            style={styles.logo}
          />
          <Text style={styles.brand}>SILM</Text>
          <Text style={styles.tagline}>A World at Peace, People Connected.</Text>
        </View>
        <Text style={styles.title}>Find your people.</Text>
        <Text style={styles.subtitle}>Share everyday moments and stay close to the community.</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => setNotice('Google sign-in is unavailable. Please continue with email.')}
          style={styles.provider}
        >
          <FontAwesome5 name="google" size={17} color="#4285F4" />
          <Text style={styles.providerText}>Continue with Google</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => setNotice('Apple sign-in is unavailable. Please continue with email.')}
          style={styles.provider}
        >
          <FontAwesome5 name="apple" size={19} color={colors.ink} />
          <Text style={styles.providerText}>Continue with Apple</Text>
        </Pressable>
        {notice ? (
          <Text accessibilityLiveRegion="polite" style={styles.notice}>
            {notice}
          </Text>
        ) : null}
        <View style={styles.or}>
          <View style={styles.line} />
          <Text style={styles.orText}>OR</Text>
          <View style={styles.line} />
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/(auth)/sign-in')}
          style={styles.email}
        >
          <Feather name="mail" size={17} color="#FFFFFF" />
          <Text style={styles.emailText}>Continue with email</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/(auth)/sign-up')}
          style={styles.create}
        >
          <Text style={styles.createText}>Create an account</Text>
        </Pressable>
        <Text style={styles.terms}>
          By continuing, you agree to our community guidelines and terms.
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            setGuest();
            router.replace('/(tabs)');
          }}
          style={styles.explore}
        >
          <Text style={styles.exploreText}>Explore SILM first</Text>
          <Feather name="arrow-right" size={14} color={colors.brand} />
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const useStyles = createThemedStyles((colors) => ({
  safe: { flex: 1, backgroundColor: colors.canvas },
  content: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: 26, paddingVertical: 22 },
  brandBlock: { alignItems: 'center', marginBottom: 28 },
  logo: { width: 110, height: 110 },
  brand: {
    color: colors.brandDeep,
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: 3,
    marginTop: 10,
  },
  tagline: { color: colors.secondary, fontSize: 10, marginTop: 5 },
  title: {
    color: colors.ink,
    textAlign: 'center',
    fontSize: 30,
    fontWeight: '700',
    letterSpacing: -0.8,
  },
  subtitle: {
    color: colors.secondary,
    textAlign: 'center',
    alignSelf: 'center',
    maxWidth: 295,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 7,
    marginBottom: 23,
  },
  provider: {
    minHeight: 50,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 11,
    marginTop: 10,
  },
  providerText: { color: colors.ink, fontSize: 12, fontWeight: '600' },
  notice: {
    color: colors.secondary,
    textAlign: 'center',
    fontSize: 10,
    lineHeight: 15,
    marginTop: 10,
  },
  or: { flexDirection: 'row', alignItems: 'center', gap: 12, marginVertical: 20 },
  line: { flex: 1, height: StyleSheet.hairlineWidth, backgroundColor: colors.line },
  orText: { color: colors.muted, fontSize: 9, letterSpacing: 1 },
  email: {
    minHeight: 51,
    borderRadius: radius.md,
    backgroundColor: colors.brand,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  emailText: { color: '#FFFFFF', fontSize: 12, fontWeight: '600' },
  create: { minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  createText: { color: colors.brand, fontSize: 12, fontWeight: '600' },
  terms: { color: colors.muted, textAlign: 'center', fontSize: 9, lineHeight: 14, marginTop: 8 },
  explore: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 7,
    marginTop: 22,
  },
  exploreText: { color: colors.brand, fontSize: 11, fontWeight: '600' },
}));
