import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PrimaryButton } from '../src/components/ui/PrimaryButton';
import { useSocialStore } from '../src/store/useSocialStore';
import { useColors, createThemedStyles } from '../src/theme/tokens';

export default function OnboardingScreen() {
  const colors = useColors();
  const styles = useStyles();
  const setOnboarded = useSocialStore((state) => state.setOnboarded);
  const setGuest = useSocialStore((state) => state.setGuest);
  const start = (auth = true) => {
    if (auth) {
      setOnboarded();
      router.replace('/(auth)');
    } else {
      setGuest();
      router.replace('/(tabs)');
    }
  };
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1400&q=90',
            }}
            contentFit="cover"
            transition={350}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.heroOverlay} />
          <View style={styles.heroBrand}>
            <Image
              source={require('../assets/images/logo/Silm-transparent.png')}
              contentFit="contain"
              style={styles.logo}
            />
            <Text style={styles.brand}>SILM</Text>
          </View>
          <View style={styles.heroCaption}>
            <Text style={styles.heroEyebrow}>A WORLD AT PEACE, PEOPLE CONNECTED.</Text>
            <Text style={styles.heroTitle}>Closer to the people{'\n'}and places you love.</Text>
            <View style={styles.heroRule} />
          </View>
        </View>
        <View style={styles.bottom}>
          <View style={styles.communityRow}>
            <View style={styles.miniAvatars}>
              <View style={[styles.mini, { zIndex: 3 }]}>
                <Image
                  source={{
                    uri: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=100&q=80',
                  }}
                  style={styles.miniImage}
                  contentFit="cover"
                />
              </View>
              <View style={[styles.mini, { marginLeft: -10, zIndex: 2 }]}>
                <Image
                  source={{
                    uri: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80',
                  }}
                  style={styles.miniImage}
                  contentFit="cover"
                />
              </View>
              <View style={[styles.mini, { marginLeft: -10, zIndex: 1 }]}>
                <Image
                  source={{
                    uri: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=100&q=80',
                  }}
                  style={styles.miniImage}
                  contentFit="cover"
                />
              </View>
            </View>
            <Text style={styles.communityText}>A community that feels like home</Text>
            <Feather name="arrow-up-right" size={14} color={colors.brand} />
          </View>
          <Text style={styles.intro}>
            Share everyday moments, discover familiar places, and stay close to your community.
          </Text>
          <PrimaryButton
            title="Get started"
            onPress={() => start(true)}
            style={{ marginTop: 22 }}
          />
          <Pressable onPress={() => start(false)} style={styles.skip}>
            <Text style={styles.skipText}>Explore SILM first</Text>
            <Feather name="arrow-right" size={14} color={colors.brand} />
          </Pressable>
          <Text style={styles.languageNote}>English · More languages coming soon</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const useStyles = createThemedStyles((colors) => ({
  safe: { flex: 1, backgroundColor: colors.canvas },
  hero: {
    flexGrow: 1.25,
    minHeight: 330,
    margin: 12,
    borderRadius: 29,
    overflow: 'hidden',
    backgroundColor: colors.brand,
  },
  heroOverlay: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(12,37,26,0.40)' },
  heroBrand: {
    position: 'absolute',
    top: 20,
    left: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logo: { width: 32, height: 32, borderRadius: 11 },
  brand: { color: '#FFFFFF', fontSize: 22, letterSpacing: -0.5, fontWeight: '700' },
  heroCaption: { position: 'absolute', left: 23, right: 20, bottom: 25 },
  heroEyebrow: { color: '#D9F1E2', fontSize: 9, fontWeight: '700', letterSpacing: 1.8 },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: -0.8,
    fontWeight: '600',
    marginTop: 8,
  },
  heroRule: { width: 40, height: 3, backgroundColor: '#A3D7BA', borderRadius: 2, marginTop: 15 },
  bottom: {
    flexGrow: 0.85,
    minHeight: 280,
    paddingHorizontal: 23,
    paddingTop: 13,
    paddingBottom: 11,
  },
  communityRow: { flexDirection: 'row', alignItems: 'center' },
  miniImage: { width: '100%', height: '100%', borderRadius: 11 },
  miniAvatars: { flexDirection: 'row', width: 70 },
  mini: { width: 25, height: 25, borderRadius: 13, borderWidth: 1.5, borderColor: colors.canvas },
  communityText: { color: colors.brandDeep, fontSize: 10, fontWeight: '600', flex: 1 },
  intro: { color: colors.secondary, fontSize: 13, lineHeight: 20, marginTop: 14, maxWidth: 345 },
  skip: {
    height: 47,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  skipText: { color: colors.brandDeep, fontSize: 12, fontWeight: '600' },
  languageNote: { color: colors.muted, fontSize: 9, textAlign: 'center', marginTop: 3 },
}));
