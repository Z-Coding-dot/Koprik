import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Avatar } from '../../src/components/Avatar';
import { ScreenHeader } from '../../src/components/ui/ScreenHeader';
import { useSocialStore } from '../../src/store/useSocialStore';
import { useColors, createThemedStyles, radius } from '../../src/theme/tokens';

const notificationIcon = {
  like: 'heart',
  follow: 'user-plus',
  comment: 'message-circle',
  mention: 'at-sign',
  story: 'aperture',
} as const;

export default function NotificationsScreen() {
  const colors = useColors();
  const styles = useStyles();
  const notifications = useSocialStore((state) => state.notifications);
  const followedIds = useSocialStore((state) => state.followedIds);
  const toggleFollow = useSocialStore((state) => state.toggleFollow);
  const markRead = useSocialStore((state) => state.markNotificationsRead);
  const markNotificationRead = useSocialStore((state) => state.markNotificationRead);
  const stories = useSocialStore((state) => state.stories);
  const unreadCount = notifications.filter((notification) => !notification.read).length;
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader title="Activity" subtitle="A little love from your community" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.today}>
          <Text style={styles.section}>Recent</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled: unreadCount === 0 }}
            disabled={unreadCount === 0}
            onPress={markRead}
            style={styles.unread}
          >
            <Feather name={unreadCount ? 'check' : 'check-circle'} size={12} color={colors.brand} />
            <Text style={styles.unreadText}>{unreadCount ? 'Mark all read' : 'All caught up'}</Text>
          </Pressable>
        </View>
        {notifications.map((notification) => (
          <Pressable
            key={notification.id}
            onPress={() => {
              markNotificationRead(notification.id);
              if (
                notification.postId ||
                notification.kind === 'like' ||
                notification.kind === 'comment'
              ) {
                router.push({
                  pathname: '/post/[id]',
                  params: { id: notification.postId ?? 'p1' },
                });
              } else if (
                notification.kind === 'story' &&
                stories.some((story) => story.id === notification.user.id)
              ) {
                router.push({ pathname: '/stories/[id]', params: { id: notification.user.id } });
              } else {
                router.push({ pathname: '/user/[id]', params: { id: notification.user.id } });
              }
            }}
            style={[styles.item, !notification.read && styles.unreadItem]}
          >
            <View style={styles.avatarWrap}>
              <Avatar uri={notification.user.avatar} size={48} />
              <View style={[styles.badge, notification.kind === 'like' && styles.likeBadge]}>
                <Feather name={notificationIcon[notification.kind]} size={11} color="#FFFFFF" />
              </View>
            </View>
            <View style={styles.copy}>
              <Text style={styles.message}>
                <Text style={styles.person}>{notification.user.name} </Text>
                {notification.detail}
              </Text>
              <Text style={styles.time}>{notification.time}</Text>
            </View>
            {notification.kind === 'follow' ? (
              <Pressable
                onPress={(event) => {
                  event.stopPropagation();
                  toggleFollow(notification.user.id);
                }}
                style={styles.followTag}
              >
                <Text style={styles.followTagText}>
                  {followedIds.includes(notification.user.id) ? 'Following' : 'Follow back'}
                </Text>
              </Pressable>
            ) : notification.kind === 'like' || notification.kind === 'comment' ? (
              <View style={styles.postThumb}>
                <Feather
                  name={notification.kind === 'like' ? 'image' : 'message-square'}
                  size={16}
                  color={colors.brand}
                />
              </View>
            ) : (
              <Feather name="chevron-right" size={17} color="#A3ADA5" />
            )}
          </Pressable>
        ))}
        <View style={styles.footer}>
          <Feather name="check-circle" color={colors.brand} size={17} />
          <Text style={styles.footerText}>You’re all caught up</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const useStyles = createThemedStyles((colors) => ({
  safe: { flex: 1, backgroundColor: colors.canvas },
  content: { paddingHorizontal: 18, paddingTop: 22, paddingBottom: 100 },
  today: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 3,
    marginBottom: 7,
  },
  section: { color: colors.ink, fontSize: 15, fontWeight: '600' },
  unread: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.brand },
  unreadText: { color: colors.secondary, fontSize: 10 },
  item: {
    minHeight: 76,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.glass,
    borderRadius: radius.md,
    marginTop: 8,
    paddingHorizontal: 12,
    gap: 11,
  },
  unreadItem: { backgroundColor: colors.surface },
  avatarWrap: { position: 'relative' },
  badge: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 21,
    height: 21,
    borderRadius: 11,
    backgroundColor: colors.brand,
    borderWidth: 2,
    borderColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  likeBadge: { backgroundColor: colors.coral },
  copy: { flex: 1, paddingVertical: 10 },
  message: { color: colors.secondary, fontSize: 11, lineHeight: 16 },
  person: { color: colors.ink, fontWeight: '600' },
  time: { color: colors.muted, fontSize: 9, marginTop: 5 },
  followTag: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 9,
    backgroundColor: colors.brandSoft,
  },
  followTagText: { color: colors.brandDeep, fontSize: 9, fontWeight: '600' },
  postThumb: {
    width: 34,
    height: 38,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.brandSoft,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 28,
  },
  footerText: { color: colors.secondary, fontSize: 11 },
}));
