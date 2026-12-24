import { useEffect, useRef } from 'react';
import { Pressable, StyleSheet } from 'react-native';

type Props = {
  active: boolean;
  playing: boolean;
  onTap: () => void;
  onDoubleTap: () => void;
  onHold: (left: boolean) => void;
  onRelease: () => void;
};

export function ReelControls({ active, playing, onTap, onDoubleTap, onHold, onRelease }: Props) {
  const width = useRef(0);
  const holding = useRef(false);
  const startY = useRef(0);
  const moved = useRef(false);
  const pending = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (pending.current !== null) clearTimeout(pending.current);
      pending.current = null;
    },
    [active],
  );

  // A native scroll can cancel a Pressable before onPress fires. Never claim a pan.
  return (
    <Pressable
      disabled={!active}
      accessibilityRole="button"
      accessibilityLabel={playing ? 'Pause reel' : 'Play reel'}
      accessibilityHint="Double tap to like, hold right for double speed or left to rewind ten seconds"
      onLayout={(event) => {
        width.current = event.nativeEvent.layout.width;
      }}
      style={StyleSheet.absoluteFill}
      delayLongPress={350}
      onTouchStart={({ nativeEvent }) => {
        startY.current = nativeEvent.pageY;
        moved.current = false;
      }}
      onTouchMove={({ nativeEvent }) => {
        if (Math.abs(nativeEvent.pageY - startY.current) > 10) moved.current = true;
      }}
      onLongPress={(event) => {
        if (moved.current) return;
        holding.current = true;
        onHold(event.nativeEvent.locationX < width.current / 2);
      }}
      onPressOut={() => {
        if (!holding.current) return;
        holding.current = false;
        onRelease();
      }}
      onPress={() => {
        if (moved.current) return;
        if (pending.current !== null) {
          clearTimeout(pending.current);
          pending.current = null;
          onDoubleTap();
          return;
        }
        pending.current = setTimeout(() => {
          pending.current = null;
          onTap();
        }, 240);
      }}
    />
  );
}
