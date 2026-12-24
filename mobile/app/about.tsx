import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader } from '../src/components/ui/ScreenHeader';
import { useColors, createThemedStyles, radius } from '../src/theme/tokens';

export default function AboutScreen() {
  const colors = useColors();
  const styles = useStyles();
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="About SILM" back />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.brandCard}>
          <Image
            source={require('../assets/images/logo/Silm-transparent.png')}
            contentFit="contain"
            style={styles.logo}
          />
          <Text style={styles.brand}>SILM</Text>
          <Text style={styles.eyebrow}>A WORLD AT PEACE, PEOPLE CONNECTED.</Text>
        </View>
        <Text style={styles.title}>Connected around the world.</Text>
        <Text style={styles.body}>
          SILM brings people around the world together. Share everyday moments, discover new places,
          and stay close to the people who matter to you.
        </Text>
        <View style={styles.mission}>
          <Feather name="heart" size={18} color={colors.brand} />
          <View style={{ flex: 1 }}>
            <Text style={styles.missionTitle}>Built around community</Text>
            <Text style={styles.missionBody}>
              Made with care for the connections that bring us together.
            </Text>
          </View>
        </View>
        <Text style={styles.version}>Version 1.0.0 · English preview</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const useStyles = createThemedStyles((colors) => ({
  safe: { flex: 1, backgroundColor: colors.canvas },
  content: { padding: 22 },
  brandCard: {
    minHeight: 170,
    borderRadius: 24,
    backgroundColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
  },
  logo: { width: 64, height: 64, backgroundColor: '#FFFFFF', borderRadius: 17 },
  brand: { color: '#FFFFFF', fontSize: 22, fontWeight: '700', marginTop: 8 },
  eyebrow: { color: '#D8EFE0', fontSize: 8, letterSpacing: 1.7, fontWeight: '700', marginTop: 5 },
  title: { color: colors.ink, fontSize: 23, fontWeight: '700', letterSpacing: -0.6, marginTop: 24 },
  body: { color: colors.secondary, fontSize: 12, lineHeight: 19, marginTop: 8 },
  mission: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 22,
  },
  missionTitle: { color: colors.ink, fontSize: 11, fontWeight: '600' },
  missionBody: { color: colors.secondary, fontSize: 10, lineHeight: 15, marginTop: 3 },
  version: { color: colors.muted, fontSize: 9, textAlign: 'center', marginTop: 30 },
}));
