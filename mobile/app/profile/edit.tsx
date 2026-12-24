import { useState } from 'react';
import { Feather } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Avatar } from '../../src/components/Avatar';
import { PrimaryButton } from '../../src/components/ui/PrimaryButton';
import { communityUsers } from '../../src/data/feed';
import { useSocialStore } from '../../src/store/useSocialStore';
import { useColors, createThemedStyles, radius } from '../../src/theme/tokens';

export default function EditProfileScreen() {
  const colors = useColors();
  const styles = useStyles();
  const savedName = useSocialStore((state) => state.displayName);
  const savedBio = useSocialStore((state) => state.bio);
  const savedUsername = useSocialStore((state) => state.username);
  const editProfile = useSocialStore((state) => state.editProfile);
  const savedAvatar = useSocialStore((state) => state.avatarUri);
  const setAvatar = useSocialStore((state) => state.setAvatar);
  const [name, setName] = useState(savedName);
  const [bio, setBio] = useState(savedBio);
  const [username, setUsername] = useState(savedUsername);
  const [avatar, setAvatarDraft] = useState(savedAvatar);
  const [error, setError] = useState('');
  const pickAvatar = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      setError('Allow photo access to choose a profile picture.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.9,
    });
    if (!result.canceled) setAvatarDraft(result.assets[0].uri);
  };
  const save = () => {
    if (name.trim().length < 2) {
      setError('Use a name with at least 2 characters.');
      return;
    }
    if (!/^[a-zA-Z0-9._]{3,20}$/.test(username)) {
      setError('Username must be 3–20 letters, numbers, dots, or underscores.');
      return;
    }
    if (
      username.toLowerCase() !== savedUsername.toLowerCase() &&
      communityUsers.some((user) => user.handle.toLowerCase() === username.toLowerCase())
    ) {
      setError('That username is already taken in this preview.');
      return;
    }
    editProfile(name.trim(), bio.trim(), username.toLowerCase());
    setAvatar(avatar);
    router.back();
  };
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.back}>
            <Feather name="x" size={19} color={colors.ink} />
          </Pressable>
          <Text style={styles.title}>Edit profile</Text>
          <Pressable onPress={save} style={styles.done}>
            <Text style={styles.doneText}>Save</Text>
          </Pressable>
        </View>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.avatarArea}>
            <Avatar uri={avatar} size={88} />
            <Pressable onPress={pickAvatar} style={styles.photoEdit}>
              <Feather name="camera" size={14} color="#FFFFFF" />
            </Pressable>
            <Text onPress={pickAvatar} style={styles.changePhoto}>
              Change photo
            </Text>
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Display name</Text>
            <TextInput value={name} onChangeText={setName} style={styles.input} maxLength={40} />
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Username</Text>
            <TextInput
              value={username}
              onChangeText={(value) => setUsername(value.replace(/^@/, ''))}
              autoCapitalize="none"
              style={styles.input}
            />
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Bio</Text>
            <TextInput
              value={bio}
              onChangeText={setBio}
              multiline
              maxLength={150}
              style={[styles.input, styles.bio]}
              placeholder="A little about you"
              placeholderTextColor={colors.muted}
            />
            <Text style={styles.counter}>{bio.length}/150</Text>
          </View>
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <PrimaryButton title="Save changes" onPress={save} style={{ marginTop: 22 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const useStyles = createThemedStyles((colors) => ({
  safe: { flex: 1, backgroundColor: colors.canvas },
  header: {
    height: 55,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
  },
  back: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { color: colors.ink, fontSize: 15, fontWeight: '600' },
  done: { padding: 8 },
  doneText: { color: colors.brand, fontSize: 11, fontWeight: '700' },
  content: { paddingHorizontal: 22, paddingBottom: 30 },
  avatarArea: { alignItems: 'center', marginVertical: 20 },
  photoEdit: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.brand,
    borderWidth: 2,
    borderColor: colors.canvas,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -24,
    marginLeft: 58,
  },
  changePhoto: { color: colors.brand, fontSize: 10, fontWeight: '600', marginTop: 8 },
  field: { marginTop: 15, gap: 7 },
  label: { color: colors.ink, fontSize: 10, fontWeight: '600' },
  input: {
    minHeight: 47,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: 13,
    color: colors.ink,
    fontSize: 11,
  },
  bio: { height: 93, textAlignVertical: 'top', paddingTop: 12 },
  counter: { position: 'absolute', right: 10, bottom: 8, color: colors.muted, fontSize: 8 },
  error: { color: '#B34F43', fontSize: 10, marginTop: 10 },
}));
