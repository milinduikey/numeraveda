import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, Dimensions, StatusBar,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../constants/theme';

const { width } = Dimensions.get('window');

const ENTITY_TYPES = [
  { key: 'person',       icon: '👤', color: '#4A90D9', gradient: ['#1a3a6a','#0D0A24'] },
  { key: 'nation',       icon: '🌍', color: '#27AE60', gradient: ['#1a4a2a','#0D0A24'] },
  { key: 'organisation', icon: '🏛️', color: '#9B59B6', gradient: ['#3a1a5a','#0D0A24'] },
  { key: 'company',      icon: '🏢', color: '#E8A020', gradient: ['#4a3010','#0D0A24'] },
  { key: 'market',       icon: '📈', color: '#E74C3C', gradient: ['#4a1a1a','#0D0A24'] },
];

const TRADITIONS = ['🕉️ Ankshastra', '△ Pythagorean', '✦ Chaldean', '✡ Kabbalah', '✝ Ethiopian', '☰ Lo Shu', '॰ Tamil'];

export default function HomeScreen({ navigation }) {
  const { t } = useTranslation();

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Hero */}
        <View style={styles.hero}>
          <Text style={styles.heroGlyph}>𝟫</Text>
          <Text style={styles.heroTitle}>{t('app_name')}</Text>
          <Text style={styles.heroTagline}>{t('tagline')}</Text>

          {/* Scrolling tradition ribbon */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.ribbon}>
            {TRADITIONS.map((trad, i) => (
              <View key={i} style={styles.ribbonChip}>
                <Text style={styles.ribbonText}>{trad}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Entity cards */}
        <Text style={styles.sectionLabel}>{t('home.choose_entity')}</Text>
        <View style={styles.grid}>
          {ENTITY_TYPES.map(entity => (
            <TouchableOpacity
              key={entity.key}
              style={[styles.card, { borderColor: entity.color + '55' }]}
              onPress={() => navigation.navigate('Input', { entityType: entity.key })}
              activeOpacity={0.75}
            >
              <Text style={styles.cardIcon}>{entity.icon}</Text>
              <Text style={[styles.cardLabel, { color: entity.color }]}>
                {t(`home.${entity.key}`)}
              </Text>
              <View style={[styles.cardDot, { backgroundColor: entity.color }]} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Free notice */}
        <View style={styles.freeNote}>
          <Text style={styles.freeNoteText}>
            🌐  Free for all people of the world · No ads · No charges · No data collection
          </Text>
        </View>

        <Text style={styles.disclaimer}>{t('disclaimer')}</Text>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { paddingBottom: 40 },

  hero: { alignItems: 'center', paddingTop: 60, paddingBottom: 24, paddingHorizontal: SPACING.xl },
  heroGlyph: { fontSize: FONTS.sizes.hero, color: COLORS.accent, fontWeight: '700', opacity: 0.15, position: 'absolute', top: 20 },
  heroTitle: { fontSize: FONTS.sizes.xxl, fontWeight: '700', color: COLORS.textPrimary, letterSpacing: 2, marginTop: 16 },
  heroTagline: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, marginTop: 6, letterSpacing: 1.5, textTransform: 'uppercase' },

  ribbon: { marginTop: 20, flexDirection: 'row' },
  ribbonChip: {
    borderWidth: 1, borderColor: COLORS.accent + '40',
    borderRadius: RADIUS.full, paddingHorizontal: 12, paddingVertical: 5,
    marginRight: 8, backgroundColor: COLORS.primaryLight,
  },
  ribbonText: { fontSize: FONTS.sizes.xs, color: COLORS.accentLight },

  sectionLabel: {
    fontSize: FONTS.sizes.xs, color: COLORS.textMuted, letterSpacing: 2,
    textTransform: 'uppercase', marginHorizontal: SPACING.md, marginTop: SPACING.xl, marginBottom: SPACING.md,
  },

  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: SPACING.md, gap: 12 },
  card: {
    width: (width - SPACING.md * 2 - 12) / 2,
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    padding: SPACING.md,
    alignItems: 'center',
    minHeight: 110,
    justifyContent: 'center',
    ...SHADOWS.card,
  },
  cardIcon: { fontSize: 32, marginBottom: 8 },
  cardLabel: { fontSize: FONTS.sizes.sm, fontWeight: '600', textAlign: 'center' },
  cardDot: { width: 6, height: 6, borderRadius: 3, marginTop: 10 },

  freeNote: {
    margin: SPACING.md,
    marginTop: SPACING.xl,
    padding: SPACING.md,
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.accent + '30',
  },
  freeNoteText: { color: COLORS.textSecondary, fontSize: FONTS.sizes.xs, textAlign: 'center', lineHeight: 18 },

  disclaimer: {
    fontSize: FONTS.sizes.xs, color: COLORS.textMuted,
    textAlign: 'center', marginHorizontal: SPACING.xl, marginTop: SPACING.md,
  },
});
