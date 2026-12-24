import { useImperativeHandle, useState, type Ref } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { Feather } from '@expo/vector-icons';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { useColors } from '../theme/tokens';

export type Crop = { originX: number; originY: number; width: number; height: number };
type Photo = { uri: string; width: number; height: number };
type Props = { photo: Photo; onRemove: () => void; ref: Ref<{ read: () => Crop }> };

function clamp(n: number, min: number, max: number) {
  'worklet';
  return Math.min(max, Math.max(min, n));
}

// Work in source pixels so dragging, pinch zoom and the exported crop share one rectangle.
export function frame(
  w: number,
  h: number,
  ratio: number,
  zoom: number,
  x: number,
  y: number,
): Crop {
  'worklet';
  const width = Math.max(1, Math.round(Math.min(w, h * ratio) / zoom));
  const height = Math.max(1, Math.round(Math.min(h, w / ratio) / zoom));
  return {
    width,
    height,
    originX: Math.round(clamp(x - width / 2, 0, w - width)),
    originY: Math.round(clamp(y - height / 2, 0, h - height)),
  };
}

export function PhotoCrop({ photo, onRemove, ref }: Props) {
  const colors = useColors();
  const { width: w, height: h } = photo;
  const ratio = 4 / 3;
  const [size, setSize] = useState(1);
  const zoom = useSharedValue(1);
  const x = useSharedValue(w / 2);
  const y = useSharedValue(h / 2);
  const startZoom = useSharedValue(1);
  const from = useSharedValue({ x: w / 2, y: h / 2 });
  const reset = () => {
    zoom.set(1);
    x.set(w / 2);
    y.set(h / 2);
  };
  const resize = (value: number) => {
    'worklet';
    const z = clamp(value, 1, 6);
    const crop = frame(w, h, ratio, z, x.get(), y.get());
    zoom.set(z);
    x.set(crop.originX + crop.width / 2);
    y.set(crop.originY + crop.height / 2);
  };
  const pan = Gesture.Pan()
    .maxPointers(1)
    .onStart(() => {
      from.set({ x: x.get(), y: y.get() });
    })
    .onUpdate((e) => {
      const scale = Math.min(w, h * ratio) / zoom.get() / size;
      const crop = frame(
        w,
        h,
        ratio,
        zoom.get(),
        from.get().x - e.translationX * scale,
        from.get().y - e.translationY * scale,
      );
      x.set(crop.originX + crop.width / 2);
      y.set(crop.originY + crop.height / 2);
    });
  const pinch = Gesture.Pinch()
    .onStart(() => startZoom.set(zoom.get()))
    .onUpdate((e) => resize(startZoom.get() * e.scale));
  const style = useAnimatedStyle(() => {
    const rect = frame(w, h, ratio, zoom.value, x.value, y.value);
    const scale = size / rect.width;
    return {
      width: w * scale,
      height: h * scale,
      left: -rect.originX * scale,
      top: -rect.originY * scale,
    };
  });
  useImperativeHandle(ref, () => ({
    read: () => frame(w, h, ratio, zoom.get(), x.get(), y.get()),
  }));
  return (
    <View style={{ gap: 10 }}>
      <Text style={{ color: colors.secondary, fontSize: 12, fontWeight: '600' }}>Landscape</Text>
      <GestureDetector gesture={Gesture.Simultaneous(pinch, pan)}>
        <View
          onLayout={(e) => setSize(e.nativeEvent.layout.width)}
          style={[styles.frame, { aspectRatio: ratio }]}
        >
          <Animated.View style={[{ position: 'absolute' }, style]}>
            <Image source={{ uri: photo.uri }} contentFit="fill" style={StyleSheet.absoluteFill} />
          </Animated.View>
        </View>
      </GestureDetector>
      <View style={styles.controls}>
        <Text style={{ color: colors.secondary, fontSize: 11, flex: 1 }}>
          Drag to frame your photo
        </Text>
        {(
          [
            ['minus', 'Zoom out', () => resize(zoom.get() / 1.25)],
            ['plus', 'Zoom in', () => resize(zoom.get() * 1.25)],
            ['rotate-ccw', 'Reset crop', reset],
            ['trash-2', 'Remove photo', onRemove],
          ] as const
        ).map(([icon, label, action]) => (
          <Pressable
            style={styles.tool}
            key={icon}
            accessibilityRole="button"
            accessibilityLabel={label}
            onPress={action}
          >
            <Feather
              name={icon}
              size={18}
              color={icon === 'trash-2' ? colors.error : colors.brandDeep}
            />
          </Pressable>
        ))}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  frame: { width: '100%', overflow: 'hidden', borderRadius: 15, backgroundColor: '#111' },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  tool: { alignItems: 'center', justifyContent: 'center', width: 40, height: 42 },
});
