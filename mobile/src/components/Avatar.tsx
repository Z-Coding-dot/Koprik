import { Image } from 'expo-image';
import { View } from 'react-native';
import { useColors } from '../theme/tokens';

type Props = { uri: string; size?: number; ring?: boolean; seen?: boolean };

export function Avatar({ uri, size = 42, ring = false, seen = false }: Props) {
  const colors = useColors();
  const image = (
    <Image
      source={{ uri }}
      cachePolicy="memory-disk"
      transition={160}
      contentFit="cover"
      style={{ width: size - (ring ? 6 : 0), height: size - (ring ? 6 : 0), borderRadius: size }}
    />
  );
  if (!ring) return image;
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: seen ? 1 : 2,
        borderColor: seen ? '#D9DFDA' : colors.brand,
        backgroundColor: colors.surface,
      }}
    >
      {image}
    </View>
  );
}
