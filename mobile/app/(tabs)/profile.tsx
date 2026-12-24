import { useState } from 'react';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Avatar } from '../../src/components/Avatar';
import { ScreenHeader } from '../../src/components/ui/ScreenHeader';
import { useSocialStore } from '../../src/store/useSocialStore';
import { useColors, createThemedStyles, radius } from '../../src/theme/tokens';

export default function ProfileScreen() {
  const colors = useColors();
  const styles = useStyles();
  const [tab, setTab] = useState<'Posts' | 'Saved' | 'Reposts'>('Posts');
  const name = useSocialStore((state) => state.displayName);
  const bio = useSocialStore((state) => state.bio);
  const avatarUri = useSocialStore((state) => state.avatarUri);
  const posts = useSocialStore((state) => state.posts);
  const savedIds = useSocialStore((state) => state.savedIds);
  const followedIds = useSocialStore((state) => state.followedIds);
  const username = useSocialStore((state) => state.username);
  const repostIds = useSocialStore((s) => s.repostedReelIds);
  const reels = useSocialStore((s) => s.reels);
  const reposts = reels.filter((r) => repostIds.includes(r.id));
  const ownPosts = posts.filter((post) => post.author.id === 'you');
  const shownPosts =
    tab === 'Saved' ? posts.filter((post) => savedIds.includes(post.id)) : ownPosts;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.top}>
        <ScreenHeader title="Your profile" style={{ flex: 1, minWidth: 0 }} />
        <Pressable
          accessibilityLabel="Settings"
          onPress={() => router.push('/settings')}
          style={styles.settings}
        >
          <Feather name="settings" size={19} color={colors.ink} />
        </Pressable>
      </View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.cover}>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1100&q=85',
            }}
            style={StyleSheet.absoluteFill}
            resizeMode="cover"
          />
          <View style={styles.coverWash} />
          <Text style={styles.coverLabel}>MAZAR-I-SHARIF · AFGHANISTAN</Text>
        </View>
        <View style={styles.profileHead}>
          <View style={styles.avatarFrame}>
            <Avatar uri={avatarUri} size={88} />
          </View>
          <View style={styles.headActions}>
            <Pressable onPress={() => router.push('/profile/edit')} style={styles.edit}>
              <Feather name="edit-2" color={colors.brandDeep} size={14} />
              <Text style={styles.editText}>Edit profile</Text>
            </Pressable>
            <Pressable onPress={() => router.push('/settings')} style={styles.more}>
              <Feather name="more-horizontal" color={colors.ink} size={18} />
            </Pressable>
          </View>
        </View>
        <View style={styles.identity}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.handle}>@{username}</Text>
          <Text style={styles.bio}>{bio}</Text>
          <View style={styles.location}>
            <Feather name="map-pin" size={12} color={colors.brand} />
            <Text style={styles.locationText}>Mazar-i-Sharif, Afghanistan</Text>
          </View>
        </View>
        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{ownPosts.length}</Text>
            <Text style={styles.statLabel}>Posts</Text>
          </View>
          <View style={styles.statLine} />
          <View style={styles.stat}>
            <Text style={styles.statValue}>1.2k</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>
          <View style={styles.statLine} />
          <View style={styles.stat}>
            <Text style={styles.statValue}>{followedIds.length}</Text>
            <Text style={styles.statLabel}>Following</Text>
          </View>
        </View>
        <View style={styles.tabs}>
          {(['Posts', 'Saved', 'Reposts'] as const).map((item) => (
            <Pressable
              key={item}
              onPress={() => setTab(item)}
              style={[styles.tab, tab === item && styles.tabActive]}
            >
              <Feather
                name={item === 'Posts' ? 'grid' : item === 'Reposts' ? 'repeat' : 'bookmark'}
                color={tab === item ? colors.brand : colors.muted}
                size={15}
              />
              <Text style={[styles.tabText, tab === item && styles.tabTextActive]}>{item}</Text>
            </Pressable>
          ))}
        </View>
        {tab === 'Reposts' ? (
          <View style={styles.grid}>
            {reposts.map((reel) => (
              <Pressable
                key={reel.id}
                accessibilityLabel={'Play repost by ' + reel.creator.name}
                style={styles.gridItem}
                onPress={() => router.push({ pathname: '/reels/[id]', params: { id: reel.id } })}
              >
                <Image
                  source={{ uri: reel.thumbnailUri }}
                  style={styles.gridImage}
                  resizeMode="cover"
                />
                <View style={styles.gridMeta}>
                  <Feather name="repeat" size={16} color="#fff" />
                </View>
              </Pressable>
            ))}
            {!reposts.length && (
              <Text style={styles.emptyText}>Reels you repost will appear here.</Text>
            )}
          </View>
        ) : shownPosts.length ? (
          <View style={styles.grid}>
            {shownPosts.map((post) => (
              <Pressable
                key={post.id}
                onPress={() => router.push({ pathname: '/post/[id]', params: { id: post.id } })}
                style={styles.gridItem}
              >
                <Image source={{ uri: post.image }} style={styles.gridImage} resizeMode="cover" />
                <View style={styles.gridMeta}>
                  <Feather name="heart" size={12} color="#FFFFFF" />
                  <Text style={styles.gridLikes}>{post.likes}</Text>
                </View>
              </Pressable>
            ))}
          </View>
        ) : (
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Feather
                name={tab === 'Saved' ? 'bookmark' : 'image'}
                size={21}
                color={colors.brand}
              />
            </View>
            <Text style={styles.emptyTitle}>
              {tab === 'Saved' ? 'Nothing saved just yet' : 'Your first post is waiting'}
            </Text>
            <Text style={styles.emptyText}>
              {tab === 'Saved'
                ? 'Bookmark the moments you want to keep close.'
                : 'Share a small moment with your community.'}
            </Text>
            {tab === 'Posts' && (
              <Pressable onPress={() => router.navigate('/(tabs)/create')}>
                <Text style={styles.emptyLink}>Create a post</Text>
              </Pressable>
            )}
          </View>
        )}
        <View style={{ height: 95 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const useStyles = createThemedStyles((colors) => ({
  safe: { flex: 1, backgroundColor: colors.canvas },
  top: { flexDirection: 'row', alignItems: 'center', paddingRight: 12 },
  settings: {
    marginLeft: 'auto',
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 19,
    backgroundColor: colors.surface,
  },
  content: { paddingBottom: 20 },
  cover: {
    height: 130,
    marginHorizontal: 13,
    marginTop: 6,
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.brandSoft,
    justifyContent: 'flex-end',
    padding: 13,
  },
  coverWash: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(16,42,29,0.18)' },
  coverLabel: { color: '#FFFFFF', fontSize: 8, letterSpacing: 1.4, fontWeight: '700' },
  profileHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginTop: -27,
    paddingHorizontal: 24,
  },
  avatarFrame: { padding: 4, borderRadius: 49, backgroundColor: colors.canvas },
  headActions: { flexDirection: 'row', gap: 8, marginTop: 37 },
  edit: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.brandSoft,
    paddingHorizontal: 12,
    height: 33,
    borderRadius: 11,
  },
  editText: { color: colors.brandDeep, fontSize: 10, fontWeight: '600' },
  more: {
    width: 34,
    height: 33,
    borderRadius: 11,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  identity: { paddingHorizontal: 24, marginTop: 4 },
  name: { color: colors.ink, fontSize: 21, fontWeight: '700', letterSpacing: -0.5 },
  handle: { color: colors.muted, fontSize: 11, marginTop: 2 },
  bio: { color: colors.secondary, fontSize: 11, lineHeight: 17, marginTop: 10, maxWidth: 310 },
  location: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 8 },
  locationText: { color: colors.secondary, fontSize: 10 },
  stats: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginHorizontal: 18,
    marginTop: 18,
    paddingVertical: 13,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  stat: { alignItems: 'center', flex: 1 },
  statValue: { color: colors.ink, fontSize: 15, fontWeight: '700' },
  statLabel: { color: colors.muted, fontSize: 9, marginTop: 3 },
  statLine: { width: 1, height: 24, backgroundColor: colors.line },
  tabs: {
    flexDirection: 'row',
    gap: 6,
    marginHorizontal: 20,
    marginTop: 18,
    borderBottomWidth: 1,
    borderColor: colors.line,
  },
  tab: {
    height: 39,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingHorizontal: 15,
    borderBottomWidth: 2,
    borderColor: 'transparent',
  },
  tabActive: { borderColor: colors.brand },
  tabText: { color: colors.muted, fontSize: 10, fontWeight: '500' },
  tabTextActive: { color: colors.brandDeep, fontWeight: '700' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 4, paddingHorizontal: 13, paddingTop: 10 },
  gridItem: {
    width: '32.4%',
    aspectRatio: 0.85,
    borderRadius: 9,
    overflow: 'hidden',
    backgroundColor: colors.brandSoft,
  },
  gridImage: { width: '100%', height: '100%' },
  gridMeta: {
    position: 'absolute',
    left: 7,
    bottom: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  gridLikes: { color: '#FFFFFF', fontSize: 9, fontWeight: '600' },
  empty: { alignItems: 'center', paddingVertical: 42, paddingHorizontal: 30 },
  emptyIcon: {
    width: 47,
    height: 47,
    borderRadius: 17,
    backgroundColor: colors.brandSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: { color: colors.ink, fontSize: 13, fontWeight: '600', marginTop: 12 },
  emptyText: { color: colors.secondary, fontSize: 10, marginTop: 5, textAlign: 'center' },
  emptyLink: { color: colors.brand, fontSize: 10, fontWeight: '600', marginTop: 11 },
}));
