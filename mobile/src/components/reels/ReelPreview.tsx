import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { CommunityReel } from '../../types/reel';
import { createThemedStyles } from '../../theme/tokens';

export function ReelPreview({
  reel,
  compact = false,
  onPress,
}: {
  reel: CommunityReel;
  compact?: boolean;
  onPress: () => void;
}) {
  const styles = useStyles();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Play reel by ${reel.creator.name}`}
      onPress={onPress}
      style={[styles.card, compact ? styles.compact : styles.tile]}
    >
      <Image
        source={{ uri: reel.thumbnailUri }}
        contentFit="cover"
        transition={180}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.shade} />
      <View style={styles.play}>
        <Feather name="play" size={13} color="#FFF" fill="#FFF" />
      </View>
      <View style={styles.meta}>
        <Text numberOfLines={1} style={styles.name}>
          @{reel.creator.handle}
        </Text>
        <Text style={styles.views}>{reel.views.toLocaleString()} views</Text>
      </View>
    </Pressable>
  );
}

const useStyles = createThemedStyles((colors) => ({
  card: { overflow: 'hidden', backgroundColor: colors.brandSoft, position: 'relative' },
  compact: { width: 126, height: 174, borderRadius: 16 },
  tile: { width: '31.5%', aspectRatio: 0.68, borderRadius: 12 },
  shade: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(0,0,0,0.18)' },
  play: {
    position: 'absolute',
    top: 9,
    right: 9,
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  meta: { position: 'absolute', left: 9, right: 6, bottom: 9, gap: 3 },
  name: { color: '#FFF', fontSize: 9, fontWeight: '700' },
  views: { color: 'rgba(255,255,255,0.9)', fontSize: 8 },
}));
