import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useMemo } from 'react';
import { Dimensions, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');
function ZoomImage({ uri }: { uri: string }) {
  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);
  const x = useSharedValue(0);
  const y = useSharedValue(0);
  const panStartX = useSharedValue(0);
  const panStartY = useSharedValue(0);
  const pinch = Gesture.Pinch()
    .onUpdate((event) => {
      scale.value = Math.max(1, Math.min(4, savedScale.value * event.scale));
    })
    .onEnd(() => {
      savedScale.value = scale.value;
    });
  const pan = Gesture.Pan()
    .minPointers(1)
    .onStart(() => {
      panStartX.value = x.value;
      panStartY.value = y.value;
    })
    .onUpdate((event) => {
      if (scale.value > 1) {
        x.value = panStartX.value + event.translationX;
        y.value = panStartY.value + event.translationY;
      }
    });
  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .onEnd(() => {
      if (scale.value > 1) {
        scale.value = withSpring(1);
        savedScale.value = 1;
        x.value = withSpring(0);
        y.value = withSpring(0);
      } else {
        scale.value = withSpring(2);
        savedScale.value = 2;
      }
    });
  const gesture = Gesture.Simultaneous(pinch, pan, doubleTap);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: x.value }, { translateY: y.value }, { scale: scale.value }],
  }));
  return (
    <GestureDetector gesture={gesture}>
      <Animated.View style={[styles.imageWrap, animatedStyle]}>
        <Image source={{ uri }} contentFit="contain" transition={120} style={styles.image} />
      </Animated.View>
    </GestureDetector>
  );
}

export default function PostImageViewer() {
  const params = useLocalSearchParams<{ uri?: string; images?: string; index?: string }>();
  const images = useMemo(() => {
    try {
      const parsed = params.images ? (JSON.parse(params.images) as string[]) : [];
      return parsed.length ? parsed : params.uri ? [params.uri] : [];
    } catch {
      return params.uri ? [params.uri] : [];
    }
  }, [params.images, params.uri]);
  const initialIndex = Math.max(0, Math.min(images.length - 1, Number(params.index ?? 0) || 0));
  return (
    <View style={styles.safe}>
      <FlatList
        data={images}
        horizontal
        pagingEnabled
        initialScrollIndex={initialIndex}
        getItemLayout={(_, index) => ({ length: width, offset: width * index, index })}
        keyExtractor={(item, index) => `${index}-${item}`}
        renderItem={({ item }) => (
          <View style={styles.page}>
            <ZoomImage uri={item} />
          </View>
        )}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Close image viewer"
        onPress={() => router.back()}
        style={styles.close}
      >
        <Feather name="x" size={23} color="#FFFFFF" />
      </Pressable>
      {images.length > 1 ? (
        <Text style={styles.hint}>Pinch to zoom · Double tap to zoom · Swipe to browse</Text>
      ) : (
        <Text style={styles.hint}>Pinch or double tap to zoom</Text>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#080B09', justifyContent: 'center' },
  page: { width, height, alignItems: 'center', justifyContent: 'center' },
  imageWrap: { width, height: height * 0.84 },
  image: { width: '100%', height: '100%' },
  close: {
    position: 'absolute',
    top: 54,
    right: 20,
    width: 42,
    height: 42,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  hint: {
    position: 'absolute',
    bottom: 36,
    alignSelf: 'center',
    color: 'rgba(255,255,255,0.68)',
    fontSize: 11,
  },
});
