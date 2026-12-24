import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { useColors, createThemedStyles } from '../../theme/tokens';

export function ScreenHeader({
  title,
  subtitle,
  back = false,
  right,
  style,
}: {
  title: string;
  subtitle?: string;
  back?: boolean;
  right?: React.ReactNode;
  style?: object;
}) {
  const colors = useColors();
  const styles = useStyles();
  return (
    <View style={[styles.row, style]}>
      {back && (
        <Pressable
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/(tabs)'))}
          accessibilityLabel="Go back"
          style={styles.back}
        >
          <Feather name="arrow-left" size={20} color={colors.ink} />
        </Pressable>
      )}
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
      {right}
    </View>
  );
}

export function GlassSurface({ children, style }: { children: React.ReactNode; style?: object }) {
  const styles = useStyles();
  return <View style={[styles.glass, style]}>{children}</View>;
}

const useStyles = createThemedStyles((colors) => ({
  row: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    paddingHorizontal: 21,
  },
  back: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  title: { color: colors.ink, fontSize: 22, fontWeight: '700', letterSpacing: -0.55 },
  subtitle: { color: colors.secondary, fontSize: 11, marginTop: 2 },
  glass: {
    backgroundColor: colors.glass,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.glassEdge,
    shadowColor: '#173927',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 2,
  },
}));
