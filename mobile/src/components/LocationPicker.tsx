import { useState } from 'react';
import { Feather } from '@expo/vector-icons';
import {
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import countries from 'country-list/data.json';
import { useColors, createThemedStyles } from '../theme/tokens';

const regions = countries
  .map(({ code, name }) => ({ code, name: name.replace(' (the)', '') }))
  .sort((a, b) => a.name.localeCompare(b.name));
function normalize(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
}
export function LocationPicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const colors = useColors();
  const styles = useStyles();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [city, setCity] = useState('');
  const save = (place: string) => {
    onChange(place);
    setOpen(false);
  };
  const results = regions.filter(
    (r) =>
      normalize(r.name).includes(normalize(query)) || r.code.toLowerCase() === normalize(query),
  );
  return (
    <>
      <Pressable
        accessibilityRole="button"
        style={styles.row}
        onPress={() => {
          setCity('');
          setQuery('');
          setOpen(true);
        }}
      >
        <Feather name="map-pin" color={colors.brand} size={19} />
        <View style={{ flex: 1, gap: 4 }}>
          <Text style={styles.title}>Location</Text>
          <Text style={styles.label}>{value || 'Add a location'}</Text>
        </View>
        <Feather name="chevron-right" color={colors.secondary} size={18} />
      </Pressable>
      <Modal visible={open} animationType="slide" onRequestClose={() => setOpen(false)}>
        <SafeAreaView style={{ flex: 1, backgroundColor: colors.canvas }}>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            style={{ flex: 1, paddingHorizontal: 20 }}
          >
            <View style={styles.row}>
              <Pressable
                accessibilityLabel="Cancel location"
                hitSlop={12}
                onPress={() => setOpen(false)}
              >
                <Feather name="x" size={22} color={colors.ink} />
              </Pressable>
              <Text style={[styles.title, { flex: 1 }]}>Choose location</Text>
              <Pressable hitSlop={10} onPress={() => save('')}>
                <Text style={styles.label}>Remove</Text>
              </Pressable>
            </View>
            <TextInput
              value={city}
              onChangeText={setCity}
              maxLength={80}
              placeholder="City, town or place (optional)"
              accessibilityLabel="City or place"
              placeholderTextColor={colors.muted}
              style={styles.input}
            />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Find a country or region"
              accessibilityLabel="Find a country or region"
              placeholderTextColor={colors.muted}
              style={styles.input}
            />
            {city.trim() ? (
              <Pressable style={styles.row} onPress={() => save(city.trim())}>
                <Text style={styles.title}>Use {city.trim()}</Text>
              </Pressable>
            ) : null}
            <FlatList
              keyboardShouldPersistTaps="handled"
              data={results}
              keyExtractor={(r) => r.code}
              ListEmptyComponent={
                <Text style={styles.label}>Try another country or a two-letter country code.</Text>
              }
              renderItem={({ item }) => (
                <Pressable
                  style={styles.row}
                  onPress={() => save([city.trim(), item.name].filter(Boolean).join(', '))}
                >
                  <Text style={styles.label}>{item.code}</Text>
                  <Text style={[styles.title, { flex: 1 }]}>{item.name}</Text>
                </Pressable>
              )}
            />
          </KeyboardAvoidingView>
        </SafeAreaView>
      </Modal>
    </>
  );
}
const useStyles = createThemedStyles((colors) => ({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    minHeight: 54,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  title: { fontWeight: '600', fontSize: 14, color: colors.ink },
  label: { color: colors.secondary, fontSize: 12 },
  input: {
    backgroundColor: colors.surface,
    color: colors.ink,
    padding: 14,
    borderRadius: 14,
    marginVertical: 6,
  },
}));
