import { useMemo, useState } from 'react';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import {
  tabBarOffset,
  useTabBarScrollHandler,
} from '../../src/components/navigation/scrollVisibility';
import { tabBarBottom, tabBarHeight } from '../../src/components/navigation/metrics';
import { ScreenHeader } from '../../src/components/ui/ScreenHeader';
import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Avatar } from '../../src/components/Avatar';
import { communityUsers } from '../../src/data/feed';
import { useSocialStore } from '../../src/store/useSocialStore';
import { useColors, createThemedStyles, radius } from '../../src/theme/tokens';
import { ReelPreview } from '../../src/components/reels/ReelPreview';

export default function ExploreScreen() {
  const colors = useColors();
  const styles = useStyles();
  const insets = useSafeAreaInsets();
  const scroll = useTabBarScrollHandler();
  const [headerHeight, setHeaderHeight] = useState(52);
  const motion = useAnimatedStyle(() => ({
    transform: [{ translateY: -headerHeight * tabBarOffset.value }],
    opacity: 1 - tabBarOffset.value,
  }));
  const topics = [
    { title: 'Everyday life', icon: 'sunrise', color: colors.brandSoft },
    { title: 'Food & recipes', icon: 'coffee', color: colors.goldSoft },
    { title: 'Art & craft', icon: 'feather', color: colors.coolSoft },
    { title: 'Places to visit', icon: 'map', color: colors.errorSoft },
    { title: 'Community', icon: 'users', color: colors.brandSoft },
    { title: 'Family', icon: 'heart', color: colors.goldSoft },
  ] as const;
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('');
  const allPosts = useSocialStore((s) => s.posts);
  const hidden = useSocialStore((s) => s.hiddenPostIds);
  const posts = useMemo(() => allPosts.filter((p) => !hidden.includes(p.id)), [allPosts, hidden]);
  const reels = useSocialStore((state) => state.reels);
  const followedIds = useSocialStore((state) => state.followedIds);
  const toggleFollow = useSocialStore((state) => state.toggleFollow);
  const people = useMemo(
    () =>
      communityUsers.filter((person) =>
        `${person.name} ${person.handle} ${person.location}`
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
      ),
    [query],
  );
  const matchingPosts = useMemo(
    () =>
      posts.filter((post) =>
        `${post.caption} ${post.place} ${post.author.name}`
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
      ),
    [posts, query],
  );
  const { topicPosts, visibleReels } = useMemo(() => {
    const terms: Record<string, string[]> = {
      'Everyday life': ['morning', 'home', 'day', 'evening'],
      'Food & recipes': ['food', 'recipe', 'table', 'tea', 'family'],
      'Art & craft': ['art', 'craft', 'made', 'design'],
      'Places to visit': ['road', 'hill', 'mountain', 'valley', 'place', 'balkh', 'kabul'],
      Community: ['family', 'community', 'gathering', 'people', 'together'],
      Family: ['family', 'home', 'table', 'together'],
    };
    const selectedTerms = terms[topic] ?? [];
    const topicPosts = posts.filter((post) =>
      selectedTerms.some((term) => `${post.caption} ${post.place}`.toLowerCase().includes(term)),
    );
    const visibleReels = reels.filter((r) => {
      const text = [r.caption, r.place, r.creator.name, r.creator.handle, ...r.hashtags]
        .join(' ')
        .toLowerCase();
      return topic
        ? selectedTerms.some((t) => text.includes(t))
        : text.includes(query.trim().toLowerCase().replace(/^[@#]/, ''));
    });
    return { topicPosts, visibleReels };
  }, [posts, topic, reels, query]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={{ flex: 1, overflow: 'hidden' }}>
        <Animated.ScrollView
          onScroll={scroll}
          scrollEventThrottle={16}
          contentContainerStyle={[
            styles.content,
            {
              paddingTop: headerHeight,
              paddingBottom: tabBarHeight + tabBarBottom(insets.bottom) + 16,
            },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.search}>
            <Feather name="search" size={18} color={colors.secondary} />
            <TextInput
              value={query}
              onChangeText={(value) => {
                setQuery(value);
                setTopic('');
              }}
              placeholder="People, places, stories and reels"
              placeholderTextColor={colors.muted}
              style={styles.input}
              returnKeyType="search"
              accessibilityLabel="Search people, posts and reels"
            />
            {query.length > 0 && (
              <Pressable onPress={() => setQuery('')} accessibilityLabel="Clear search">
                <Feather name="x-circle" size={16} color={colors.muted} />
              </Pressable>
            )}
          </View>
          {(visibleReels.length > 0 || (!query && !topic)) && (
            <>
              <View style={styles.reelHeading}>
                <View>
                  <Text style={styles.section}>Reels from the community</Text>
                  <Text style={styles.reelSub}>Short moments, close to home</Text>
                </View>
                <Feather name="play-circle" color={colors.brand} size={21} />
              </View>
              <View style={styles.reelGrid}>
                {visibleReels.map((reel) => (
                  <ReelPreview
                    key={reel.id}
                    reel={reel}
                    onPress={() =>
                      router.push({ pathname: '/reels/[id]', params: { id: reel.id } })
                    }
                  />
                ))}
                {visibleReels.length === 0 && (
                  <Pressable
                    onPress={() => router.navigate('/(tabs)/create')}
                    style={styles.emptyReels}
                  >
                    <Feather name="video" color={colors.brand} size={19} />
                    <Text style={styles.emptyReelsText}>No Reels yet. Share the first one.</Text>
                  </Pressable>
                )}
              </View>
            </>
          )}
          {query ? (
            <>
              <Text style={styles.section}>People</Text>
              {people.map((person) => (
                <View key={person.id} style={styles.person}>
                  <Pressable
                    onPress={() =>
                      router.push({ pathname: '/user/[id]', params: { id: person.id } })
                    }
                  >
                    <Avatar uri={person.avatar} size={45} />
                  </Pressable>
                  <Pressable
                    onPress={() =>
                      router.push({ pathname: '/user/[id]', params: { id: person.id } })
                    }
                    style={{ flex: 1, marginLeft: 11 }}
                  >
                    <Text style={styles.name}>{person.name}</Text>
                    <Text style={styles.handle}>
                      @{person.handle} · {person.location}
                    </Text>
                  </Pressable>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => toggleFollow(person.id)}
                    style={[styles.follow, followedIds.includes(person.id) && styles.following]}
                  >
                    <Text
                      style={[
                        styles.followText,
                        followedIds.includes(person.id) && styles.followingText,
                      ]}
                    >
                      {followedIds.includes(person.id) ? 'Following' : 'Follow'}
                    </Text>
                  </Pressable>
                </View>
              ))}
              <Text style={[styles.section, { marginTop: 23 }]}>Posts</Text>
              {matchingPosts.map((post) => (
                <Pressable
                  key={post.id}
                  onPress={() => router.push({ pathname: '/post/[id]', params: { id: post.id } })}
                  style={styles.resultPost}
                >
                  <View style={styles.resultImageFrame}>
                    <Image
                      source={{ uri: post.image }}
                      contentFit="cover"
                      style={StyleSheet.absoluteFill}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text numberOfLines={1} style={styles.resultTitle}>
                      {post.author.name}
                    </Text>
                    <Text numberOfLines={2} style={styles.resultCopy}>
                      {post.caption}
                    </Text>
                    <Text style={styles.resultMeta}>
                      {post.place ? post.place + ' \u00b7 ' : ''}
                      {post.likes} likes
                    </Text>
                  </View>
                  <Feather name="arrow-up-right" color={colors.brand} size={16} />
                </Pressable>
              ))}
              {people.length === 0 && matchingPosts.length === 0 && visibleReels.length === 0 && (
                <View style={styles.empty}>
                  <Feather name="search" color={colors.brand} size={21} />
                  <Text style={styles.emptyText}>
                    Nothing found yet. Try a name, place, or another word.
                  </Text>
                </View>
              )}
            </>
          ) : topic ? (
            <>
              <Pressable onPress={() => setTopic('')} style={styles.backToTopics}>
                <Feather name="arrow-left" size={14} color={colors.brand} />
                <Text style={styles.backText}>All interests</Text>
              </Pressable>
              <Text style={styles.section}>{topic}</Text>
              <Text style={styles.intro}>A few moments from people around the community.</Text>
              <View style={styles.topicPosts}>
                {topicPosts.map((post) => (
                  <Pressable
                    key={post.id}
                    onPress={() => router.push({ pathname: '/post/[id]', params: { id: post.id } })}
                    style={styles.topicPost}
                  >
                    <Image
                      source={{ uri: post.image }}
                      contentFit="cover"
                      style={styles.topicImage}
                    />
                    <Text numberOfLines={1} style={styles.topicPostName}>
                      {post.author.name}
                    </Text>
                    <Text numberOfLines={2} style={styles.topicPostCaption}>
                      {post.caption}
                    </Text>
                  </Pressable>
                ))}
                {topicPosts.length === 0 && (
                  <View style={styles.topicEmpty}>
                    <Feather name="sun" color={colors.brand} size={18} />
                    <Text style={styles.topicEmptyText}>
                      New community posts for this interest will appear here.
                    </Text>
                  </View>
                )}
              </View>
            </>
          ) : (
            <>
              <View style={styles.sectionRow}>
                <Text style={styles.section}>Made for your community</Text>
                <View style={styles.spark}>
                  <Feather name="sun" color={colors.gold} size={15} />
                </View>
              </View>
              <Text style={styles.intro}>
                Find stories, places, and conversations from across the community.
              </Text>
              <Text style={[styles.section, { marginTop: 27, marginBottom: 12 }]}>
                Explore by interest
              </Text>
              <View style={styles.topicGrid}>
                {topics.map((item) => (
                  <Pressable
                    key={item.title}
                    onPress={() => setTopic(item.title)}
                    style={[styles.topic, { backgroundColor: item.color }]}
                  >
                    <View style={styles.topicMark}>
                      <Feather name={item.icon} size={16} color={colors.brand} />
                    </View>
                    <Text style={styles.topicTitle}>{item.title}</Text>
                    <Text style={styles.topicHint}>Discover stories ›</Text>
                  </Pressable>
                ))}
              </View>
              <Text style={[styles.section, { marginTop: 27, marginBottom: 10 }]}>
                People to meet
              </Text>
              {communityUsers.slice(0, 4).map((person) => (
                <View key={person.id} style={styles.person}>
                  <Pressable
                    onPress={() =>
                      router.push({ pathname: '/user/[id]', params: { id: person.id } })
                    }
                  >
                    <Avatar uri={person.avatar} size={45} />
                  </Pressable>
                  <Pressable
                    onPress={() =>
                      router.push({ pathname: '/user/[id]', params: { id: person.id } })
                    }
                    style={{ flex: 1, marginLeft: 11 }}
                  >
                    <Text style={styles.name}>{person.name}</Text>
                    <Text style={styles.handle}>
                      @{person.handle} · {person.location}
                    </Text>
                  </Pressable>
                  <Pressable
                    onPress={() => toggleFollow(person.id)}
                    style={[styles.follow, followedIds.includes(person.id) && styles.following]}
                  >
                    <Text
                      style={[
                        styles.followText,
                        followedIds.includes(person.id) && styles.followingText,
                      ]}
                    >
                      {followedIds.includes(person.id) ? 'Following' : 'Follow'}
                    </Text>
                  </Pressable>
                </View>
              ))}
              <View style={styles.note}>
                <Feather name="map-pin" size={17} color={colors.brand} />
                <Text style={styles.noteText}>
                  A closer connection to the people and places that feel like home.
                </Text>
              </View>
            </>
          )}
          <View style={{ height: 90 }} />
        </Animated.ScrollView>
        <Animated.View
          onLayout={(event) => setHeaderHeight(event.nativeEvent.layout.height)}
          style={[
            { position: 'absolute', top: 0, left: 0, right: 0, backgroundColor: colors.canvas },
            motion,
          ]}
        >
          <ScreenHeader title="Explore" back />
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

const useStyles = createThemedStyles((colors) => ({
  safe: { flex: 1, backgroundColor: colors.canvas },
  content: { paddingHorizontal: 21, paddingTop: 0, paddingBottom: 36 },
  search: {
    minHeight: 47,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    marginTop: 17,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
    gap: 9,
  },
  input: { flex: 1, color: colors.ink, fontSize: 12, paddingVertical: 0 },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 28,
  },
  section: { color: colors.ink, fontSize: 16, fontWeight: '600', letterSpacing: -0.25 },
  reelHeading: {
    marginTop: 23,
    marginBottom: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  reelSub: { color: colors.secondary, fontSize: 10, marginTop: 4 },
  reelGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 8 },
  emptyReels: {
    width: '100%',
    minHeight: 80,
    backgroundColor: colors.surface,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  emptyReelsText: { color: colors.brandDeep, fontSize: 10, fontWeight: '600' },
  spark: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: colors.goldSoft,
  },
  intro: { color: colors.secondary, fontSize: 12, lineHeight: 18, marginTop: 6, maxWidth: 300 },
  topicGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 10,
  },
  topic: {
    width: '48.5%',
    height: 108,
    borderRadius: radius.md,
    padding: 12,
    justifyContent: 'space-between',
  },
  topicMark: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: colors.glass,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topicTitle: { color: colors.ink, fontSize: 12, fontWeight: '600' },
  topicHint: { color: colors.secondary, fontSize: 9 },
  person: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    marginTop: 8,
    padding: 9,
    borderRadius: radius.md,
  },
  name: { color: colors.ink, fontSize: 12, fontWeight: '600' },
  handle: { color: colors.muted, fontSize: 10, marginTop: 3 },
  follow: {
    minWidth: 72,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: colors.brand,
  },
  followText: { color: 'white', fontSize: 10, fontWeight: '600', textAlign: 'center' },
  following: { backgroundColor: colors.brandSoft },
  followingText: { color: colors.brandDeep },
  note: {
    marginTop: 19,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  noteText: { color: colors.secondary, fontSize: 10, lineHeight: 15, flex: 1 },
  resultPost: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: 9,
    marginTop: 8,
  },
  resultImageFrame: {
    width: 54,
    height: 58,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: colors.brandSoft,
  },
  resultTitle: { color: colors.ink, fontSize: 11, fontWeight: '600' },
  resultCopy: { color: colors.secondary, fontSize: 9, lineHeight: 13, marginTop: 3 },
  resultMeta: { color: colors.muted, fontSize: 8, marginTop: 3 },
  empty: {
    alignItems: 'center',
    padding: 24,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    marginTop: 15,
  },
  emptyText: {
    color: colors.secondary,
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 16,
    marginTop: 9,
  },
  backToTopics: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 22,
    marginBottom: 11,
  },
  backText: { color: colors.brand, fontSize: 10, fontWeight: '600' },
  topicPosts: { flexDirection: 'row', flexWrap: 'wrap', gap: 9, marginTop: 15 },
  topicEmpty: {
    width: '100%',
    minHeight: 92,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 20,
    backgroundColor: colors.surface,
    borderRadius: 13,
  },
  topicEmptyText: { color: colors.secondary, fontSize: 10, textAlign: 'center', lineHeight: 15 },
  topicPost: {
    width: '48.5%',
    backgroundColor: colors.surface,
    borderRadius: 13,
    overflow: 'hidden',
    paddingBottom: 10,
  },
  topicImage: { width: '100%', height: 125 },
  topicPostName: {
    color: colors.ink,
    fontSize: 10,
    fontWeight: '600',
    marginHorizontal: 9,
    marginTop: 8,
  },
  topicPostCaption: {
    color: colors.secondary,
    fontSize: 9,
    lineHeight: 13,
    marginHorizontal: 9,
    marginTop: 4,
  },
}));
