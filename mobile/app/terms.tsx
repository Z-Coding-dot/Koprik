import { ScrollView, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader } from '../src/components/ui/ScreenHeader';
import { createThemedStyles } from '../src/theme/tokens';

export default function TermsScreen() {
  const styles = useStyles();
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Terms" back />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>SILM preview terms</Text>
        <Text style={styles.copy}>
          SILM is currently a local frontend preview. Account creation, posts, messages, and social
          actions are stored on this device and are not sent to a server. Use respectful language,
          share only content you have permission to use, and do not rely on this preview for private
          or secure communication.
        </Text>
        <Text style={styles.copy}>
          These preview terms describe the current experience and do not replace the final service
          terms that SILM will publish before a production launch.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
const useStyles = createThemedStyles((colors) => ({
  safe: { flex: 1, backgroundColor: colors.canvas },
  content: { padding: 22, gap: 13 },
  title: { color: colors.ink, fontSize: 20, fontWeight: '700' },
  copy: { color: colors.secondary, fontSize: 12, lineHeight: 19 },
}));
