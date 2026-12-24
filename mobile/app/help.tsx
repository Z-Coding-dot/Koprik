import { Feather } from '@expo/vector-icons';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader } from '../src/components/ui/ScreenHeader';
import { useColors, createThemedStyles, radius } from '../src/theme/tokens';

const help = [
  [
    'How do I share a post?',
    'Choose Create from the bottom bar, add a caption or photo, then share it with your community.',
  ],
  [
    'Can I change what I share?',
    'You can remove or edit your local profile details from Your profile. Posts in this preview are stored on this device.',
  ],
  [
    'How do I control who sees my posts?',
    'Open Settings, then Privacy to choose local preview preferences.',
  ],
];

export default function HelpScreen() {
  const colors = useColors();
  const styles = useStyles();
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Help & support" back subtitle="A few quick answers" />
      <ScrollView contentContainerStyle={styles.content}>
        {help.map(([question, answer]) => (
          <View key={question} style={styles.card}>
            <View style={styles.question}>
              <Feather name="help-circle" color={colors.brand} size={16} />
              <Text style={styles.q}>{question}</Text>
            </View>
            <Text style={styles.a}>{answer}</Text>
          </View>
        ))}
        <View style={styles.note}>
          <Feather name="message-circle" size={15} color={colors.brand} />
          <Text style={styles.noteText}>
            Support contact will be available when SILM connects to its service.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const useStyles = createThemedStyles((colors) => ({
  safe: { flex: 1, backgroundColor: colors.canvas },
  content: { padding: 20, paddingTop: 18 },
  card: { padding: 15, borderRadius: radius.md, backgroundColor: colors.surface, marginBottom: 9 },
  question: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  q: { color: colors.ink, fontSize: 11, fontWeight: '600', flex: 1 },
  a: { color: colors.secondary, fontSize: 10, lineHeight: 16, marginTop: 9, marginLeft: 24 },
  note: {
    backgroundColor: colors.brandSoft,
    borderRadius: radius.md,
    padding: 13,
    flexDirection: 'row',
    gap: 9,
    marginTop: 12,
  },
  noteText: { color: colors.brandDeep, fontSize: 10, lineHeight: 15, flex: 1 },
}));
