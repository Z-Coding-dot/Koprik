import { useMemo, useState } from 'react';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Avatar } from '../../src/components/Avatar';
import { ScreenHeader } from '../../src/components/ui/ScreenHeader';
import { communityUsers } from '../../src/data/feed';
import { useSocialStore } from '../../src/store/useSocialStore';
import { useColors, createThemedStyles, radius } from '../../src/theme/tokens';

export default function MessagesScreen() {
  const colors = useColors();
  const styles = useStyles();
  const [query, setQuery] = useState('');
  const messages = useSocialStore((state) => state.messages);
  const unreadMessages = useSocialStore((state) => state.unreadMessages);
  const conversations = useMemo(
    () =>
      communityUsers.filter((user) =>
        (user.name + ' ' + user.handle)
          .toLowerCase()
          .includes(query.trim().toLowerCase().replace(/^@/, '')),
      ),
    [query],
  );
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader back title="Messages" subtitle="Good conversations, close by" />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.search}>
          <Feather name="search" size={16} color={colors.secondary} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            accessibilityLabel="Search people"
            placeholder="Search people by name or username"
            placeholderTextColor={colors.muted}
            style={styles.input}
          />
        </View>
        <View style={styles.peopleRow}>
          <Text style={styles.section}>Your people</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 14 }}
          >
            {conversations.map((user) => (
              <Pressable
                key={user.id}
                style={styles.person}
                accessibilityRole="button"
                accessibilityLabel={`Message ${user.name}`}
                onPress={() => router.push({ pathname: '/messages/[id]', params: { id: user.id } })}
              >
                <View style={styles.storyAvatar}>
                  <Avatar uri={user.avatar} size={48} />
                  <View style={styles.online} />
                </View>
                <Text style={styles.personName}>{user.name.split(' ')[0]}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
        <View style={styles.listHeading}>
          <Text style={styles.section}>Conversations</Text>
        </View>
        {!conversations.length && <Text style={styles.noteText}>No people found.</Text>}
        {conversations.map((user) => {
          const last = messages[user.id]?.at(-1);
          return (
            <Pressable
              key={user.id}
              onPress={() => router.push({ pathname: '/messages/[id]', params: { id: user.id } })}
              accessibilityRole="button"
              accessibilityLabel={'Open chat with ' + user.name}
              style={styles.conversation}
            >
              <Avatar uri={user.avatar} size={50} />
              <View style={styles.convoCopy}>
                <Text style={styles.name}>{user.name}</Text>
                <Text numberOfLines={1} style={styles.preview}>
                  {last?.mine ? 'You: ' : ''}
                  {last?.text ?? 'Say hello and start a conversation'}
                </Text>
              </View>
              <View style={styles.right}>
                <Text style={styles.time}>{last?.time ?? 'Today'}</Text>
                {(unreadMessages[user.id] ?? 0) > 0 && (
                  <View style={styles.unread}>
                    <Text style={styles.unreadText}>{unreadMessages[user.id]}</Text>
                  </View>
                )}
              </View>
            </Pressable>
          );
        })}
        <View style={styles.note}>
          <Feather name="heart" size={16} color={colors.brand} />
          <Text style={styles.noteText}>A kind hello can make someone’s day.</Text>
        </View>
        <View style={{ height: 70 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const useStyles = createThemedStyles((colors) => ({
  safe: { flex: 1, backgroundColor: colors.canvas },
  content: { paddingHorizontal: 20, paddingTop: 9, paddingBottom: 35 },
  search: {
    height: 43,
    borderRadius: 13,
    paddingHorizontal: 12,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  input: { flex: 1, color: colors.ink, fontSize: 11 },
  peopleRow: { marginTop: 25 },
  section: { color: colors.ink, fontSize: 14, fontWeight: '600', marginBottom: 13 },
  person: { alignItems: 'center', width: 58, gap: 5 },
  storyAvatar: { position: 'relative' },
  online: {
    position: 'absolute',
    width: 11,
    height: 11,
    right: 0,
    bottom: 0,
    borderRadius: 6,
    backgroundColor: '#49A879',
    borderWidth: 2,
    borderColor: colors.canvas,
  },
  personName: { color: colors.secondary, fontSize: 9 },
  listHeading: {
    marginTop: 27,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  conversation: {
    minHeight: 75,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
  },
  convoCopy: { flex: 1 },
  name: { color: colors.ink, fontSize: 12, fontWeight: '600' },
  preview: { color: colors.secondary, fontSize: 10, marginTop: 4 },
  right: { alignItems: 'flex-end', gap: 7 },
  time: { color: colors.muted, fontSize: 9 },
  unread: {
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    borderRadius: 9,
    backgroundColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unreadText: { color: '#FFFFFF', fontSize: 8, fontWeight: '700' },
  note: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    padding: 13,
    borderRadius: radius.md,
    backgroundColor: colors.brandSoft,
    marginTop: 23,
  },
  noteText: { color: colors.brandDeep, fontSize: 10 },
}));
