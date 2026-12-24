import { PostCaption } from '../../src/components/PostCaption';
import { PostOptions } from '../../src/components/PostOptions';
import { CommentHeart } from '../../src/components/CommentHeart';
import { useRef, useState, type ComponentRef } from 'react';
import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { ImageStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Avatar } from '../../src/components/Avatar';
import { useSocialStore } from '../../src/store/useSocialStore';
import { useColors, createThemedStyles, radius } from '../../src/theme/tokens';

const EMPTY_COMMENTS: string[] = [];

export default function PostDetailScreen() {
  const colors = useColors();
  const styles = useStyles();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [optionsOpen, setOptionsOpen] = useState(false);
  const saved = useSocialStore((s) => s.savedIds.includes(id));
  const toggleSave = useSocialStore((s) => s.toggleSave);
  const [draft, setDraft] = useState('');
  const [emojiPickerOpen, setEmojiPickerOpen] = useState(false);
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const post = useSocialStore((state) => state.posts.find((item) => item.id === id));
  const comments = useSocialStore((state) => state.comments[id] ?? EMPTY_COMMENTS);
  const addedCommentCount = useSocialStore((state) => state.addedCommentCounts[id] ?? 0);
  const addComment = useSocialStore((state) => state.addComment);
  if (!post)
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={styles.missing}>This post is no longer available.</Text>
      </SafeAreaView>
    );
  const submit = () => {
    const text = draft.trim();
    if (!text) return;
    addComment(post.id, text);
    setDraft('');
  };
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 4 : 0}
      >
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} accessibilityLabel="Go back" style={styles.back}>
            <Feather name="arrow-left" size={19} color={colors.ink} />
          </Pressable>
          <Text style={styles.heading}>Conversation</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="More post options"
            onPress={() => setOptionsOpen(true)}
            style={styles.back}
          >
            <Feather name="more-horizontal" size={21} color={colors.ink} />
          </Pressable>
        </View>
        <PostOptions
          visible={optionsOpen}
          post={post}
          saved={saved}
          onSave={() => toggleSave(id)}
          onClose={() => setOptionsOpen(false)}
          onDeleted={() => (router.canGoBack() ? router.back() : router.replace('/(tabs)'))}
        />
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          automaticallyAdjustKeyboardInsets
          keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
        >
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`View ${post.author.name}'s profile`}
            onPress={() => router.push({ pathname: '/user/[id]', params: { id: post.author.id } })}
            style={styles.author}
          >
            <Avatar uri={post.author.avatar} size={40} />
            <View>
              <Text style={styles.name}>{post.author.name}</Text>
              <Text style={styles.meta}>
                {[post.place, post.time].filter(Boolean).join(' \u00b7 ')}
              </Text>
            </View>
          </Pressable>
          <Pressable
            accessibilityRole="imagebutton"
            accessibilityLabel="Open post photo"
            onPress={() =>
              router.push({
                pathname: '/post/image',
                params: { uri: post.image, images: JSON.stringify([post.image]) },
              })
            }
          >
            <Image
              source={{ uri: post.image }}
              contentFit="cover"
              style={[
                styles.image as ImageStyle,
                post.photoRatio ? { aspectRatio: post.photoRatio } : { height: 260 },
              ]}
            />
          </Pressable>
          <PostCaption post={post} style={styles.caption} />
          <Text style={styles.section}>Comments · {post.comments + addedCommentCount}</Text>
          {comments.length ? (
            comments.map((comment, index) => (
              <View key={`${index}-${comment}`} style={styles.comment}>
                <Avatar
                  uri={
                    index % 2
                      ? post.author.avatar
                      : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80'
                  }
                  size={33}
                />
                <View style={{ flex: 1 }}>
                  <Text style={styles.commentName}>
                    {index % 2 ? post.author.name : 'Dilnoza'}{' '}
                    <Text style={styles.commentBody}>{comment}</Text>
                  </Text>
                  <View style={styles.commentMeta}>
                    <Text style={styles.commentTime}>just now</Text>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`Reply to ${index % 2 ? post.author.name : 'Dilnoza'}`}
                      onPress={() => {
                        setDraft(`@${index % 2 ? post.author.handle : 'dilnoza.k'} `);
                        inputRef.current?.focus();
                      }}
                    >
                      <Text style={styles.reply}>Reply</Text>
                    </Pressable>
                  </View>
                </View>
                <CommentHeart id={'post:' + id + ':' + index} />
              </View>
            ))
          ) : (
            <View style={styles.empty}>
              <Feather name="message-circle" size={20} color={colors.brand} />
              <Text style={styles.emptyText}>Start a kind conversation.</Text>
            </View>
          )}
        </ScrollView>
        <View style={styles.composer}>
          <Avatar
            uri="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
            size={32}
          />
          <TextInput
            ref={inputRef}
            value={draft}
            onChangeText={setDraft}
            placeholder="Add a thoughtful commentâ€¦"
            placeholderTextColor={colors.muted}
            style={styles.input}
            maxLength={300}
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Add an emoji"
            onPress={() => setEmojiPickerOpen((open) => !open)}
            style={styles.emojiButton}
          >
            <Feather name="smile" size={18} color={colors.secondary} />
          </Pressable>
          <Pressable
            onPress={submit}
            disabled={!draft.trim()}
            style={[styles.send, !draft.trim() && { opacity: 0.4 }]}
          >
            <Feather name="arrow-up" size={17} color="#FFFFFF" />
          </Pressable>
        </View>
        {emojiPickerOpen && (
          <View style={styles.emojiPicker}>
            {['😊', '❤️', '👏', '✨', '🙏', '🌿'].map((emoji) => (
              <Pressable
                key={emoji}
                accessibilityLabel={`Add ${emoji}`}
                onPress={() => {
                  setDraft((value) => `${value}${emoji}`);
                  setEmojiPickerOpen(false);
                }}
                style={styles.emojiOption}
              >
                <Text style={styles.emoji}>{emoji}</Text>
              </Pressable>
            ))}
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const useStyles = createThemedStyles((colors) => ({
  safe: { flex: 1, backgroundColor: colors.canvas },
  header: {
    minHeight: 54,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  back: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heading: { color: colors.ink, fontSize: 15, fontWeight: '600' },
  content: { paddingHorizontal: 16, paddingBottom: 22 },
  author: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 10, marginBottom: 11 },
  name: { color: colors.ink, fontSize: 11, fontWeight: '600' },
  meta: { color: colors.muted, fontSize: 9, marginTop: 2 },
  image: { width: '100%', borderRadius: radius.lg },
  caption: { color: colors.secondary, fontSize: 11, lineHeight: 17, marginTop: 11 },
  section: { color: colors.ink, fontSize: 14, fontWeight: '600', marginTop: 24, marginBottom: 5 },
  comment: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, paddingVertical: 11 },
  commentName: { color: colors.ink, fontSize: 10, fontWeight: '600', lineHeight: 16 },
  commentBody: { color: colors.secondary, fontWeight: '400' },
  commentTime: { color: colors.muted, fontSize: 8, marginTop: 4 },
  commentMeta: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  reply: { color: colors.secondary, fontSize: 8, fontWeight: '600', marginTop: 4 },
  empty: { alignItems: 'center', paddingVertical: 22, gap: 8 },
  emptyText: { color: colors.secondary, fontSize: 10 },
  composer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
    backgroundColor: colors.glass,
  },
  emojiButton: { width: 31, height: 38, alignItems: 'center', justifyContent: 'center' },
  emojiPicker: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 7,
    backgroundColor: colors.surface,
  },
  emojiOption: { minWidth: 34, minHeight: 34, alignItems: 'center', justifyContent: 'center' },
  emoji: { fontSize: 21 },
  input: {
    flex: 1,
    minHeight: 38,
    maxHeight: 75,
    backgroundColor: colors.canvas,
    borderRadius: 20,
    paddingHorizontal: 13,
    paddingVertical: 9,
    color: colors.ink,
    fontSize: 10,
  },
  send: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  missing: { textAlign: 'center', color: colors.secondary, marginTop: 30 },
}));
