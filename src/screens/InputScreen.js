import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, Platform, Alert,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { COLORS, FONTS, SPACING, RADIUS } from '../constants/theme';
import { analyseHuman, analyseEntity } from '../engine/NumerologyEngine';

const ENTITY_LABELS = {
  person:       { nameLabel: 'input.full_name',    dateLabel: 'input.birth_date' },
  nation:       { nameLabel: 'input.entity_name',  dateLabel: 'input.founding_date' },
  organisation: { nameLabel: 'input.entity_name',  dateLabel: 'input.founding_date' },
  company:      { nameLabel: 'input.entity_name',  dateLabel: 'input.founding_date' },
  market:       { nameLabel: 'input.entity_name',  dateLabel: 'input.founding_date' },
};

export default function InputScreen({ route, navigation }) {
  const { entityType = 'person' } = route.params || {};
  const { t } = useTranslation();
  const meta = ENTITY_LABELS[entityType];

  const [name, setName] = useState('');
  const [dateStr, setDateStr] = useState(''); // YYYY-MM-DD

  const ENTITY_ICONS = { person:'👤', nation:'🌍', organisation:'🏛️', company:'🏢', market:'📈' };

  function handleDateInput(text) {
    // Auto-format to YYYY-MM-DD as user types
    const digits = text.replace(/\D/g, '').slice(0, 8);
    let formatted = digits;
    if (digits.length > 4) formatted = digits.slice(0,4) + '-' + digits.slice(4);
    if (digits.length > 6) formatted = digits.slice(0,4) + '-' + digits.slice(4,6) + '-' + digits.slice(6);
    setDateStr(formatted);
  }

  function validate() {
    if (!name.trim()) { Alert.alert('Name required', 'Please enter a name.'); return false; }
    const parts = dateStr.split('-');
    if (parts.length !== 3 || parts[0].length !== 4 || parts[1].length !== 2 || parts[2].length !== 2) {
      Alert.alert('Date required', 'Please enter a valid date in YYYY-MM-DD format.'); return false;
    }
    return true;
  }

  function handleAnalyse() {
    if (!validate()) return;
    try {
      const result = entityType === 'person'
        ? analyseHuman(dateStr, name)
        : analyseEntity(dateStr, name, entityType);
      navigation.navigate('Results', { result, entityType });
    } catch (e) {
      Alert.alert('Error', 'Could not analyse. Please check your inputs.');
    }
  }

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.entityIcon}>{ENTITY_ICONS[entityType]}</Text>
        <Text style={styles.title}>{t(`home.${entityType}`)}</Text>
        <Text style={styles.subtitle}>Enter details for numerological analysis</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>{t(meta.nameLabel)}</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder={t('input.placeholder_name')}
          placeholderTextColor={COLORS.textMuted}
          autoCorrect={false}
        />

        <Text style={[styles.label, { marginTop: SPACING.lg }]}>{t(meta.dateLabel)}</Text>
        <TextInput
          style={styles.input}
          value={dateStr}
          onChangeText={handleDateInput}
          placeholder="YYYY - MM - DD"
          placeholderTextColor={COLORS.textMuted}
          keyboardType="number-pad"
          maxLength={10}
        />
        <Text style={styles.hint}>e.g. 1985-08-15 for 15 August 1985</Text>

        <Text style={[styles.label, { marginTop: SPACING.lg }]}>{t('input.tradition')}</Text>
        <View style={styles.traditionNote}>
          <Text style={styles.traditionNoteText}>
            ✦  {t('input.all_traditions')}
          </Text>
        </View>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleAnalyse} activeOpacity={0.8}>
        <Text style={styles.buttonText}>{t('input.analyse')}</Text>
      </TouchableOpacity>

      <Text style={styles.disclaimer}>{t('disclaimer')}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  container: { padding: SPACING.md, paddingBottom: 60 },

  header: { alignItems: 'center', paddingVertical: SPACING.xl },
  entityIcon: { fontSize: 48 },
  title: { fontSize: FONTS.sizes.xl, fontWeight: '700', color: COLORS.textPrimary, marginTop: 8 },
  subtitle: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, marginTop: 4 },

  form: { marginTop: SPACING.lg },
  label: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 6 },
  input: {
    backgroundColor: COLORS.bgInput, borderRadius: RADIUS.md,
    borderWidth: 1, borderColor: COLORS.primaryMid,
    color: COLORS.textPrimary, fontSize: FONTS.sizes.md,
    paddingHorizontal: SPACING.md, paddingVertical: 14,
    letterSpacing: 0.5,
  },
  hint: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, marginTop: 5, marginLeft: 4 },

  traditionNote: {
    backgroundColor: COLORS.primaryLight, borderRadius: RADIUS.md,
    borderWidth: 1, borderColor: COLORS.accent + '40',
    padding: SPACING.md, alignItems: 'center',
  },
  traditionNoteText: { color: COLORS.accentLight, fontSize: FONTS.sizes.sm },

  button: {
    backgroundColor: COLORS.accent, borderRadius: RADIUS.full,
    paddingVertical: 16, alignItems: 'center',
    marginTop: SPACING.xl, marginHorizontal: SPACING.lg,
    shadowColor: COLORS.accent, shadowOffset:{width:0,height:4}, shadowOpacity:0.4, shadowRadius:12, elevation:8,
  },
  buttonText: { color: COLORS.textOnAccent, fontSize: FONTS.sizes.md, fontWeight: '700', letterSpacing: 1 },

  disclaimer: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, textAlign: 'center', marginTop: SPACING.xl, lineHeight: 18 },
});
