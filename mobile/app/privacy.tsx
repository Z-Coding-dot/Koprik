import { Feather } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader } from '../src/components/ui/ScreenHeader';
import { useSocialStore, type SocialPreferences } from '../src/store/useSocialStore';
import { useColors, createThemedStyles, radius } from '../src/theme/tokens';

function PrivacyToggle({
  title,
  description,
  field,
}: {
  title: string;
  description: string;
  field: Exclude<keyof SocialPreferences, 'appearance'>;
}) {
  const colors = useColors();
  const styles = useStyles();
  const enabled = useSocialStore((state) => state.preferences[field]);
  const setPreference = useSocialStore((state) => state.setPreference);
  return (
    <View style={styles.row}>
      <View style={{ flex: 1, paddingRight: 12 }}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
      <Switch
        accessibilityLabel={title}
        value={enabled}
        onValueChange={(value) => setPreference(field, value)}
        trackColor={{ false: '#D9E0DA', true: '#9BC8AC' }}
        thumbColor={enabled ? colors.brand : '#FFFFFF'}
        style={styles.preferenceSwitch}
      />
    </View>
  );
}

export default function PrivacyScreen() {
  const colors = useColors();
  const styles = useStyles();
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Privacy" back subtitle="You’re in control of what you share" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.info}>
          <Feather name="shield" size={18} color={colors.brand} />
          <Text style={styles.infoText}>
            These preferences are stored on this device in the frontend preview.
          </Text>
        </View>
        <Text style={styles.section}>YOUR ACCOUNT</Text>
        <View style={styles.group}>
          <PrivacyToggle
            field="privateAccount"
            title="Private account"
            description="Approve new followers before they can see your posts."
          />
          <PrivacyToggle
            field="showActivity"
            title="Show activity status"
            description="Let people you follow know when you’re active."
          />
        </View>
        <Text style={styles.section}>HOW PEOPLE CONNECT</Text>
        <View style={styles.group}>
          <PrivacyToggle
            field="allowMentions"
            title="Allow mentions"
            description="Let community members mention you in posts."
          />
          <PrivacyToggle
            field="messageRequests"
            title="Message requests"
            description="Let people outside your circle send a request."
          />
        </View>
        <Text style={styles.note}>
          SILM is a local frontend preview. Privacy settings do not sync to a server yet.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const useStyles = createThemedStyles((colors) => ({
  safe: { flex: 1, backgroundColor: colors.canvas },
  content: { padding: 20, paddingBottom: 35 },
  info: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    padding: 13,
    borderRadius: radius.md,
    backgroundColor: colors.brandSoft,
    marginTop: 16,
  },
  infoText: { color: colors.brandDeep, fontSize: 10, lineHeight: 15, flex: 1 },
  section: {
    color: colors.brand,
    fontSize: 9,
    letterSpacing: 1.2,
    fontWeight: '700',
    marginTop: 23,
    marginBottom: 8,
  },
  group: { paddingHorizontal: 13, backgroundColor: colors.surface, borderRadius: radius.md },
  row: {
    minHeight: 60,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
  },
  preferenceSwitch: { marginVertical: 0, alignSelf: 'center', transform: [{ scale: 0.92 }] },
  title: { color: colors.ink, fontSize: 11, fontWeight: '600' },
  description: { color: colors.secondary, fontSize: 9, lineHeight: 14, marginTop: 3 },
  note: { color: colors.muted, fontSize: 9, lineHeight: 14, marginTop: 15 },
}));
