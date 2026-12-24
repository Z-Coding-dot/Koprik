import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, Text, TextInput, View } from 'react-native';
import { useColors, createThemedStyles, radius } from '../../theme/tokens';

export function AuthFrame({
  title,
  subtitle,
  children,
  back = true,
  onBack,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  back?: boolean;
  onBack?: () => void;
}) {
  const colors = useColors();
  const styles = useStyles();
  const handleBack = () => {
    if (onBack) {
      onBack();
      return;
    }
    if (router.canGoBack()) router.back();
    else router.replace('/(auth)/sign-in');
  };
  return (
    <View style={styles.frame}>
      <View style={styles.top}>
        {back && (
          <Pressable
            onPress={handleBack}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            hitSlop={8}
            style={styles.back}
          >
            <Feather name="arrow-left" size={19} color={colors.ink} />
          </Pressable>
        )}
        <View style={styles.brand}>
          <Image
            source={require('../../../assets/images/logo/Silm-transparent.png')}
            contentFit="contain"
            style={styles.logo}
          />
          <Text style={styles.brandText}>SILM</Text>
        </View>
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
      {children}
    </View>
  );
}

export function AuthField({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
  keyboardType = 'default',
  hint,
  right,
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'phone-pad';
  hint?: string;
  right?: React.ReactNode;
}) {
  const styles = useStyles();
  return (
    <View style={styles.fieldWrap}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.field}>
        <TextInput
          underlineColorAndroid="transparent"
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#9AA69D"
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize="none"
          style={styles.input}
          accessibilityLabel={label}
        />
        {right}
      </View>
      {hint && <Text style={styles.hint}>{hint}</Text>}
    </View>
  );
}

export const useAuthStyles = createThemedStyles((colors) => ({
  form: { marginTop: 25, gap: 16 },
  error: { color: '#B34F43', fontSize: 11, lineHeight: 16 },
  link: { color: colors.brand, fontSize: 11, fontWeight: '600' },
  divider: { height: 1, backgroundColor: colors.line, marginVertical: 21 },
  foot: { color: colors.secondary, fontSize: 11, textAlign: 'center' },
}));

const useStyles = createThemedStyles((colors) => ({
  frame: { flex: 1, paddingHorizontal: 24, paddingTop: 12 },
  top: {
    minHeight: 45,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 28,
  },
  back: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: { marginLeft: 'auto', flexDirection: 'row', alignItems: 'center', gap: 7 },
  logo: { width: 27, height: 27, borderRadius: 9 },
  brandText: { color: colors.ink, fontSize: 16, fontWeight: '700', letterSpacing: -0.4 },
  title: { color: colors.ink, fontSize: 27, letterSpacing: -0.8, fontWeight: '700' },
  subtitle: { color: colors.secondary, fontSize: 12, lineHeight: 18, marginTop: 6, maxWidth: 310 },
  fieldWrap: { gap: 7 },
  label: { color: colors.ink, fontSize: 10, fontWeight: '600' },
  field: {
    minHeight: 50,
    borderRadius: radius.md,
    backgroundColor: colors.surface,

    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
  },
  hint: { color: colors.secondary, fontSize: 11, lineHeight: 16 },
  input: {
    borderWidth: 0,
    outlineWidth: 0,
    flex: 1,
    minHeight: 48,
    fontSize: 12,
    color: colors.ink,
  },
}));
