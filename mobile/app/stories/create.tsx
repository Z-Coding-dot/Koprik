import { useState } from 'react';
import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import * as ImagePicker from 'expo-image-picker';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';
import type { ImageStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PrimaryButton } from '../../src/components/ui/PrimaryButton';
import { useSocialStore } from '../../src/store/useSocialStore';
import { useColors, createThemedStyles, radius } from '../../src/theme/tokens';

export default function CreateStoryScreen() {
  const colors = useColors();
  const styles = useStyles();
  const [image, setImage] = useState('');
  const [caption, setCaption] = useState('');
  const addStory = useSocialStore((state) => state.addStory);
  const pick = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Photo access needed', 'Allow SILM to access your photos to share a story.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [9, 16],
      quality: 0.9,
    });
    if (!result.canceled) setImage(result.assets[0].uri);
  };
  const share = () => {
    if (!image) {
      Alert.alert('Choose a photo', 'Select a photo from your library to make a story.');
      return;
    }
    addStory(image, caption.trim() || 'A moment from my day.');
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    router.replace('/(tabs)');
  };
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <Pressable
          accessibilityLabel="Close story creator"
          onPress={() => router.back()}
          style={styles.close}
        >
          <Feather name="x" size={19} color={colors.ink} />
        </Pressable>
        <Text style={styles.title}>Create story</Text>
        <View style={{ width: 44 }} />
      </View>
      {image ? (
        <View style={styles.previewWrap}>
          <Image source={{ uri: image }} contentFit="cover" style={styles.preview as ImageStyle} />
          <Pressable onPress={pick} style={styles.change}>
            <Feather name="image" size={15} color="#FFFFFF" />
            <Text style={styles.changeText}>Change photo</Text>
          </Pressable>
        </View>
      ) : (
        <Pressable onPress={pick} style={styles.picker}>
          <View style={styles.pickerIcon}>
            <Feather name="image" color={colors.brand} size={22} />
          </View>
          <Text style={styles.pickerTitle}>Choose a photo</Text>
          <Text style={styles.pickerSub}>A small moment from your day</Text>
          <View style={styles.pickButton}>
            <Feather name="plus" size={15} color={colors.brandDeep} />
            <Text style={styles.pickText}>Open photo library</Text>
          </View>
        </Pressable>
      )}
      <View style={styles.footer}>
        <TextInput
          value={caption}
          onChangeText={setCaption}
          maxLength={160}
          placeholder="Add a few words…"
          placeholderTextColor={colors.muted}
          style={styles.caption}
        />
        <PrimaryButton title="Share story" onPress={share} style={{ marginTop: 13 }} />
      </View>
    </SafeAreaView>
  );
}

const useStyles = createThemedStyles((colors) => ({
  safe: { flex: 1, backgroundColor: colors.canvas },
  header: {
    minHeight: 56,
    gap: 8,
    paddingHorizontal: 17,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  close: {
    width: 44,
    height: 44,
    borderRadius: 18,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { flex: 1, textAlign: 'center', color: colors.ink, fontSize: 14, fontWeight: '600' },
  picker: {
    flex: 1,
    margin: 14,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#D7E4D9',
    borderStyle: 'dashed',
    backgroundColor: colors.glass,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pickerIcon: {
    width: 53,
    height: 53,
    borderRadius: 19,
    backgroundColor: colors.brandSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pickerTitle: { color: colors.ink, fontSize: 16, fontWeight: '600', marginTop: 14 },
  pickerSub: { color: colors.secondary, fontSize: 10, marginTop: 5 },
  pickButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 11,
    backgroundColor: colors.brandSoft,
    marginTop: 17,
  },
  pickText: { color: colors.brandDeep, fontSize: 10, fontWeight: '600' },
  previewWrap: {
    flex: 1,
    marginHorizontal: 14,
    marginTop: 7,
    borderRadius: 24,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: colors.surface,
  },
  preview: { width: '100%', height: '100%' },
  change: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
    backgroundColor: 'rgba(20,30,24,0.6)',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
  },
  changeText: { color: '#FFFFFF', fontSize: 9, fontWeight: '600' },
  footer: { paddingHorizontal: 20, paddingTop: 13, paddingBottom: 8 },
  caption: {
    minHeight: 42,
    maxHeight: 60,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    color: colors.ink,
    fontSize: 11,
  },
}));
