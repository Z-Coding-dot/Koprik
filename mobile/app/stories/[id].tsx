import { useCallback, useEffect, useMemo, useState } from 'react';
import { PlaybackProgress } from '../../src/components/PlaybackProgress';
import { Feather, Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router, useIsFocused, useLocalSearchParams } from 'expo-router';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  TextInput,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import {
  cancelAnimation,
  Easing,
  ReduceMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSocialStore } from '../../src/store/useSocialStore';

export default function StoryViewer() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <Story key={id} id={id} />;
}
function Story({ id }: { id: string }) {
  const [currentId, setCurrentId] = useState(id);
  const focused = useIsFocused();
  const stories = useSocialStore((state) => state.stories);
  const markViewed = useSocialStore((state) => state.markStoryViewed);
  const index = Math.max(
    0,
    stories.findIndex((item) => item.id === currentId),
  );
  const story = stories[index];
  const storyId = story?.id;
  const nextImage = stories[index + 1]?.image;
  useEffect(() => {
    if (nextImage && /^https?:/.test(nextImage))
      void Image.prefetch(nextImage, 'memory-disk').catch(() => false);
  }, [nextImage]);
  const progress = useSharedValue(0);
  const [replying, setReplying] = useState(false);
  const [draft, setDraft] = useState('');
  const [restart, setRestart] = useState(0);
  const liked = useSocialStore((state) => state.likedStoryIds.includes(storyId));
  const toggleLike = useSocialStore((state) => state.toggleStoryLike);
  const send = useSocialStore((state) => state.sendMessage);
  const submit = () => {
    if (!draft.trim()) return;
    send(story.author.id, draft.trim());
    setDraft('');
    setReplying(false);
  };
  useEffect(() => {
    if (!replying || Platform.OS === 'web') return;
    const sub = Keyboard.addListener('keyboardDidHide', () => setReplying(false));
    return () => sub.remove();
  }, [replying]);
  const showStory = useCallback(
    (target: number) => {
      const next = stories[target];
      if (!next) {
        if (target >= stories.length) router.back();
        else setRestart((n) => n + 1);
        return;
      }
      setDraft('');
      setReplying(false);
      setCurrentId(next.id);
    },
    [stories],
  );
  const advance = useCallback(() => showStory(index + 1), [showStory, index]);
  const retreat = useCallback(() => showStory(index - 1), [showStory, index]);
  useEffect(() => {
    if (!storyId) return;
    markViewed(storyId);
    progress.set(0);
  }, [storyId, markViewed, progress, restart]);
  useEffect(() => {
    if (!storyId || replying || !focused) return;
    const duration = Math.max(0, 6500 * (1 - progress.get()));
    progress.set(
      withTiming(1, { duration, easing: Easing.linear, reduceMotion: ReduceMotion.Never }),
    );
    const timer = setTimeout(advance, duration);
    return () => {
      clearTimeout(timer);
      cancelAnimation(progress);
    };
  }, [storyId, advance, progress, replying, restart, focused]);
  const pan = useMemo(
    () =>
      Gesture.Pan()
        .enabled(!replying)
        .runOnJS(true)
        .onEnd((event) => {
          if (event.translationX < -65) advance();
          else if (event.translationX > 65) retreat();
          else if (event.translationY > 105) router.back();
        }),
    [advance, retreat, replying],
  );
  if (!story) return <View style={styles.root} />;

  return (
    <GestureDetector gesture={pan}>
      <View style={styles.root}>
        <StatusBar style="light" />
        <Image
          source={{ uri: story.image }}
          contentFit="cover"
          cachePolicy="memory-disk"
          transition={{ duration: 120, effect: 'cross-dissolve' }}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.dim} />
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
            <View style={styles.progresses}>
              {stories.map((item, idx) => (
                <PlaybackProgress
                  key={item.id}
                  complete={idx < index}
                  progress={idx === index ? progress : undefined}
                />
              ))}
            </View>
            <View style={styles.top}>
              <View style={styles.avatar}>
                <Image
                  source={{ uri: story.author.avatar }}
                  contentFit="cover"
                  style={styles.avatarImage}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.user}>{story.author.name}</Text>
                <Text style={styles.when}>A moment ago · {story.place}</Text>
              </View>

              <Pressable
                accessibilityLabel="Close story"
                onPress={() => router.back()}
                style={styles.close}
              >
                <Feather name="x" size={20} color="#FFFFFF" />
              </Pressable>
            </View>
            {replying ? (
              <Pressable
                accessibilityLabel="Close reply"
                style={styles.tapRow}
                onPress={() => setReplying(false)}
              />
            ) : (
              <View style={styles.tapRow}>
                <Pressable
                  accessibilityLabel="Previous story"
                  onPress={retreat}
                  style={styles.tapSide}
                />
                <Pressable
                  accessibilityLabel="Next story"
                  onPress={advance}
                  style={styles.tapSide}
                />
              </View>
            )}
            <View style={styles.captionWrap}>
              <Text style={styles.caption}>{story.caption}</Text>
              <View style={styles.actions}>
                {story.author.id !== 'you' &&
                  (replying ? (
                    <View style={styles.reply}>
                      <TextInput
                        autoFocus
                        accessibilityLabel="Story reply"
                        value={draft}
                        onChangeText={setDraft}
                        placeholder="Write a reply"
                        placeholderTextColor="#ddd"
                        style={styles.replyText}
                        returnKeyType="send"
                        submitBehavior="submit"
                        onSubmitEditing={submit}
                      />
                      <Pressable
                        accessibilityLabel="Send reply"
                        disabled={!draft.trim()}
                        onPress={submit}
                        style={styles.close}
                      >
                        <Feather name="send" color="#fff" size={20} />
                      </Pressable>
                    </View>
                  ) : (
                    <Pressable
                      accessibilityRole="button"
                      onPress={() => setReplying(true)}
                      style={styles.reply}
                    >
                      <Feather name="message-circle" size={18} color="#fff" />
                      <Text numberOfLines={1} style={styles.replyText}>
                        Reply to {story.author.name}
                      </Text>
                    </Pressable>
                  ))}
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ selected: liked }}
                  accessibilityLabel={liked ? 'Unlike story' : 'Like story'}
                  onPress={() => toggleLike(story.id)}
                  style={styles.heart}
                >
                  <Ionicons
                    name={liked ? 'heart' : 'heart-outline'}
                    size={28}
                    color={liked ? '#FF3040' : '#fff'}
                  />
                </Pressable>
              </View>
            </View>
          </SafeAreaView>
        </KeyboardAvoidingView>
      </View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#111915' },
  dim: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(0,0,0,0.25)' },
  safe: { flex: 1, paddingHorizontal: 12 },
  progresses: { flexDirection: 'row', gap: 4, paddingTop: 7, minHeight: 13 },
  top: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 14 },
  avatar: { width: 39, height: 39, borderRadius: 20, padding: 1, backgroundColor: '#FFFFFF' },
  avatarImage: { width: '100%', height: '100%', borderRadius: 20 },
  user: { color: '#FFFFFF', fontSize: 12, fontWeight: '600' },
  when: { color: 'rgba(255,255,255,0.75)', fontSize: 9, marginTop: 3 },
  close: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  tapRow: { flex: 1, flexDirection: 'row' },
  tapSide: { flex: 1 },
  captionWrap: { paddingBottom: 9 },
  caption: {
    color: '#FFFFFF',
    fontSize: 15,
    lineHeight: 23,
    fontWeight: '500',
    maxWidth: 340,
    marginBottom: 18,
  },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 8, justifyContent: 'flex-end' },
  heart: { width: 46, height: 46, alignItems: 'center', justifyContent: 'center' },
  reply: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    height: 45,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.68)',
    borderRadius: 23,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  replyText: { color: '#FFFFFF', fontSize: 14, flex: 1 },
});
