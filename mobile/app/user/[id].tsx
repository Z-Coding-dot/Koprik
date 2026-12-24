import { useMemo } from 'react';
import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { ImageStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Avatar } from '../../src/components/Avatar';
import { communityUsers } from '../../src/data/feed';
import { useSocialStore } from '../../src/store/useSocialStore';
import { useColors, createThemedStyles, radius } from '../../src/theme/tokens';

export default function UserProfileScreen() {
  const colors = useColors();
  const styles = useStyles();
  const { id } = useLocalSearchParams<{ id: string }>();
  const person = communityUsers.find((user) => user.id === id) ?? communityUsers[0];
  const followedIds = useSocialStore((state) => state.followedIds);
  const toggleFollow = useSocialStore((state) => state.toggleFollow);
  const allPosts = useSocialStore((state) => state.posts);
  const posts = useMemo(
    () => allPosts.filter((post) => post.author.id === person.id),
    [allPosts, person.id],
  );
  const following = followedIds.includes(person.id);
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.back}>
          <Feather name="arrow-left" size={19} color={colors.ink} />
        </Pressable>
        <Text style={styles.headerName}>{person.handle}</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Message ${person.name}`}
          onPress={() => router.push({ pathname: '/messages/[id]', params: { id: person.id } })}
          style={styles.back}
        >
          <Feather name="message-circle" size={17} color={colors.ink} />
        </Pressable>
      </View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.cover}>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1100&q=85',
            }}
            contentFit="cover"
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.coverOverlay} />
        </View>
        <View style={styles.personTop}>
          <Avatar uri={person.avatar} size={79} />
          <View style={styles.stats}>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>{posts.length || 12}</Text>
              <Text style={styles.statLabel}>posts</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>842</Text>
              <Text style={styles.statLabel}>followers</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>301</Text>
              <Text style={styles.statLabel}>following</Text>
            </View>
          </View>
        </View>
        <Text style={styles.name}>{person.name}</Text>
        <Text style={styles.handle}>@{person.handle}</Text>
        <Text style={styles.bio}>
          Finding beauty in everyday moments and sharing them with the people around me. 🌿
        </Text>
        <View style={styles.place}>
          <Feather name="map-pin" size={12} color={colors.brand} />
          <Text style={styles.placeText}>{person.location}, Afghanistan</Text>
        </View>
        <View style={styles.actions}>
          <Pressable
            onPress={() => toggleFollow(person.id)}
            style={[styles.follow, following && styles.following]}
          >
            <Text style={[styles.followText, following && styles.followingText]}>
              {following ? 'Following' : 'Follow'}
            </Text>
          </Pressable>
          <Pressable
            onPress={() => router.push({ pathname: '/messages/[id]', params: { id: person.id } })}
            style={styles.message}
          >
            <Feather name="message-circle" size={14} color={colors.ink} />
            <Text style={styles.messageText}>Message</Text>
          </Pressable>
          <Pressable onPress={() => router.push('/settings')} style={styles.more}>
            <Feather name="more-horizontal" size={18} color={colors.ink} />
          </Pressable>
        </View>
        <Text style={styles.section}>Photos</Text>
        <View style={styles.grid}>
          {(posts.length ? posts : []).map((post) => (
            <Pressable
              key={post.id}
              onPress={() => router.push({ pathname: '/post/[id]', params: { id: post.id } })}
              style={styles.tile}
            >
              <Image
                source={{ uri: post.image }}
                contentFit="cover"
                style={styles.tileImage as ImageStyle}
              />
            </Pressable>
          ))}
        </View>
        {posts.length === 0 && (
          <View style={styles.empty}>
            <Feather name="image" color={colors.brand} size={20} />
            <Text style={styles.emptyText}>Their shared moments will appear here.</Text>
          </View>
        )}
        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const useStyles = createThemedStyles((colors) => ({
  safe: { flex: 1, backgroundColor: colors.canvas },
  header: {
    height: 51,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  back: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  headerName: { color: colors.ink, fontSize: 13, fontWeight: '600' },
  content: { paddingHorizontal: 17, paddingBottom: 25 },
  cover: {
    height: 128,
    borderRadius: radius.lg,
    overflow: 'hidden',
    marginTop: 4,
    backgroundColor: colors.brandSoft,
  },
  coverOverlay: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(15,40,28,0.14)' },
  personTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: -25,
    paddingHorizontal: 10,
  },
  stats: { flexDirection: 'row', gap: 18, marginTop: 30 },
  stat: { alignItems: 'center' },
  statNumber: { color: colors.ink, fontSize: 13, fontWeight: '700' },
  statLabel: { color: colors.muted, fontSize: 8, marginTop: 2 },
  name: { color: colors.ink, fontSize: 19, fontWeight: '700', marginTop: 10 },
  handle: { color: colors.muted, fontSize: 10, marginTop: 2 },
  bio: { color: colors.secondary, fontSize: 11, lineHeight: 17, marginTop: 10, maxWidth: 320 },
  place: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 7 },
  placeText: { color: colors.secondary, fontSize: 9 },
  actions: { flexDirection: 'row', gap: 8, marginTop: 15 },
  follow: {
    flex: 1,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11,
    backgroundColor: colors.brand,
  },
  followText: { color: '#FFFFFF', fontSize: 10, fontWeight: '600' },
  following: { backgroundColor: colors.brandSoft },
  followingText: { color: colors.brandDeep },
  message: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: 11,
    backgroundColor: colors.surface,
  },
  messageText: { color: colors.ink, fontSize: 10, fontWeight: '600' },
  more: {
    width: 39,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderRadius: 11,
  },
  section: { color: colors.ink, fontSize: 13, fontWeight: '600', marginTop: 24, marginBottom: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 5 },
  tile: {
    width: '32.3%',
    aspectRatio: 0.85,
    borderRadius: 9,
    overflow: 'hidden',
    backgroundColor: colors.brandSoft,
  },
  tileImage: { width: '100%', height: '100%' },
  empty: { minHeight: 90, alignItems: 'center', justifyContent: 'center', gap: 8 },
  emptyText: { color: colors.secondary, fontSize: 10 },
}));
