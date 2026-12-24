import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import { Modal, Platform, Pressable, ScrollView, Text, View, type TextStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { FeedPost } from '../types/social';
import { createThemedStyles, useColors } from '../theme/tokens';
import { Avatar } from './Avatar';

export function PostCaption({ post, style }: { post: FeedPost; style: TextStyle }) {
  const [open, setOpen] = useState(false);
  const colors = useColors();
  const styles = useStyles();
  const long = post.caption.length > 140 || /\n.*\n.*\n/.test(post.caption);
  const close = () => setOpen(false);
  const preview = (
    <Text style={style} numberOfLines={long ? 3 : undefined}>
      <Text style={styles.handle}>{post.author.handle} </Text>
      {long
        ? post.caption
            .slice(0, 140)
            .replace(/[\uD800-\uDBFF]$/, '')
            .trimEnd() + '…'
        : post.caption}
    </Text>
  );
  if (!long) return preview;
  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={'See more from ' + post.author.name}
        onPress={() => setOpen(true)}
      >
        {preview}
        <Text style={styles.more}>See more</Text>
      </Pressable>
      {open && (
        <Modal visible animationType="slide" presentationStyle="fullScreen" onRequestClose={close}>
          <SafeAreaView style={styles.screen}>
            <View style={styles.header}>
              <Avatar uri={post.author.avatar} size={38} />
              <View style={{ flex: 1 }}>
                <Text numberOfLines={1} style={styles.name}>
                  {post.author.name}
                </Text>
                <Text numberOfLines={1} style={styles.handle}>
                  {post.author.handle}
                </Text>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Close description"
                onPress={close}
                style={styles.close}
              >
                <Feather name="x" size={21} color={colors.ink} />
              </Pressable>
            </View>
            <ScrollView
              style={{ flex: 1 }}
              nestedScrollEnabled
              persistentScrollbar
              contentContainerStyle={styles.content}
            >
              {/* On Android, let swipes over the text reach the reader directly. */}
              <View pointerEvents={Platform.OS === 'android' ? 'none' : 'auto'}>
                <Text selectable={Platform.OS !== 'android'} style={styles.body}>
                  {post.caption}
                </Text>
              </View>
            </ScrollView>
          </SafeAreaView>
        </Modal>
      )}
    </>
  );
}

const useStyles = createThemedStyles((colors) => ({
  screen: { flex: 1, backgroundColor: colors.canvas },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: colors.surface,
  },
  close: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.canvasAlt,
  },
  name: { fontSize: 16, fontWeight: '600', color: colors.ink },
  handle: { fontSize: 12, fontWeight: '600', color: colors.ink },
  more: { fontSize: 12, color: colors.brand, fontWeight: '600', paddingVertical: 6 },
  content: { padding: 22, paddingBottom: 40 },
  body: { fontSize: 17, lineHeight: 27, color: colors.ink },
}));
