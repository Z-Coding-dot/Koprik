import { tabBarOffset, useTabBarScrollHandler } from '../navigation/scrollVisibility';
import { PostOptions } from '../PostOptions';
import { ReelControls } from './ReelControls';
import { CommentHeart } from '../CommentHeart';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  AppState,
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useEvent } from 'expo';
import { BlurTargetView, BlurView } from 'expo-blur';
import { VideoView, useVideoPlayer } from 'expo-video';
import { Feather, Ionicons } from '@expo/vector-icons';
import { router, useIsFocused } from 'expo-router';
import { tabBarHeight, tabBarBottom } from '../navigation/metrics';
import * as Haptics from 'expo-haptics';
import { PlaybackProgress } from '../PlaybackProgress';
import Animated, {
  Easing,
  useAnimatedScrollHandler,
  useComposedEventHandler,
  type SharedValue,
  withTiming,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from 'react-native-reanimated';
import { useSocialStore } from '../../store/useSocialStore';
import type { CommunityReel } from '../../types/reel';
import { useColors, createThemedStyles } from '../../theme/tokens';
import { Avatar } from '../Avatar';

function setRate(player: import('expo-video').VideoPlayer, rate: number) {
  player.playbackRate = rate;
}
function ReelSlide({
  inTab,
  reel,
  index,
  height,
  pageOffset,
  dragStart,
  active,
  muted,
  liked,
  saved,
  following,
  comments,
  newCommentCount,
  onLike,
  onSave,
  onComment,
  onFollow,
  onToggleMute,
  onDismiss,
}: {
  inTab: boolean;
  reel: CommunityReel;
  index: number;
  height: number;
  pageOffset: SharedValue<number>;
  dragStart: SharedValue<number>;
  active: boolean;
  muted: boolean;
  liked: boolean;
  saved: boolean;
  following: boolean;
  comments: string[];
  newCommentCount: number;
  onLike: () => void;
  onSave: () => void;
  onComment: (message: string) => void;
  onFollow: () => void;
  onToggleMute: () => void;
  onDismiss: () => void;
}) {
  const colors = useColors();
  const styles = useStyles();
  const blurTarget = useRef<React.ComponentRef<typeof View>>(null);
  const blurStyle = useAnimatedStyle(() => {
    const distance = Math.abs(pageOffset.value - index);
    return {
      opacity: dragStart.value === index && distance < 1 ? Math.min(0.9, distance * 1.8) : 0,
    };
  });
  const insets = useSafeAreaInsets();
  const headerMotion = useAnimatedStyle(() => ({
    opacity: 1 - tabBarOffset.value,
    transform: [{ translateY: -72 * tabBarOffset.value }],
  }));
  const lowerMotion = useAnimatedStyle(() => ({
    transform: [{ translateY: tabBarHeight * tabBarOffset.value }],
  }));
  const bottom = inTab ? tabBarHeight + tabBarBottom(insets.bottom) : insets.bottom;
  const player = useVideoPlayer(reel.videoUri, (instance) => {
    instance.loop = true;
    instance.muted = muted;
    instance.timeUpdateEventInterval = 0.1;
  });
  const { status } = useEvent(player, 'statusChange', { status: player.status });
  const { isPlaying: playing } = useEvent(player, 'playingChange', { isPlaying: player.playing });
  const buffering = status === 'loading' || status === 'idle';
  const playbackError = status === 'error';
  const reposted = useSocialStore((s) => s.repostedReelIds.includes(reel.id));
  const repost = useSocialStore((s) => s.toggleRepost);
  const likeScale = useSharedValue(1);
  const paused = useSharedValue(false);
  const [hint, setHint] = useState('');

  const togglePlayback = () => {
    if (!active) return;
    paused.set(player.playing);
    if (paused.get()) player.pause();
    else player.play();
  };
  const likeVideo = () => {
    if (!liked) onLike();
    Haptics.selectionAsync();
    likeScale.set(withSequence(withSpring(1.6), withSpring(1)));
  };
  const startHold = (left: boolean) => {
    if (left) {
      player.seekBy(-10);
      setHint('-10 s');
    } else {
      setRate(player, 2);
      player.play();
      setHint('2x');
    }
  };
  const endHold = () => {
    setRate(player, 1);
    if (paused.get() || !active) player.pause();
    setHint('');
  };
  const progress = useSharedValue(0);
  const [optionsOpen, setOptionsOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const description = reel.place ? reel.place + ' \u00b7 ' + reel.caption : reel.caption;
  const longCaption = description.length > 90 || description.includes('\n');
  const toggleDescription = () => setExpanded((value) => !value);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [draft, setDraft] = useState('');

  const likeStyle = useAnimatedStyle(() => ({ transform: [{ scale: likeScale.value }] }));

  useEffect(() => {
    // Synchronize a native player property with its React control state.
    // eslint-disable-next-line react-hooks/immutability
    player.muted = muted;
  }, [muted, player]);
  useEffect(() => {
    if (!active) {
      paused.set(false);
      setRate(player, 1);
      player.pause();
      return;
    }
    // Request playback again after AVPlayer finishes preparing the item.
    if (!paused.get() && !optionsOpen && !sheetOpen && status !== 'error') player.play();
    else player.pause();
  }, [active, player, optionsOpen, sheetOpen, status, paused]);
  useEffect(() => {
    if (!active) return;
    const timeSub = player.addListener('timeUpdate', ({ currentTime }) => {
      const duration = player.duration;
      if (duration > 0 && Number.isFinite(duration)) {
        const fraction = Math.max(0, Math.min(1, currentTime / duration));
        progress.set(
          fraction < progress.get()
            ? fraction
            : withTiming(fraction, { duration: 100, easing: Easing.linear }),
        );
      }
    });
    return () => {
      timeSub.remove();
    };
  }, [active, player, progress]);

  return (
    <View style={[styles.page, { height }]}>
      <BlurTargetView pointerEvents="none" ref={blurTarget} style={StyleSheet.absoluteFill}>
        <VideoView
          surfaceType="textureView"
          player={player}
          style={styles.video}
          contentFit="cover"
          nativeControls={false}
        />
      </BlurTargetView>
      <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, blurStyle]}>
        <BlurView
          intensity={35}
          tint="dark"
          blurTarget={blurTarget}
          blurMethod="dimezisBlurViewSdk31Plus"
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
      <View pointerEvents="none" style={styles.scrim} />
      <ReelControls
        active={active && !sheetOpen && !optionsOpen}
        playing={playing}
        onTap={togglePlayback}
        onDoubleTap={likeVideo}
        onHold={startHold}
        onRelease={endHold}
      />
      {hint ? (
        <View pointerEvents="none" style={[styles.playGlyph, { top: '24%' }]}>
          <Text style={styles.username}>{hint}</Text>
        </View>
      ) : null}
      {buffering && !playbackError && (
        <ActivityIndicator style={styles.loader} color="#FFFFFF" size="large" />
      )}
      {playbackError && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Retry video"
          style={styles.error}
          onPress={() => {
            paused.set(false);
            void player.replaceAsync(reel.videoUri).catch(() => {
              Alert.alert('Playback unavailable', 'Check your connection and try again.');
            });
          }}
        >
          <Feather name="alert-circle" size={18} color="#FFF" />
          <Text style={styles.errorText}>Video unavailable. Tap to retry.</Text>
        </Pressable>
      )}
      {!playing && !buffering && !playbackError && (
        <View pointerEvents="none" style={styles.playGlyph}>
          <Feather name="play" size={32} color="#FFFFFF" />
        </View>
      )}
      <SafeAreaView edges={['top']} pointerEvents="box-none" style={styles.overlay}>
        <Animated.View style={[styles.topBar, inTab && headerMotion]}>
          <Pressable
            accessibilityLabel={inTab ? 'Explore' : 'Back'}
            onPress={() => (inTab ? router.push('/explore') : router.back())}
            style={styles.glassButton}
          >
            <Feather name={inTab ? 'search' : 'arrow-left'} color="#FFF" size={20} />
          </Pressable>
          <Text style={styles.topTitle}>Reels</Text>
          <Pressable
            accessibilityLabel={muted ? 'Unmute reels' : 'Mute reels'}
            onPress={onToggleMute}
            style={styles.glassButton}
          >
            <Feather name={muted ? 'volume-x' : 'volume-2'} color="#FFF" size={17} />
          </Pressable>
        </Animated.View>
        <Animated.View
          style={[styles.bottomContent, inTab && lowerMotion, { paddingBottom: bottom + 17 }]}
        >
          <View style={styles.creatorRow}>
            <Pressable
              onPress={() =>
                router.push({ pathname: '/user/[id]', params: { id: reel.creator.id } })
              }
            >
              <Avatar uri={reel.creator.avatar} size={39} />
            </Pressable>
            <Pressable
              style={styles.creatorInfo}
              onPress={() =>
                router.push({ pathname: '/user/[id]', params: { id: reel.creator.id } })
              }
            >
              <Text numberOfLines={1} style={styles.username}>
                @{reel.creator.handle}
                {reel.creator.verified ? '  ✓' : ''}
              </Text>
            </Pressable>
            {reel.creator.id !== 'you' && (
              <Pressable onPress={onFollow} style={styles.follow}>
                <Text style={styles.followText}>{following ? 'Following' : 'Follow'}</Text>
              </Pressable>
            )}
          </View>
          {expanded ? (
            <ScrollView
              nestedScrollEnabled
              style={[styles.description, { maxHeight: height * 0.38 }]}
            >
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Collapse reel description"
                accessibilityState={{ expanded }}
                onPress={toggleDescription}
              >
                <Text style={styles.caption}>{description}</Text>
              </Pressable>
            </ScrollView>
          ) : longCaption ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Expand reel description"
              accessibilityState={{ expanded }}
              onPress={toggleDescription}
            >
              <Text numberOfLines={2} style={styles.caption}>
                {description}
              </Text>
            </Pressable>
          ) : (
            <Text style={styles.caption}>{description}</Text>
          )}
          {longCaption && (
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ expanded }}
              onPress={toggleDescription}
              hitSlop={{ bottom: 4, right: 10 }}
              style={{ alignSelf: 'flex-start' }}
            >
              <Text style={[styles.caption, { fontWeight: '700', paddingTop: 4 }]}>
                {expanded ? 'Less' : 'More'}
              </Text>
            </Pressable>
          )}
          <Text numberOfLines={1} style={styles.audio}>
            <Feather name="music" size={10} color="#FFF" /> {reel.audioTitle}
          </Text>
        </Animated.View>
        <Animated.View
          style={[
            styles.actions,
            inTab && lowerMotion,
            {
              bottom: bottom + 14,
            },
          ]}
        >
          <Pressable
            style={styles.action}
            accessibilityRole="button"
            accessibilityLabel={liked ? 'Unlike Reel' : 'Like Reel'}
            onPress={() => {
              onLike();
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              // Reanimated shared values are intentionally mutable in press handlers.
              // eslint-disable-next-line react-hooks/immutability
              likeScale.value = withSequence(
                withSpring(1.35, { damping: 7 }),
                withSpring(1, { damping: 11 }),
              );
            }}
          >
            <Animated.View style={likeStyle}>
              <Ionicons
                name={liked ? 'heart' : 'heart-outline'}
                size={25}
                color={liked ? '#FF3040' : '#FFF'}
              />
            </Animated.View>
          </Pressable>
          <Action
            icon="message-circle"
            label={`Comments, ${reel.comments + newCommentCount}`}
            onPress={() => setSheetOpen(true)}
          />
          <Action
            icon="repeat"
            active={reposted}
            label={reposted ? 'Reposted' : 'Repost'}
            onPress={() => repost(reel.id)}
          />
          {reel.creator.id !== 'you' && (
            <Action
              icon="corner-up-left"
              label="Private"
              onPress={() =>
                router.push({
                  pathname: '/messages/[id]',
                  params: { id: reel.creator.id, reelId: reel.id },
                })
              }
            />
          )}
          <Action
            icon="send"
            label="Share"
            onPress={() => Share.share({ message: `${reel.caption}\n${reel.videoUri}` })}
          />
          <Action icon="bookmark" label="Save" active={saved} onPress={onSave} />
          <Pressable
            style={styles.action}
            accessibilityLabel="More reel options"
            accessibilityRole="button"
            onPress={() => setOptionsOpen(true)}
          >
            <Feather name="more-horizontal" size={23} color="#FFF" />
          </Pressable>
        </Animated.View>
        <Animated.View
          pointerEvents="none"
          style={[styles.progressTrack, inTab && lowerMotion, { bottom: bottom + 5 }]}
        >
          <PlaybackProgress progress={progress} />
        </Animated.View>
      </SafeAreaView>
      <PostOptions
        reel={reel}
        visible={optionsOpen}
        onSave={onSave}
        saved={saved}
        onClose={() => setOptionsOpen(false)}
        onRemove={onDismiss}
      />
      <Modal
        transparent
        visible={sheetOpen}
        animationType="slide"
        onRequestClose={() => setSheetOpen(false)}
      >
        <Pressable style={styles.modalBackdrop} onPress={() => setSheetOpen(false)} />
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={{ flex: 1, justifyContent: 'flex-end' }}
          pointerEvents="box-none"
        >
          <View style={styles.sheet}>
            <View style={styles.sheetHandle} />
            <Text style={styles.sheetTitle}>Comments · {comments.length}</Text>
            <FlatList
              keyboardShouldPersistTaps="handled"
              style={{ flex: 1 }}
              data={comments}
              keyExtractor={(item, index) => `${index}-${item}`}
              contentContainerStyle={styles.commentList}
              ListEmptyComponent={<Text style={styles.noComments}>Start the conversation.</Text>}
              renderItem={({ item, index }) => (
                <View style={styles.commentRow}>
                  <Avatar uri={reel.creator.avatar} size={30} />
                  <Text style={styles.commentText}>
                    <Text style={styles.commentName}>{reel.creator.name} </Text>
                    {item}
                  </Text>
                  <CommentHeart id={'reel:' + reel.id + ':' + index} />
                </View>
              )}
            />
            <View style={[styles.composer, { marginBottom: insets.bottom + 20 }]}>
              <TextInput
                value={draft}
                onChangeText={setDraft}
                placeholder="Add a comment…"
                placeholderTextColor={colors.muted}
                style={styles.commentInput}
                returnKeyType="send"
                onSubmitEditing={() => {
                  const value = draft.trim();
                  if (value) {
                    onComment(value);
                    setDraft('');
                  }
                }}
              />
              <Pressable
                accessibilityLabel="Post comment"
                onPress={() => {
                  const value = draft.trim();
                  if (value) {
                    onComment(value);
                    setDraft('');
                  }
                }}
              >
                <Feather name="arrow-up-circle" size={23} color={colors.brand} />
              </Pressable>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

function Action({
  icon,
  label,
  active,
  onPress,
}: {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  active?: boolean;
  onPress: () => void;
}) {
  const styles = useStyles();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={icon === 'corner-up-left' ? 'Reply privately' : label}
      style={styles.action}
      onPress={onPress}
    >
      <Feather
        name={icon}
        size={23}
        color={active ? '#FF6074' : '#FFF'}
        fill={active && icon === 'heart' ? '#FF6074' : 'transparent'}
      />
    </Pressable>
  );
}

export function ReelsScreen({ initialId, inTab = false }: { initialId?: string; inTab?: boolean }) {
  const styles = useStyles();
  const reels = useSocialStore((state) => state.reels);
  const likedIds = useSocialStore((state) => state.likedReelIds);
  const savedIds = useSocialStore((state) => state.savedReelIds);
  const followedIds = useSocialStore((state) => state.followedIds);
  const reelComments = useSocialStore((state) => state.reelComments);
  const addedReelCommentCounts = useSocialStore((state) => state.addedReelCommentCounts);
  const toggleReelLike = useSocialStore((state) => state.toggleReelLike);
  const toggleReelSave = useSocialStore((state) => state.toggleReelSave);
  const addReelComment = useSocialStore((state) => state.addReelComment);
  const toggleFollow = useSocialStore((state) => state.toggleFollow);
  const dismissReel = useSocialStore((state) => state.dismissReel);
  const [activeIndex, setActiveIndex] = useState(
    Math.max(
      0,
      reels.findIndex((item) => item.id === initialId),
    ),
  );
  const [muted, setMuted] = useState(true);
  const focused = useIsFocused();
  const [foreground, setForeground] = useState(AppState.currentState !== 'background');
  const [viewportHeight, setViewportHeight] = useState(0);
  const height = Math.max(1, viewportHeight);
  const pageOffset = useSharedValue(activeIndex);
  const dragStart = useSharedValue(activeIndex);
  const barScroll = useTabBarScrollHandler(inTab);
  const pageScroll = useAnimatedScrollHandler({
    onBeginDrag: (event) => {
      dragStart.value = Math.round(event.contentOffset.y / height);
    },
    onScroll: (event) => {
      pageOffset.value = event.contentOffset.y / height;
    },
  });
  const onScroll = useComposedEventHandler([pageScroll, barScroll]);
  const viewability = useMemo(() => ({ itemVisiblePercentThreshold: 75 }), []);
  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: { index?: number | null }[] }) => {
      const index = viewableItems[0]?.index;
      if (index != null) setActiveIndex(index);
    },
    [],
  );
  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => setForeground(state === 'active'));
    return () => sub.remove();
  }, []);
  const renderItem = useCallback(
    ({ item, index }: { item: CommunityReel; index: number }) => (
      <ReelSlide
        inTab={inTab}
        reel={item}
        index={index}
        height={height}
        pageOffset={pageOffset}
        dragStart={dragStart}
        active={index === activeIndex && focused && foreground}
        muted={muted}
        liked={likedIds.includes(item.id)}
        saved={savedIds.includes(item.id)}
        following={followedIds.includes(item.creator.id)}
        comments={reelComments[item.id] ?? []}
        newCommentCount={addedReelCommentCounts[item.id] ?? 0}
        onLike={() => toggleReelLike(item.id)}
        onSave={() => toggleReelSave(item.id)}
        onComment={(message) => addReelComment(item.id, message)}
        onFollow={() => toggleFollow(item.creator.id)}
        onToggleMute={() => setMuted((value) => !value)}
        onDismiss={() => {
          dismissReel(item.id);
          setActiveIndex(Math.max(0, Math.min(index, reels.length - 2)));
          if (!inTab && reels.length <= 1) router.back();
        }}
      />
    ),
    [
      activeIndex,
      inTab,
      height,
      focused,
      foreground,
      pageOffset,
      dragStart,
      muted,
      likedIds,
      savedIds,
      followedIds,
      reelComments,
      addedReelCommentCounts,
      toggleReelLike,
      toggleReelSave,
      addReelComment,
      toggleFollow,
      dismissReel,
      reels.length,
    ],
  );
  const keyExtractor = useCallback((item: CommunityReel) => item.id, []);
  const initialIndex = useMemo(
    () =>
      Math.max(
        0,
        reels.findIndex((item) => item.id === initialId),
      ),
    [initialId, reels],
  );
  if (reels.length === 0) {
    return (
      <View style={[styles.root, styles.emptyReels]}>
        <Feather name="video-off" size={32} color="#FFFFFF" />
        <Text style={styles.emptyReelsTitle}>No Reels to show</Text>
        <Text style={styles.emptyReelsCopy}>Create a Reel or return to your feed.</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => (inTab ? router.navigate('/(tabs)') : router.back())}
          style={styles.emptyReelsButton}
        >
          <Text style={styles.emptyReelsButtonText}>Go back</Text>
        </Pressable>
      </View>
    );
  }
  return (
    <View
      style={styles.root}
      onLayout={(event) => setViewportHeight(event.nativeEvent.layout.height)}
    >
      {viewportHeight > 0 && (
        <Animated.FlatList<CommunityReel>
          accessibilityLabel="Reels"
          onScroll={onScroll}
          scrollEventThrottle={16}
          removeClippedSubviews={false}
          contentInsetAdjustmentBehavior="never"
          onMomentumScrollEnd={(event) =>
            setActiveIndex(
              Math.max(
                0,
                Math.min(reels.length - 1, Math.round(event.nativeEvent.contentOffset.y / height)),
              ),
            )
          }
          data={reels}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          nestedScrollEnabled
          pagingEnabled={Platform.OS !== 'android'}
          snapToInterval={Platform.OS === 'android' ? height : undefined}
          disableIntervalMomentum={Platform.OS === 'android'}
          decelerationRate="fast"
          showsVerticalScrollIndicator={false}
          initialScrollIndex={initialIndex}
          initialNumToRender={2}
          maxToRenderPerBatch={2}
          windowSize={3}
          getItemLayout={(_, index) => ({ length: height, offset: height * index, index })}
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={viewability}
        />
      )}
    </View>
  );
}

const useStyles = createThemedStyles((colors) => ({
  root: { flex: 1, backgroundColor: '#050806' },
  emptyReels: { alignItems: 'center', justifyContent: 'center', gap: 10, padding: 24 },
  emptyReelsTitle: { color: '#FFFFFF', fontSize: 17, fontWeight: '700' },
  emptyReelsCopy: { color: 'rgba(255,255,255,0.75)', fontSize: 12, textAlign: 'center' },
  emptyReelsButton: {
    marginTop: 7,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: colors.brand,
  },
  emptyReelsButtonText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  video: { width: '100%', height: '100%' },
  page: { width: '100%', backgroundColor: '#101612', overflow: 'hidden' },
  scrim: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(0,0,0,0.16)' },
  overlay: { ...StyleSheet.absoluteFill },
  topBar: {
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  glassButton: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 19,
    backgroundColor: 'rgba(12,20,15,0.34)',
  },
  topTitle: { color: '#FFF', fontSize: 15, fontWeight: '700' },
  loader: { position: 'absolute', top: '50%', alignSelf: 'center' },
  error: { position: 'absolute', top: '48%', alignSelf: 'center', alignItems: 'center', gap: 7 },
  errorText: { color: '#FFF', fontSize: 12 },
  playGlyph: {
    position: 'absolute',
    top: '48%',
    alignSelf: 'center',
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: 'rgba(0,0,0,0.32)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 68,
    paddingLeft: 16,
    paddingRight: 6,
  },
  creatorRow: { flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: 8 },
  creatorInfo: { flex: 1 },
  username: { color: '#FFF', fontSize: 13, fontWeight: '700' },
  caption: { color: '#FFF', fontSize: 12, lineHeight: 17 },
  description: {
    backgroundColor: 'rgba(0,0,0,0.64)',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  audio: { color: '#F7F7F7', fontSize: 10, marginTop: 6 },
  follow: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.8)',
    borderRadius: 7,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  followText: { color: '#FFF', fontSize: 10, fontWeight: '700' },
  progressTrack: { position: 'absolute', left: 12, right: 12, flexDirection: 'row' },
  actions: { position: 'absolute', right: 13, alignItems: 'center', gap: 0 },
  action: { width: 48, height: 44, justifyContent: 'center', alignItems: 'center' },
  sound: {
    position: 'absolute',
    right: 2,
    width: 37,
    height: 37,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  modalBackdrop: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(0,0,0,0.42)' },
  sheet: {
    height: '62%',
    minHeight: 210,
    backgroundColor: colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 22,
    paddingTop: 10,
  },
  sheetHandle: {
    alignSelf: 'center',
    width: 38,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.line,
    marginBottom: 12,
  },
  sheetTitle: {
    textAlign: 'center',
    color: colors.ink,
    fontSize: 14,
    fontWeight: '700',
    paddingBottom: 11,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
  },
  commentList: { paddingVertical: 12, gap: 13 },
  noComments: { color: colors.muted, textAlign: 'center', marginTop: 30, fontSize: 12 },
  commentRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 9 },
  commentText: { flex: 1, color: colors.secondary, fontSize: 11, lineHeight: 17, paddingTop: 2 },
  commentName: { color: colors.ink, fontWeight: '700' },
  composer: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 4,
    paddingVertical: 9,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
  },
  commentInput: { flex: 1, color: colors.ink, fontSize: 12, paddingVertical: 8 },
}));
