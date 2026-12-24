import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader } from '../src/components/ui/ScreenHeader';
import { useSocialStore } from '../src/store/useSocialStore';
import { useColors, createThemedStyles, radius } from '../src/theme/tokens';

export default function SavedPostsScreen() {
  const colors = useColors();
  const styles = useStyles();
  const posts = useSocialStore((state) => state.posts);
  const savedIds = useSocialStore((state) => state.savedIds);
  const saved = posts.filter((post) => savedIds.includes(post.id));
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Saved posts" subtitle="Only you can see your saved posts" back />
      <ScrollView contentContainerStyle={styles.content}>
        {saved.map((post) => (
          <Pressable
            key={post.id}
            accessibilityRole="button"
            onPress={() => router.push({ pathname: '/post/[id]', params: { id: post.id } })}
            style={styles.item}
          >
            <Image source={{ uri: post.image }} contentFit="cover" style={styles.image} />
            <View style={styles.copy}>
              <Text style={styles.author}>{post.author.name}</Text>
              <Text style={styles.caption} numberOfLines={2}>
                {post.caption}
              </Text>
            </View>
            <Feather name="bookmark" size={17} color={colors.brand} />
          </Pressable>
        ))}
        {saved.length === 0 ? (
          <View style={styles.empty}>
            <Feather name="bookmark" size={24} color={colors.brand} />
            <Text style={styles.emptyTitle}>Your saved posts live here</Text>
            <Text style={styles.emptyText}>Tap the bookmark on a post to keep it close.</Text>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}
const useStyles = createThemedStyles((colors) => ({
  safe: { flex: 1, backgroundColor: colors.canvas },
  content: { padding: 18, gap: 10 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: 9,
  },
  image: { width: 58, height: 58, borderRadius: 11 },
  copy: { flex: 1, gap: 4 },
  author: { color: colors.ink, fontSize: 11, fontWeight: '700' },
  caption: { color: colors.secondary, fontSize: 10, lineHeight: 14 },
  empty: { minHeight: 260, alignItems: 'center', justifyContent: 'center', gap: 9 },
  emptyTitle: { color: colors.ink, fontSize: 14, fontWeight: '600', marginTop: 5 },
  emptyText: { color: colors.secondary, fontSize: 11, textAlign: 'center' },
}));
