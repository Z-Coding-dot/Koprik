import { useState } from 'react';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthField, AuthFrame, useAuthStyles } from '../../src/components/auth/AuthFrame';
import { PrimaryButton } from '../../src/components/ui/PrimaryButton';
import { useSocialStore } from '../../src/store/useSocialStore';
import { communityUsers } from '../../src/data/feed';
import { useColors } from '../../src/theme/tokens';

export default function SignUpScreen() {
  const colors = useColors();
  const authStyles = useAuthStyles();
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState('');
  const editProfile = useSocialStore((state) => state.editProfile);
  const usernameTaken = communityUsers.some(
    (user) => user.handle.toLowerCase() === username.toLowerCase(),
  );
  const submit = () => {
    if (name.trim().length < 2) return setError('Enter your name (at least 2 characters).');
    if (!/^[a-zA-Z0-9._]{3,20}$/.test(username))
      return setError('Username must be 3–20 letters, numbers, dots, or underscores.');
    if (usernameTaken) return setError('That username is already taken. Try another one.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError('Enter a valid email address.');
    if (password.length < 8 || !/[A-Za-z]/.test(password) || !/[0-9]/.test(password))
      return setError('Use at least 8 characters, including a letter and a number.');
    if (!accepted) return setError('Please accept the Terms and Privacy Policy to continue.');
    editProfile(name.trim(), 'Happy to be here. 🌿', username.toLowerCase());
    router.push('/(auth)/verify');
  };
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.canvas }} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ flexGrow: 1 }}>
          <AuthFrame
            title="Join your community"
            subtitle="Choose a username and enter your details."
            onBack={() => (router.canGoBack() ? router.back() : router.replace('/(auth)'))}
          >
            <View style={authStyles.form}>
              {error ? <Text style={authStyles.error}>{error}</Text> : null}
              <AuthField
                label="Your name"
                value={name}
                onChangeText={setName}
                placeholder="How should we call you?"
              />
              <AuthField
                label="Username"
                hint={
                  usernameTaken
                    ? 'This username is already in use.'
                    : 'Use 3 to 20 letters, numbers, dots or underscores.'
                }
                value={username}
                onChangeText={(value) => setUsername(value.replace(/^@/, ''))}
                placeholder="your.name"
              />

              <AuthField
                label="Email address"
                value={email}
                onChangeText={setEmail}
                placeholder="you@example.com"
                keyboardType="email-address"
              />
              <AuthField
                label="Password"
                hint="Use at least 8 characters, including a letter and a number."
                value={password}
                onChangeText={setPassword}
                placeholder="Create a password"
                secureTextEntry={!showPassword}
                right={
                  <Pressable
                    accessibilityRole="button"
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

              <Pressable
                accessibilityRole="checkbox"
                accessibilityState={{ checked: accepted }}
                onPress={() => setAccepted((value) => !value)}
                style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 5 }}
              >
                <Feather
                  name={accepted ? 'check-square' : 'square'}
                  size={17}
                  color={accepted ? colors.brand : colors.secondary}
                />
                <Text style={{ color: colors.secondary, fontSize: 10, flex: 1, lineHeight: 16 }}>
                  I agree to the{' '}
                  <Text onPress={() => router.push('/terms')} style={authStyles.link}>
                    Terms
                  </Text>{' '}
                  and{' '}
                  <Text onPress={() => router.push('/privacy')} style={authStyles.link}>
                    Privacy Policy
                  </Text>
                  .
                </Text>
              </Pressable>
              <PrimaryButton title="Create account" onPress={submit} style={{ marginTop: 12 }} />
              <Text style={[authStyles.foot]}>
                Already have an account?{' '}
                <Text onPress={() => router.replace('/(auth)/sign-in')} style={authStyles.link}>
                  Sign in
                </Text>
              </Text>
            </View>
          </AuthFrame>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
