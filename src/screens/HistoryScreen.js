import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { COLORS, FONTS, SPACING, RADIUS } from '../constants/theme';

const STORAGE_KEY = 'numeraveda_history';

const ENTITY_ICONS = { person:'👤', nation:'🌍', organisation:'🏛️', company:'🏢', market:'📈' };

export async function saveToHistory(result, entityType) {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    const list = raw ? JSON.parse(raw) : [];
    const entry = {
      id: Date.now().toString(),
      entityType,
      name: result.input.fullName || result.input.entityName,
      date: result.input.dateStr || result.input.foundingDateStr,
      dominantNumber: result.dominantNumber,
      savedAt: new Date().toISOString(),
      result,
    };
    list.unshift(entry);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 50)));
    return true;
  } catch (e) {
    return false;
  }
}

export default function HistoryScreen({ navigation }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadHistory = useCallback(async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      setHistory(raw ? JSON.parse(raw) : []);
    } catch (e) {
      setHistory([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(useCallback(() => { loadHistory(); }, [loadHistory]));

  function handleClear() {
    Alert.alert(
      'Clear History',
      'Remove all saved analyses? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear', style: 'destructive', onPress: async () => {
          await AsyncStorage.removeItem(STORAGE_KEY);
          setHistory([]);
        }},
      ]
    );
  }

  function handleDelete(id) {
    const updated = history.filter(h => h.id !== id);
    setHistory(updated);
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }

  function openEntry(entry) {
    navigation.navigate('Results', { result: entry.result, entityType: entry.entityType });
  }

  if (loading) return <View style={styles.root} />;

  if (history.length === 0) {
    return (
      <View style={[styles.root, styles.emptyRoot]}>
        <Text style={styles.emptyIcon}>📜</Text>
        <Text style={styles.emptyTitle}>No saved readings yet</Text>
        <Text style={styles.emptySubtitle}>
          Analyses you save will appear here for quick access later.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>Saved Readings</Text>
        <TouchableOpacity onPress={handleClear}>
          <Text style={styles.clearLink}>Clear all</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={history}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: SPACING.md, paddingBottom: 60 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => openEntry(item)} onLongPress={() => handleDelete(item.id)}>
            <Text style={styles.cardIcon}>{ENTITY_ICONS[item.entityType] || '🔢'}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardName}>{item.name}</Text>
              <Text style={styles.cardDate}>{item.date}</Text>
            </View>
            <View style={styles.cardBadge}>
              <Text style={styles.cardBadgeText}>{item.dominantNumber}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  emptyRoot: { alignItems: 'center', justifyContent: 'center', padding: SPACING.xl },
  emptyIcon: { fontSize: 48, marginBottom: SPACING.md },
  emptyTitle: { color: COLORS.textPrimary, fontSize: FONTS.sizes.md, fontWeight: '600' },
  emptySubtitle: { color: COLORS.textMuted, fontSize: FONTS.sizes.sm, textAlign: 'center', marginTop: 8 },

  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: SPACING.md, paddingTop: SPACING.lg },
  headerTitle: { color: COLORS.textPrimary, fontSize: FONTS.sizes.lg, fontWeight: '700' },
  clearLink: { color: COLORS.danger, fontSize: FONTS.sizes.sm },

  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.bgCard, borderRadius: RADIUS.md, padding: SPACING.md, marginBottom: 10, borderWidth: 1, borderColor: COLORS.primaryMid },
  cardIcon: { fontSize: 26, marginRight: 12 },
  cardName: { color: COLORS.textPrimary, fontSize: FONTS.sizes.md, fontWeight: '600' },
  cardDate: { color: COLORS.textMuted, fontSize: FONTS.sizes.xs, marginTop: 2 },
  cardBadge: { backgroundColor: COLORS.accent + '20', borderRadius: RADIUS.full, width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  cardBadgeText: { color: COLORS.accent, fontWeight: '700' },
});
