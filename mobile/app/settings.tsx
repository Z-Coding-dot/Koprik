import { useState } from 'react';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Alert, Modal, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PrimaryButton } from '../src/components/ui/PrimaryButton';
import { ScreenHeader } from '../src/components/ui/ScreenHeader';
import { useSocialStore } from '../src/store/useSocialStore';
import { useColors, createThemedStyles, radius } from '../src/theme/tokens';

function SettingsRow({
  icon,
  title,
  subtitle,
  onPress,
  accessory,
}: {
  icon: keyof typeof Feather.glyphMap;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  accessory?: React.ReactNode;
}) {
  const colors = useColors();
  const styles = useStyles();
  return (
    <Pressable accessibilityRole="button" disabled={!onPress} onPress={onPress} style={styles.row}>
      <View style={styles.rowIcon}>
        <Feather name={icon} size={16} color={colors.brand} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.rowTitle}>{title}</Text>
        {subtitle && <Text style={styles.rowSub}>{subtitle}</Text>}
      </View>
      {accessory ?? <Feather name="chevron-right" size={17} color="#A3ADA5" />}
    </Pressable>
  );
}

export default function SettingsScreen() {
  const colors = useColors();
  const styles = useStyles();
  const [logoutOpen, setLogoutOpen] = useState(false);
  const [appearanceOpen, setAppearanceOpen] = useState(false);
  const signOut = useSocialStore((state) => state.signOut);
  const preferences = useSocialStore((state) => state.preferences);
  const setPreference = useSocialStore((state) => state.setPreference);
  const setAppearance = useSocialStore((state) => state.setAppearance);
  const logout = () => {
    signOut();
    setLogoutOpen(false);
    router.replace('/(auth)/sign-in');
  };
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <ScreenHeader back title="Settings" />
      </View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <Text style={styles.section}>YOUR ACCOUNT</Text>
        <View style={styles.group}>
          <SettingsRow
            icon="user"
            title="Edit profile"
            subtitle="Name, bio, and your details"
            onPress={() => router.push('/profile/edit')}
          />
          <SettingsRow
            icon="lock"
            title="Privacy"
            subtitle="Your audience and visibility"
            onPress={() => router.push('/privacy')}
          />
          <SettingsRow
            icon="bookmark"
            title="Saved posts"
            subtitle="Posts you’ve kept for later"
            onPress={() => router.push('/saved')}
          />
          <SettingsRow
            icon="shield"
            title="Account security"
            subtitle="Password and sign-in options"
            onPress={() => router.push('/(auth)/forgot-password')}
          />
        </View>
        <Text style={styles.section}>PREFERENCES</Text>
        <View style={styles.group}>
          <SettingsRow
            icon="bell"
            title="Push notifications"
            subtitle="Likes, follows, and messages"
            accessory={
              <Switch
                accessibilityLabel="Push notifications"
                value={preferences.pushNotifications}
                onValueChange={(value) => setPreference('pushNotifications', value)}
                trackColor={{ false: '#D9E0DA', true: '#9BC8AC' }}
                thumbColor={preferences.pushNotifications ? colors.brand : '#FFFFFF'}
                style={styles.preferenceSwitch}
              />
            }
          />
          <SettingsRow
            icon="mail"
            title="Email updates"
            subtitle="Occasional community notes"
            accessory={
              <Switch
                accessibilityLabel="Email updates"
                value={preferences.emailUpdates}
                onValueChange={(value) => setPreference('emailUpdates', value)}
                trackColor={{ false: '#D9E0DA', true: '#9BC8AC' }}
                thumbColor={preferences.emailUpdates ? colors.brand : '#FFFFFF'}
                style={styles.preferenceSwitch}
              />
            }
          />
          <SettingsRow
            icon="sun"
            title="Appearance"
            subtitle={`${preferences.appearance[0].toUpperCase()}${preferences.appearance.slice(1)} appearance`}
            onPress={() => setAppearanceOpen(true)}
          />
          <SettingsRow
            icon="globe"
            title="Language"
            subtitle="English · Other languages coming soon"
            onPress={() =>
              Alert.alert('Language', 'English is active. Other languages coming soon.')
            }
          />
        </View>
        <Text style={styles.section}>ABOUT</Text>
        <View style={styles.group}>
          <SettingsRow
            icon="heart"
            title="About SILM"
            subtitle="A World at Peace, People Connected."
            onPress={() => router.push('/about')}
          />
          <SettingsRow
            icon="help-circle"
            title="Help & support"
            subtitle="We’re here to help"
            onPress={() => router.push('/help')}
          />
          <SettingsRow
            icon="file-text"
            title="Terms of service"
            subtitle="How SILM works in this preview"
            onPress={() => router.push('/terms')}
          />
          <SettingsRow
            icon="lock"
            title="Privacy policy"
            subtitle="Local data and privacy details"
            onPress={() => router.push('/privacy')}
          />
        </View>
        <Pressable onPress={() => setLogoutOpen(true)} style={styles.logout}>
          <Feather name="log-out" color="#B9574A" size={16} />
          <Text style={styles.logoutText}>Log out</Text>
        </Pressable>
        <Text style={styles.footer}>MADE WITH CARE FOR THE COMMUNITY</Text>
        <View style={{ height: 30 }} />
      </ScrollView>
      <Modal
        transparent
        visible={logoutOpen}
        animationType="fade"
        onRequestClose={() => setLogoutOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modal}>
            <View style={styles.modalIcon}>
              <Feather name="log-out" size={19} color="#B9574A" />
            </View>
            <Text style={styles.modalTitle}>Log out of SILM?</Text>
            <Text style={styles.modalText}>You can come back to your community any time.</Text>
            <PrimaryButton
              title="Log out"
              onPress={logout}
              style={{ width: '100%', marginTop: 18, backgroundColor: '#B9574A' }}
            />
            <Pressable onPress={() => setLogoutOpen(false)} style={styles.cancel}>
              <Text style={styles.cancelText}>Stay here</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
      <Modal
        transparent
        visible={appearanceOpen}
        animationType="fade"
        onRequestClose={() => setAppearanceOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modal}>
            <View style={styles.modalIcon}>
              <Feather name="sun" size={19} color={colors.brand} />
            </View>
            <Text style={styles.modalTitle}>Appearance</Text>
            <Text style={styles.modalText}>Choose how SILM follows your device appearance.</Text>
            {(['system', 'light', 'dark'] as const).map((mode) => (
              <Pressable
                key={mode}
                accessibilityRole="radio"
                accessibilityState={{ checked: preferences.appearance === mode }}
                onPress={() => {
                  setAppearance(mode);
                  setAppearanceOpen(false);
                }}
                style={styles.appearanceOption}
              >
                <Text style={styles.rowTitle}>{mode[0].toUpperCase() + mode.slice(1)}</Text>
                <Feather
                  name={preferences.appearance === mode ? 'check-circle' : 'circle'}
                  size={17}
                  color={preferences.appearance === mode ? colors.brand : colors.muted}
                />
              </Pressable>
            ))}
            <Pressable onPress={() => setAppearanceOpen(false)} style={styles.cancel}>
              <Text style={styles.cancelText}>Done</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const useStyles = createThemedStyles((colors) => ({
  safe: { flex: 1, backgroundColor: colors.canvas },
  header: { paddingBottom: 8 },
  content: { paddingHorizontal: 18, paddingTop: 10, paddingBottom: 30 },
  section: {
    color: colors.brand,
    fontSize: 9,
    letterSpacing: 1.4,
    fontWeight: '700',
    marginHorizontal: 4,
    marginTop: 20,
    marginBottom: 8,
  },
  group: { backgroundColor: colors.surface, borderRadius: radius.md, paddingHorizontal: 12 },
  row: {
    minHeight: 60,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
  },
  preferenceSwitch: { marginVertical: 0, alignSelf: 'center', transform: [{ scale: 0.92 }] },
  rowIcon: {
    width: 32,
    height: 32,
    borderRadius: 11,
    backgroundColor: colors.brandSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowTitle: { color: colors.ink, fontSize: 11, fontWeight: '600' },
  rowSub: { color: colors.muted, fontSize: 9, marginTop: 3 },
  logout: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minHeight: 49,
    borderRadius: radius.md,
    backgroundColor: colors.errorSoft,
    marginTop: 22,
  },
  logoutText: { color: '#B9574A', fontSize: 11, fontWeight: '600' },
  footer: {
    color: colors.muted,
    fontSize: 8,
    letterSpacing: 1.2,
    textAlign: 'center',
    marginTop: 18,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15,28,20,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  modal: {
    width: '100%',
    maxWidth: 350,
    borderRadius: 23,
    padding: 23,
    backgroundColor: colors.surface,
    alignItems: 'center',
  },
  modalIcon: {
    width: 42,
    height: 42,
    borderRadius: 15,
    backgroundColor: colors.errorSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: { color: colors.ink, fontSize: 17, fontWeight: '700', marginTop: 13 },
  modalText: {
    color: colors.secondary,
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 17,
    marginTop: 5,
  },
  cancel: { height: 42, alignItems: 'center', justifyContent: 'center' },
  cancelText: { color: colors.secondary, fontSize: 11, fontWeight: '600' },
  appearanceOption: {
    width: '100%',
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
    paddingHorizontal: 4,
  },
}));
