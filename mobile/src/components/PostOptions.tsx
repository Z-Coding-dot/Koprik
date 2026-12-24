import { REEL_CAPTION_LIMIT } from '../types/reel';
import { useSocialStore } from '../store/useSocialStore';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  ScrollView,
  TextInput,
  Modal,
  Platform,
  Pressable,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import type { FeedPost } from '../types/social';
import { createThemedStyles, useColors } from '../theme/tokens';

import type { CommunityReel } from '../types/reel';
type Props = (
  { post: FeedPost; reel?: never } | { reel: CommunityReel; post?: never; onRemove: () => void }
) & {
  saved: boolean;
  visible: boolean;
  onSave: () => void;
  onClose: () => void;
  onDeleted?: () => void;
};

export function PostOptions(props: Props) {
  const { reel, saved, visible, onSave, onClose, onDeleted } = props;
  const post = reel
    ? {
        id: reel.id,
        author: reel.creator,
        caption: reel.caption,
        image: reel.thumbnailUri,
      }
    : props.post;
  const kind = reel ? 'reel' : 'post';
  const colors = useColors();
  const styles = useStyles();
  const { bottom } = useSafeAreaInsets();
  const [pending, setPending] = useState<(() => void) | null>(null);
  const runAction = () => {
    pending?.();
    setPending(null);
  };
  const choose = (action: () => void) => {
    if (Platform.OS === 'ios') setPending(() => action);
    else requestAnimationFrame(() => action());
    onClose();
  };
  const own = post.author.id === 'you';
  const interested = useSocialStore((s) => s.interestedPostIds.includes(post.id));
  const reported = useSocialStore((s) =>
    (reel ? s.reportedReelIds : s.reportedPostIds).includes(post.id),
  );
  const [mode, setMode] = useState<'menu' | 'edit' | 'delete' | 'report'>('menu');
  const [draft, setDraft] = useState('');
  const close = () => {
    setMode('menu');
    onClose();
  };
  const actions: {
    icon: keyof typeof Feather.glyphMap;
    title: string;
    run: () => void;
    inline?: boolean;
  }[] = [
    { icon: 'bookmark', title: saved ? 'Remove from saved' : 'Save ' + kind, run: onSave },
    {
      icon: 'send',
      title: 'Share ' + kind,
      run: () =>
        Share.share({
          message: reel
            ? reel.caption + '\n' + reel.videoUri
            : post.author.name + ': ' + post.caption,
        }),
    },
    {
      icon: 'user',
      title: post.author.id === 'you' ? 'My profile' : 'View profile',
      run: () =>
        post.author.id === 'you'
          ? router.navigate('/(tabs)/profile')
          : router.push({ pathname: '/user/[id]', params: { id: post.author.id } }),
    },
  ];
  if (own)
    actions.push(
      {
        icon: 'edit-3',
        title: 'Edit ' + kind,
        inline: true,
        run: () => {
          setDraft(post.caption);
          setMode('edit');
        },
      },
      { icon: 'trash-2', title: 'Delete ' + kind, inline: true, run: () => setMode('delete') },
    );
  else
    actions.push(
      {
        icon: 'corner-up-left',
        title: 'Reply privately',
        run: () =>
          router.push({
            pathname: '/messages/[id]',
            params: reel
              ? { id: post.author.id, reelId: reel.id }
              : { id: post.author.id, postId: post.id },
          }),
      },
      {
        icon: 'thumbs-up',
        title: interested ? 'Undo interested' : 'Interested',
        run: () =>
          useSocialStore.getState().setPostInterest(post.id, interested ? 'clear' : 'more'),
      },
      {
        icon: 'thumbs-down',
        title: 'Not interested',
        run: props.reel
          ? props.onRemove
          : () => useSocialStore.getState().setPostInterest(post.id, 'less'),
      },
      {
        icon: 'flag',
        title: reported ? 'Reported on this device' : 'Report ' + kind,
        inline: true,
        run: () => setMode('report'),
      },
    );
  const confirm = () => {
    const store = useSocialStore.getState();
    if (mode === 'edit') (reel ? store.editReel : store.editPost)(post.id, draft);
    if (mode === 'delete') {
      choose(() => {
        if (props.reel) props.onRemove();
        else store.deletePost(post.id);
        onDeleted?.();
      });
      return;
    }
    if (mode === 'report') (reel ? store.reportReel : store.reportPost)(post.id);
    close();
  };
  return (
    <Modal
      transparent
      visible={visible}
      statusBarTranslucent
      onRequestClose={close}
      onDismiss={runAction}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <Animated.View entering={FadeIn.duration(160)} style={styles.backdrop}>
          <Pressable
            accessibilityLabel={'Close ' + kind + ' options'}
            style={StyleSheet.absoluteFill}
            onPress={close}
          />
          <Animated.View
            entering={FadeInDown.duration(220)}
            accessibilityViewIsModal
            style={[styles.sheet, { paddingBottom: Math.max(bottom, 16) }]}
          >
            <View style={styles.grip} />
            <View style={styles.preview}>
              <Image source={{ uri: post.image }} style={styles.photo} contentFit="cover" />
              <View style={{ flex: 1, gap: 4 }}>
                <Text numberOfLines={1} style={styles.title}>
                  {post.author.name}
                </Text>
                <Text numberOfLines={2} style={styles.caption}>
                  {post.caption}
                </Text>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Cancel"
                onPress={close}
                style={styles.close}
              >
                <Feather name="x" size={19} color={colors.ink} />
              </Pressable>
            </View>
            <ScrollView keyboardShouldPersistTaps="handled">
              {mode === 'menu' ? (
                actions.map(({ icon, title, run, inline }) => (
                  <Pressable
                    key={icon}
                    accessibilityRole="button"
                    onPress={() => (inline ? run() : choose(run))}
                    style={({ pressed }) => [styles.row, pressed && styles.pressed]}
                  >
                    <View style={styles.icon}>
                      <Feather name={icon} size={19} color={colors.brandDeep} />
                    </View>
                    <Text style={styles.action}>{title}</Text>
                    <Feather name="chevron-right" size={17} color={colors.muted} />
                  </Pressable>
                ))
              ) : (
                <View style={{ paddingVertical: 14, gap: 14 }}>
                  {mode === 'edit' ? (
                    <>
                      <TextInput
                        autoFocus
                        accessibilityLabel={'Edit ' + kind + ' caption'}
                        value={draft}
                        onChangeText={setDraft}
                        multiline
                        maxLength={reel ? REEL_CAPTION_LIMIT : undefined}
                        style={{
                          color: colors.ink,
                          backgroundColor: colors.canvasAlt,
                          padding: 14,
                          minHeight: 92,
                          maxHeight: 180,
                          borderRadius: 14,
                        }}
                      />
                      {reel && (
                        <Text style={{ color: colors.secondary, textAlign: 'right' }}>
                          {draft.length}/{REEL_CAPTION_LIMIT}
                        </Text>
                      )}
                    </>
                  ) : (
                    <Text style={styles.title}>
                      {mode === 'delete'
                        ? reel
                          ? 'Delete this reel? This cannot be undone.'
                          : 'Delete this post and its comments? This cannot be undone.'
                        : 'Reports are saved on this device only. No report will be sent to a moderator.'}
                    </Text>
                  )}
                  <Pressable
                    accessibilityRole="button"
                    disabled={mode === 'edit' && !draft.trim()}
                    onPress={confirm}
                    style={{
                      backgroundColor: mode === 'delete' ? colors.error : colors.brand,
                      borderRadius: 14,
                      alignItems: 'center',
                      padding: 15,
                    }}
                  >
                    <Text style={{ color: '#fff', fontWeight: '600' }}>
                      {mode === 'edit'
                        ? 'Save changes'
                        : mode === 'delete'
                          ? 'Delete permanently'
                          : 'Save report'}
                    </Text>
                  </Pressable>
                  <Pressable
                    onPress={() => setMode('menu')}
                    style={{ alignItems: 'center', padding: 10 }}
                  >
                    <Text style={styles.title}>Cancel</Text>
                  </Pressable>
                </View>
              )}
            </ScrollView>
          </Animated.View>
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const useStyles = createThemedStyles((colors) => ({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: 'rgba(3,15,10,0.48)',
  },
  sheet: {
    width: '100%',
    maxHeight: '92%',
    maxWidth: 560,
    backgroundColor: colors.surface,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 20,
  },
  grip: {
    alignSelf: 'center',
    width: 38,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.line,
    marginTop: 10,
  },
  preview: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    paddingVertical: 18,
    marginBottom: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.line,
  },
  photo: { width: 54, height: 58, borderRadius: 14 },
  title: { fontWeight: '700', fontSize: 15, color: colors.ink },
  caption: { color: colors.secondary, fontSize: 12, lineHeight: 17 },
  close: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    minHeight: 60,
    borderRadius: 16,
    paddingHorizontal: 6,
  },
  pressed: { backgroundColor: colors.canvasAlt },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.brandSoft,
  },
  action: { flex: 1, color: colors.ink, fontSize: 14, fontWeight: '600' },
}));
