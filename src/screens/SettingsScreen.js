import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Linking } from 'react-native';
import { useTranslation } from 'react-i18next';
import i18n, { LANGUAGES } from '../i18n';
import { COLORS, FONTS, SPACING, RADIUS } from '../constants/theme';

export default function SettingsScreen() {
  const { t } = useTranslation();
  const currentLang = i18n.language;

  function changeLanguage(code) {
    i18n.changeLanguage(code);
  }

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.container}>
      <Text style={styles.pageTitle}>{t('nav.settings')}</Text>

      {/* Language */}
      <Text style={styles.sectionLabel}>{t('settings.language')}</Text>
      <View style={styles.langGrid}>
        {LANGUAGES.map(lang => (
          <TouchableOpacity
            key={lang.code}
            style={[styles.langChip, currentLang === lang.code && styles.langChipActive]}
            onPress={() => changeLanguage(lang.code)}
          >
            <Text style={[styles.langChipText, currentLang === lang.code && styles.langChipTextActive]}>
              {lang.native}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* About */}
      <Text style={styles.sectionLabel}>{t('settings.about')}</Text>
      <View style={styles.card}>
        <Text style={styles.cardText}>{t('settings.about_text')}</Text>
      </View>

      {/* Free & Open notice */}
      <View style={[styles.card, styles.highlightCard]}>
        <Text style={styles.highlightTitle}>🌐  Free for All Humanity</Text>
        <Text style={styles.cardText}>
          NumeraVeda is offered without cost, without advertisements, and without data monetisation —
          a gift of ancient wisdom made accessible to every person on Earth, regardless of means.
        </Text>
      </View>

      {/* Disclaimer */}
      <Text style={styles.sectionLabel}>Disclaimer</Text>
      <View style={[styles.card, styles.disclaimerCard]}>
        <Text style={styles.disclaimerText}>{t('settings.disclaimer_full')}</Text>
      </View>

      {/* Version */}
      <Text style={styles.version}>NumeraVeda v1.0.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  container: { padding: SPACING.md, paddingBottom: 60 },
  pageTitle: { fontSize: FONTS.sizes.xl, fontWeight: '700', color: COLORS.textPrimary, marginTop: SPACING.lg, marginBottom: SPACING.lg },
  sectionLabel: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, letterSpacing: 2, textTransform: 'uppercase', marginTop: SPACING.lg, marginBottom: 10 },

  langGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  langChip: { borderWidth: 1, borderColor: COLORS.primaryMid, borderRadius: RADIUS.full, paddingHorizontal: 14, paddingVertical: 8, backgroundColor: COLORS.bgCard },
  langChipActive: { backgroundColor: COLORS.accent, borderColor: COLORS.accent },
  langChipText: { color: COLORS.textSecondary, fontSize: FONTS.sizes.sm },
  langChipTextActive: { color: COLORS.textOnAccent, fontWeight: '700' },

  card: { backgroundColor: COLORS.bgCard, borderRadius: RADIUS.md, padding: SPACING.md, borderWidth: 1, borderColor: COLORS.primaryMid },
  cardText: { color: COLORS.textSecondary, fontSize: FONTS.sizes.sm, lineHeight: 20 },

  highlightCard: { borderColor: COLORS.accent + '40', backgroundColor: COLORS.primaryLight, marginTop: SPACING.lg },
  highlightTitle: { color: COLORS.accent, fontWeight: '700', fontSize: FONTS.sizes.md, marginBottom: 8 },

  disclaimerCard: { borderColor: COLORS.danger + '30' },
  disclaimerText: { color: COLORS.textMuted, fontSize: FONTS.sizes.xs, lineHeight: 18, fontStyle: 'italic' },

  version: { textAlign: 'center', color: COLORS.textMuted, fontSize: FONTS.sizes.xs, marginTop: SPACING.xl },
});
