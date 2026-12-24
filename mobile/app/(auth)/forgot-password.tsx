import { useState } from 'react';
import { router } from 'expo-router';
import { KeyboardAvoidingView, Platform, ScrollView, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthField, AuthFrame, useAuthStyles } from '../../src/components/auth/AuthFrame';
import { PrimaryButton } from '../../src/components/ui/PrimaryButton';
import { useColors } from '../../src/theme/tokens';

export default function ForgotPasswordScreen() {
  const colors = useColors();
  const authStyles = useAuthStyles();
  const [contact, setContact] = useState('');
  const [error, setError] = useState('');
  const submit = () => {
    if (!contact.trim()) {
      setError('Enter the phone number or email on your account.');
      return;
    }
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
            title="Find your way back"
            subtitle="Enter your phone or email and we’ll help you reset your password."
          >
            <Text
              style={{
                color: colors.brand,
                fontSize: 9,
                letterSpacing: 1.1,
                fontWeight: '700',
                marginTop: 26,
                marginBottom: 13,
              }}
            >
              ACCOUNT CONTACT
            </Text>
            <AuthField
              label="Phone or email"
              value={contact}
              onChangeText={setContact}
              placeholder="Your phone number or email"
              keyboardType="email-address"
            />
            {error ? <Text style={authStyles.error}>{error}</Text> : null}
            <PrimaryButton title="Continue" onPress={submit} style={{ marginTop: 21 }} />
            <Text
              style={{
                color: colors.muted,
                fontSize: 10,
                lineHeight: 16,
                textAlign: 'center',
                marginTop: 17,
              }}
            >
              This preview uses local mock interactions. No message will be sent.
            </Text>
          </AuthFrame>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
