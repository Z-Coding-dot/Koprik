import { useState } from 'react';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthField, AuthFrame, useAuthStyles } from '../../src/components/auth/AuthFrame';
import { PrimaryButton } from '../../src/components/ui/PrimaryButton';
import { useSocialStore } from '../../src/store/useSocialStore';
import { useColors, createThemedStyles } from '../../src/theme/tokens';

export default function SignInScreen() {
  const colors = useColors();
  const styles = useStyles();
  const authStyles = useAuthStyles();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const setAuthenticated = useSocialStore((state) => state.setAuthenticated);
  const submit = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier.trim()) || password.length < 8) {
      setError('Enter a valid email and a password of at least 8 characters.');
      return;
    }
    setAuthenticated();
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ flexGrow: 1 }}>
          <AuthFrame
            title="Welcome back"
            subtitle="Enter your email and password to continue."
            onBack={() => {
              if (router.canGoBack()) router.back();
              else router.replace('/(auth)');
            }}
          >
            <View style={authStyles.form}>
              <AuthField
                label="Email address"
                value={identifier}
                onChangeText={setIdentifier}
                placeholder="you@example.com"
                keyboardType="email-address"
              />
              <AuthField
                label="Password"
                value={password}
                onChangeText={setPassword}
                placeholder="At least 8 characters"
                secureTextEntry={!showPassword}
                right={
                  <Pressable
                    accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
                    onPress={() => setShowPassword((value) => !value)}
                  >
                    <Feather
                      name={showPassword ? 'eye-off' : 'eye'}
                      size={17}
                      color={colors.secondary}
                    />
                  </Pressable>
                }
              />
              {error ? <Text style={authStyles.error}>{error}</Text> : null}
              <Pressable
                onPress={() => router.push('/(auth)/forgot-password')}
                style={{ alignSelf: 'flex-end' }}
              >
                <Text style={authStyles.link}>Forgot password?</Text>
              </Pressable>
              <PrimaryButton title="Sign in" onPress={submit} style={{ marginTop: 5 }} />
              <View style={authStyles.divider} />
              <Text style={authStyles.foot}>
                New to SILM?{' '}
                <Text onPress={() => router.push('/(auth)/sign-up')} style={authStyles.link}>
                  Create an account
                </Text>
              </Text>
            </View>
            <View style={styles.footer}>
              <Feather name="shield" size={14} color={colors.brand} />
              <Text style={styles.footerText}>Your community, at your pace.</Text>
            </View>
          </AuthFrame>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const useStyles = createThemedStyles((colors) => ({
  safe: { flex: 1, backgroundColor: colors.canvas },
  footer: {
    marginTop: 'auto',
    paddingTop: 36,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 7,
  },
  footerText: { color: colors.muted, fontSize: 10 },
}));
