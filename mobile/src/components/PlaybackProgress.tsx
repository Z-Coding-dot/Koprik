import { StyleSheet, View } from 'react-native';
import Animated, { type SharedValue, useAnimatedStyle } from 'react-native-reanimated';
export function PlaybackProgress({
  progress,
  complete = false,
}: {
  progress?: SharedValue<number>;
  complete?: boolean;
}) {
  const fill = useAnimatedStyle(() => ({
    width: ((progress?.value ?? (complete ? 1 : 0)) * 100 + '%') as `${number}%`,
  }));
  return (
    <View pointerEvents="none" style={styles.track}>
      <Animated.View style={[styles.fill, fill]} />
    </View>
  );
}
const styles = StyleSheet.create({
  track: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
    backgroundColor: 'rgba(0,0,0,0.48)',
  },
  fill: { height: '100%', backgroundColor: '#fff' },
});
