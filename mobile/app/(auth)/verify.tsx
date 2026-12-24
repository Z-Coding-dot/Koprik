import { useState } from 'react';
import { router } from 'expo-router';
import { KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthFrame, useAuthStyles } from '../../src/components/auth/AuthFrame';
import { PrimaryButton } from '../../src/components/ui/PrimaryButton';
import { useColors, createThemedStyles, radius } from '../../src/theme/tokens';

export default function VerifyScreen() {
  const colors = useColors();
  const styles = useStyles();
  const authStyles = useAuthStyles();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const submit = () => {
    if (code.replace(/\D/g, '').length !== 6) {
      setError('Enter the 6-digit code to continue.');
      return;
    }
    router.replace('/(auth)/sign-in');
  };
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.canvas }} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ flexGrow: 1 }}>
          <AuthFrame
            title="Check it’s you"
            subtitle="Enter the 6-digit verification code to continue."
          >
            <View style={styles.codeWrap}>
              <TextInput
                value={code}
                onChangeText={(value) => setCode(value.replace(/\D/g, '').slice(0, 6))}
                keyboardType="number-pad"
                textContentType="oneTimeCode"
                maxLength={6}
                placeholder="······"
                placeholderTextColor="#AEB8B0"
                style={styles.code}
                accessibilityLabel="Verification code"
              />
            </View>
            {error ? <Text style={authStyles.error}>{error}</Text> : null}
            <PrimaryButton title="Verify code" onPress={submit} style={{ marginTop: 18 }} />
            <Text style={styles.note}>
              For this preview, use any 6 digits. No verification message is sent.
            </Text>
            <Text style={styles.resend}>
              Didn’t receive it?{' '}
              <Text
                style={authStyles.link}
                onPress={() => setError('A new mock code is ready. Enter any 6 digits.')}
              >
                Try again
              </Text>
            </Text>
          </AuthFrame>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const useStyles = createThemedStyles((colors) => ({
  codeWrap: { marginTop: 30 },
  code: {
    height: 63,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    textAlign: 'center',
    fontSize: 24,
    letterSpacing: 9,
    color: colors.ink,
  },
  note: { color: colors.muted, textAlign: 'center', fontSize: 10, lineHeight: 16, marginTop: 14 },
  resend: { color: colors.secondary, textAlign: 'center', fontSize: 10, marginTop: 20 },
}));
