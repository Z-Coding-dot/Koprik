import { REEL_CAPTION_LIMIT } from '../../src/types/reel';
import { PhotoCrop, type Crop } from '../../src/components/PhotoCrop';
import { LocationPicker } from '../../src/components/LocationPicker';
import { preparePhoto, prepareReel } from '../../src/media/prepare';
import { useRef, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { VideoView, useVideoPlayer } from 'expo-video';
import { router } from 'expo-router';
import { Avatar } from '../../src/components/Avatar';
import { PrimaryButton } from '../../src/components/ui/PrimaryButton';
import { ScreenHeader } from '../../src/components/ui/ScreenHeader';
import { useSocialStore } from '../../src/store/useSocialStore';
import { useColors, createThemedStyles, radius } from '../../src/theme/tokens';

function VideoPreview({ uri }: { uri: string }) {
  const styles = useStyles();
  const player = useVideoPlayer(uri, (instance) => {
    instance.muted = true;
    instance.loop = true;
  });
  return <VideoView player={player} style={styles.preview} contentFit="cover" nativeControls />;
}

export default function CreatePostScreen() {
  const colors = useColors();
  const styles = useStyles();
  const [postDraft, setPostDraft] = useState('');
  const [reelDraft, setReelDraft] = useState('');
  const [image, setImage] = useState<ImagePicker.ImagePickerAsset>();
  const crop = useRef<{ read: () => Crop }>(null);
  const [publishing, setPublishing] = useState(false);
  const [video, setVideo] = useState<ImagePicker.ImagePickerAsset & { durationMs: number }>();
  const [cover, setCover] = useState<ImagePicker.ImagePickerAsset>();
  const coverUri = cover?.uri;
  const [contentType, setContentType] = useState<'Photo post' | 'Video reel'>('Photo post');
  const isReel = contentType === 'Video reel';
  const caption = isReel ? reelDraft : postDraft;
  const setCaption = isReel ? setReelDraft : setPostDraft;
  const [place, setPlace] = useState('');
  const [audience, setAudience] = useState<'Everyone' | 'Followers'>('Everyone');
  const addPost = useSocialStore((state) => state.addPost);
  const addReel = useSocialStore((state) => state.addReel);
  const avatarUri = useSocialStore((state) => state.avatarUri);
  const displayName = useSocialStore((state) => state.displayName);

  const chooseImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Photo access needed', 'Allow SILM to access your photos to add one to a post.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: false,
      quality: 1,
    });
    if (!result.canceled) {
      const asset = result.assets[0];
      if (!asset.width || !asset.height) {
        Alert.alert('Photo dimensions unavailable', 'Please select another photo.');
        return;
      }
      setImage(asset);
    }
  };

  const publish = async () => {
    if (publishing) return;
    setPublishing(true);
    try {
      if (contentType === 'Video reel') {
        if (!video) {
          Alert.alert('Choose a video', 'Select a video up to 100 seconds long to create a Reel.');
          return;
        }
        if (!cover) {
          Alert.alert(
            'Choose a cover',
            'Select a photo from your library to represent this Reel in Explore and your feed.',
          );
          return;
        }
        const clip = await prepareReel(video);
        const thumb = await preparePhoto(cover);
        addReel(clip, thumb, caption.trim() || 'A moment from my day.', video.durationMs, place);
        setPlace('');
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        setCaption('');
        setVideo(undefined);
        setCover(undefined);
        router.push({
          pathname: '/reels/[id]',
          params: { id: useSocialStore.getState().reels[0]?.id },
        });
        return;
      }
      if (!caption.trim() && !image) {
        Alert.alert('Add a little something', 'Write a caption or choose a photo before sharing.');
        return;
      }
      const rect = crop.current?.read();
      if (image && !rect) throw new Error('Photo is not ready');
      const uri = image ? await preparePhoto(image, rect) : undefined;
      addPost(
        caption.trim() || 'A moment from my day.',
        uri,
        place,
        audience,
        rect ? rect.width / rect.height : undefined,
      );
      setPlace('');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setCaption('');
      setImage(undefined);
      router.navigate('/(tabs)');
    } catch {
      Alert.alert(
        'Could not prepare your media',
        'Your draft is still here. Check your available storage and try again.',
      );
    } finally {
      setPublishing(false);
    }
  };

  const chooseVideo = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Video access needed', 'Allow SILM to access your library to create a Reel.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['videos'],
      allowsEditing: false,
      videoMaxDuration: 100,
      quality: 1,
    });
    if (result.canceled) return;
    const asset = result.assets[0];
    if (
      typeof asset.duration !== 'number' ||
      !Number.isFinite(asset.duration) ||
      asset.duration <= 0
    ) {
      Alert.alert(
        'Video details unavailable',
        'SILM could not read this video’s duration. Choose another video.',
      );
      return;
    }
    if (asset.duration > 100000) {
      Alert.alert('Video is too long', 'Reels can be up to 100 seconds long.');
      return;
    }
    setVideo({ ...asset, durationMs: asset.duration });
    setCover(undefined);
  };

  const chooseCover = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [9, 16],
      quality: 1,
    });
    if (!result.canceled) setCover(result.assets[0]);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <ScreenHeader
          back
          title="Create a post"
          subtitle="Share a moment with your community"
          style={{ flex: 1, minWidth: 0 }}
        />
        <Pressable
          disabled={publishing}
          accessibilityRole="button"
          onPress={publish}
          style={styles.topShare}
        >
          <Text style={styles.topShareText}>{publishing ? 'Preparing...' : 'Share'}</Text>
        </Pressable>
      </View>
      <ScrollView
        pointerEvents={publishing ? 'none' : 'auto'}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.typeSelector}>
          {(['Photo post', 'Video reel'] as const).map((item) => (
            <Pressable
              key={item}
              accessibilityRole="button"
              accessibilityState={{ selected: contentType === item }}
              onPress={() => setContentType(item)}
              style={[styles.typeOption, contentType === item && styles.typeSelected]}
            >
              <Feather
                name={item === 'Photo post' ? 'image' : 'video'}
                size={14}
                color={contentType === item ? colors.brandDeep : colors.secondary}
              />
              <Text style={[styles.typeText, contentType === item && styles.typeTextActive]}>
                {item}
              </Text>
            </Pressable>
          ))}
        </View>
        <View style={styles.authorRow}>
          <Avatar uri={avatarUri} size={44} />
          <View>
            <Text style={styles.name}>{displayName}</Text>
            <Text style={styles.handle}>Sharing with the community</Text>
          </View>
        </View>
        <TextInput
          value={caption}
          onChangeText={setCaption}
          multiline
          key={contentType}
          maxLength={isReel ? REEL_CAPTION_LIMIT : undefined}
          placeholder="What would you like to share?"
          placeholderTextColor="#9AA69D"
          style={styles.caption}
          accessibilityLabel={isReel ? 'Reel caption' : 'Post caption'}
        />
        {isReel && (
          <Text style={{ color: colors.secondary, textAlign: 'right', fontSize: 12 }}>
            {caption.length}/{REEL_CAPTION_LIMIT}
          </Text>
        )}
        {contentType === 'Video reel' ? (
          video ? (
            <View style={styles.previewWrap}>
              <VideoPreview uri={video.uri} />
              <View pointerEvents="none" style={styles.durationBadge}>
                <Feather name="video" color="#FFF" size={12} />
                <Text style={styles.durationText}>
                  {Math.floor(video.durationMs / 60000)}:
                  {String(Math.floor((video.durationMs % 60000) / 1000)).padStart(2, '0')}
                </Text>
              </View>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Choose Reel cover image"
                onPress={chooseCover}
                style={styles.coverPicker}
              >
                {coverUri ? (
                  <Image source={{ uri: coverUri }} style={styles.coverThumb} contentFit="cover" />
                ) : (
                  <Feather name="image" color="#FFF" size={14} />
                )}
                <Text style={styles.coverPickerText}>
                  {coverUri ? 'Change cover' : 'Choose cover'}
                </Text>
              </Pressable>
              <Pressable
                accessibilityLabel="Remove video"
                onPress={() => {
                  setVideo(undefined);
                  setCover(undefined);
                }}
                style={styles.remove}
              >
                <Feather name="x" color="#FFF" size={18} />
              </Pressable>
            </View>
          ) : (
            <Pressable accessibilityRole="button" onPress={chooseVideo} style={styles.addPhoto}>
              <View style={styles.photoGlyph}>
                <Feather name="video" color={colors.brand} size={20} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.addPhotoTitle}>Choose a video</Text>
                <Text style={styles.addPhotoSub}>Vertical videos up to 100 seconds</Text>
              </View>
              <Feather name="plus" color={colors.brand} size={19} />
            </Pressable>
          )
        ) : image ? (
          <PhotoCrop
            key={image.uri}
            ref={crop}
            photo={image}
            onRemove={() => setImage(undefined)}
          />
        ) : (
          <Pressable accessibilityRole="button" onPress={chooseImage} style={styles.addPhoto}>
            <View style={styles.photoGlyph}>
              <Feather name="image" color={colors.brand} size={20} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.addPhotoTitle}>Add a photo</Text>
              <Text style={styles.addPhotoSub}>Choose a moment from your library</Text>
            </View>
            <Feather name="plus" color={colors.brand} size={19} />
          </Pressable>
        )}
        <Text style={styles.section}>
          {contentType === 'Photo post' ? 'Post details' : 'Reel details'}
        </Text>
        <LocationPicker value={place} onChange={setPlace} />
        {contentType === 'Photo post' && (
          <>
            <View style={styles.settingRow}>
              <View style={styles.settingIcon}>
                <Feather name="users" size={16} color={colors.brand} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.settingTitle}>Audience</Text>
                <Text style={styles.settingSub}>{audience}</Text>
              </View>
              <View style={styles.audiencePill}>
                {(['Everyone', 'Followers'] as const).map((item) => (
                  <Pressable
                    key={item}
                    onPress={() => setAudience(item)}
                    style={[styles.audienceOption, audience === item && styles.audienceSelected]}
                  >
                    <Text
                      style={[
                        styles.audienceText,
                        audience === item && styles.audienceTextSelected,
                      ]}
                    >
                      {item}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
            <View style={styles.tip}>
              <Feather name="sun" size={17} color={colors.gold} />
              <Text style={styles.tipText}>A small moment can bring people a little closer.</Text>
            </View>
          </>
        )}
        <PrimaryButton
          disabled={publishing}
          title={publishing ? 'Preparing media...' : 'Share with your community'}
          onPress={publish}
          style={{ marginTop: 24, marginBottom: 8 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const useStyles = createThemedStyles((colors) => ({
  safe: { flex: 1, backgroundColor: colors.canvas },
  header: { flexDirection: 'row', alignItems: 'center', paddingRight: 12 },
  topShare: {
    paddingHorizontal: 13,
    paddingVertical: 8,
    backgroundColor: colors.brandSoft,
    borderRadius: 11,
  },
  topShareText: { color: colors.brandDeep, fontSize: 11, fontWeight: '700' },
  content: { paddingHorizontal: 21, paddingTop: 15, paddingBottom: 25 },
  typeSelector: {
    flexDirection: 'row',
    backgroundColor: colors.canvasAlt,
    borderRadius: 13,
    padding: 3,
    marginBottom: 18,
  },
  typeOption: {
    flex: 1,
    minHeight: 38,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  typeSelected: { backgroundColor: colors.surface },
  typeText: { color: colors.secondary, fontSize: 10, fontWeight: '500' },
  typeTextActive: { color: colors.brandDeep, fontWeight: '700' },
  authorRow: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  name: { color: colors.ink, fontSize: 13, fontWeight: '600' },
  handle: { color: colors.muted, fontSize: 10, marginTop: 3 },
  caption: {
    minHeight: 98,
    maxHeight: 180,
    textAlignVertical: 'top',
    color: colors.ink,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 18,
    paddingTop: 0,
  },
  addPhoto: {
    height: 86,
    borderWidth: 1,
    borderColor: '#DDE7DF',
    borderStyle: 'dashed',
    borderRadius: radius.md,
    backgroundColor: colors.glass,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
  },
  photoGlyph: {
    width: 39,
    height: 39,
    borderRadius: 13,
    backgroundColor: colors.brandSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addPhotoTitle: { color: colors.ink, fontSize: 12, fontWeight: '600' },
  addPhotoSub: { color: colors.muted, fontSize: 10, marginTop: 3 },
  previewWrap: { height: 260, borderRadius: radius.md, overflow: 'hidden', position: 'relative' },
  preview: { width: '100%', height: '100%' },
  durationBadge: {
    position: 'absolute',
    left: 10,
    bottom: 10,
    flexDirection: 'row',
    gap: 5,
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.55)',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  durationText: { color: '#FFF', fontSize: 10, fontWeight: '700' },
  coverPicker: {
    position: 'absolute',
    left: 10,
    top: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: 9,
    paddingVertical: 5,
    paddingHorizontal: 8,
    backgroundColor: 'rgba(20,32,25,0.68)',
  },
  coverThumb: { width: 17, height: 22, borderRadius: 3 },
  coverPickerText: { color: '#FFF', fontSize: 9, fontWeight: '600' },
  remove: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 33,
    height: 33,
    borderRadius: 17,
    backgroundColor: 'rgba(20,32,25,0.65)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: { color: colors.ink, fontSize: 15, fontWeight: '600', marginTop: 24, marginBottom: 5 },
  settingRow: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: colors.line,
    gap: 11,
  },
  settingIcon: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: colors.brandSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingTitle: { color: colors.ink, fontSize: 11, fontWeight: '600' },
  settingSub: { color: colors.secondary, fontSize: 10, marginTop: 3 },
  change: { color: colors.brand, fontSize: 10, fontWeight: '600' },
  audiencePill: {
    flexDirection: 'row',
    backgroundColor: colors.canvasAlt,
    borderRadius: 10,
    padding: 2,
  },
  audienceOption: { paddingHorizontal: 8, paddingVertical: 6, borderRadius: 8 },
  audienceSelected: { backgroundColor: colors.surface },
  audienceText: { fontSize: 9, color: colors.secondary },
  audienceTextSelected: { color: colors.brandDeep, fontWeight: '600' },
  tip: {
    marginTop: 20,
    padding: 13,
    borderRadius: 13,
    backgroundColor: colors.goldSoft,
    flexDirection: 'row',
    gap: 9,
    alignItems: 'center',
  },
  tipText: { fontSize: 10, color: colors.secondary, flex: 1 },
}));
