import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, Share, Dimensions,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS, TRADITION_META } from '../constants/theme';
import { saveToHistory } from './HistoryScreen';

const { width } = Dimensions.get('window');

function NumberBadge({ number, label, color, large }) {
  return (
    <View style={[styles.badge, large && styles.badgeLarge, { borderColor: (color || COLORS.accent) + '60' }]}>
      <Text style={[styles.badgeNumber, large && styles.badgeNumberLarge, { color: color || COLORS.accent }]}>
        {number}
      </Text>
      {label ? <Text style={styles.badgeLabel}>{label}</Text> : null}
    </View>
  );
}

function TraditionCard({ tradKey, data, color, icon, onPress }) {
  const { t } = useTranslation();
  return (
    <TouchableOpacity style={[styles.tradCard, { borderColor: color + '40' }]} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.tradHeader}>
        <Text style={styles.tradIcon}>{icon}</Text>
        <Text style={[styles.tradName, { color }]}>{t(`traditions.${tradKey}`)}</Text>
        <Text style={styles.tradArrow}>›</Text>
      </View>
      <View style={styles.tradNumbers}>
        {tradKey === 'ankshastra' && (
          <>
            <NumberBadge number={data.moolank} label="Moolank" color={color} />
            <NumberBadge number={data.bhagyank} label="Bhagyank" color={color} />
            {data.namank && <NumberBadge number={data.namank} label="Namank" color={color} />}
          </>
        )}
        {tradKey === 'pythagorean' && (
          <>
            <NumberBadge number={data.lifePath} label="Life Path" color={color} />
            <NumberBadge number={data.expression} label="Expression" color={color} />
            <NumberBadge number={data.soulUrge} label="Soul Urge" color={color} />
          </>
        )}
        {tradKey === 'chaldean' && (
          <>
            <NumberBadge number={data.singleName} label="Name" color={color} />
            <NumberBadge number={data.dobReduced} label="DOB" color={color} />
            <NumberBadge number={data.compoundName} label="Compound" color={color} />
          </>
        )}
        {tradKey === 'kabbalah' && (
          <NumberBadge number={data.kabbalistNumber} label="Kabbalist" color={color} large />
        )}
        {tradKey === 'ethiopian' && (
          <>
            <NumberBadge number={data.birthCycle} label="Birth Cycle" color={color} />
            <NumberBadge number={data.lifeNumber} label="Life Number" color={color} />
          </>
        )}
        {tradKey === 'loShu' && (
          <View style={styles.loShuGrid}>
            {[
              [6,1,8], [7,5,3], [2,9,4]
            ].map((row, ri) => (
              <View key={ri} style={styles.loShuRow}>
                {row.map(n => (
                  <View key={n} style={[
                    styles.loShuCell,
                    { backgroundColor: data.grid[n] ? color + '30' : 'transparent',
                      borderColor: data.grid[n] ? color : COLORS.textMuted + '30' }
                  ]}>
                    <Text style={{ color: data.grid[n] ? color : COLORS.textMuted + '60', fontWeight: '700', fontSize: 14 }}>{n}</Text>
                    {data.grid[n] > 0 && <Text style={{ color, fontSize: 9 }}>×{data.grid[n]}</Text>}
                  </View>
                ))}
              </View>
            ))}
          </View>
        )}
        {tradKey === 'tamil' && (
          <>
            <NumberBadge number={data.psychicNumber} label="Psychic" color={color} />
            <NumberBadge number={data.destinyNumber} label="Destiny" color={color} />
          </>
        )}
      </View>
      {tradKey === 'ankshastra' && data.qualities_moolank && (
        <Text style={styles.tradSnippet} numberOfLines={2}>{data.qualities_moolank.quality}</Text>
      )}
      {tradKey === 'kabbalah' && (
        <Text style={styles.tradSnippet} numberOfLines={2}>{data.meaning}</Text>
      )}
      {tradKey === 'ethiopian' && (
        <Text style={styles.tradSnippet} numberOfLines={2}>{data.ancestralMessage}</Text>
      )}
      {tradKey === 'chaldean' && data.compoundMeaning && (
        <Text style={styles.tradSnippet} numberOfLines={2}>{data.compoundMeaning}</Text>
      )}
    </TouchableOpacity>
  );
}

export default function ResultsScreen({ route, navigation }) {
  const { result, entityType } = route.params;
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('overview');
  const [saved, setSaved] = useState(false);

  const isPerson = entityType === 'person';
  const traditions = result.traditions;

  async function handleSave() {
    const ok = await saveToHistory(result, entityType);
    setSaved(ok);
  }

  async function handleShare() {
    const msg = isPerson
      ? `NumeraVeda Analysis for ${result.input.fullName}\n\nCore Number: ${result.dominantNumber}\nLife Path (Pythagorean): ${traditions.pythagorean.lifePath}\nMoolank (Vedic): ${traditions.ankshastra.moolank}\nBhagyank (Vedic): ${traditions.ankshastra.bhagyank}\nKabbalah: ${traditions.kabbalah.kabbalistNumber}\nPersonal Year ${new Date().getFullYear()}: ${result.cycles.personalYear}\n\nGenerated by NumeraVeda — Free for all humanity.`
      : `NumeraVeda Analysis for ${result.input.entityName || result.input.fullName}\n\nLife Path: ${traditions.pythagorean.lifePath}\nVedic Fate: ${traditions.ankshastra.bhagyank}\n\nGenerated by NumeraVeda — Free for all humanity.`;
    await Share.share({ message: msg });
  }

  const TABS = ['overview', 'cycles', 'traditions'];

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.name}>{isPerson ? result.input.fullName : (result.input.entityName || result.input.fullName)}</Text>
        <Text style={styles.date}>{isPerson ? result.input.dateStr : result.input.foundingDateStr}</Text>
        <NumberBadge number={result.dominantNumber} label="Core Number" large />
        <Text style={styles.coreTheme}>{result.synthesis?.coreTheme}</Text>
      </View>

      {/* Tab bar */}
      <View style={styles.tabs}>
        {TABS.map(tab => (
          <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)} style={[styles.tab, activeTab===tab && styles.tabActive]}>
            <Text style={[styles.tabText, activeTab===tab && styles.tabTextActive]}>
              {tab.charAt(0).toUpperCase()+tab.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* OVERVIEW TAB */}
      {activeTab === 'overview' && (
        <View>
          {/* Synthesis */}
          <View style={styles.synthesisCard}>
            <Text style={styles.sectionTitle}>✦  Synthesis</Text>
            <Text style={styles.synthesisPhase}>{result.synthesis?.currentPhase}</Text>
            <Text style={styles.synthesisGuidance}>{result.synthesis?.guidance}</Text>
            <View style={styles.elementRow}>
              <View style={styles.elementChip}>
                <Text style={styles.elementChipText}>⬡ {result.synthesis?.element}</Text>
              </View>
            </View>
          </View>

          {/* Quick numbers */}
          <Text style={styles.sectionLabel}>Key Numbers at a Glance</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ paddingLeft: SPACING.md }}>
            <NumberBadge number={traditions.pythagorean?.lifePath} label="Life Path" />
            <NumberBadge number={traditions.ankshastra?.moolank} label="Moolank" color={COLORS.ankshastra} />
            <NumberBadge number={traditions.ankshastra?.bhagyank} label="Bhagyank" color={COLORS.ankshastra} />
            <NumberBadge number={traditions.kabbalah?.kabbalistNumber} label="Kabbalah" color={COLORS.kabbalah} />
            <NumberBadge number={traditions.tamil?.psychicNumber} label="Tamil" color={COLORS.tamil} />
          </ScrollView>

          {/* Ankshastra planet info */}
          {traditions.ankshastra?.qualities_moolank && (
            <View style={[styles.infoCard, { borderColor: COLORS.ankshastra+'40' }]}>
              <Text style={[styles.infoCardTitle, { color: COLORS.ankshastra }]}>
                🕉️  Ruling Planet: {traditions.ankshastra.planet_moolank}
              </Text>
              <Text style={styles.infoCardBody}>{traditions.ankshastra.qualities_moolank.quality}</Text>
              <View style={styles.infoRow}>
                <Text style={styles.infoChip}>⬡ {traditions.ankshastra.qualities_moolank.element}</Text>
                <Text style={styles.infoChip}>🎨 {traditions.ankshastra.qualities_moolank.lucky_color}</Text>
                <Text style={styles.infoChip}>📅 {traditions.ankshastra.qualities_moolank.lucky_day}</Text>
              </View>
            </View>
          )}

          {/* Kabbalah */}
          {traditions.kabbalah && (
            <View style={[styles.infoCard, { borderColor: COLORS.kabbalah+'40' }]}>
              <Text style={[styles.infoCardTitle, { color: COLORS.kabbalah }]}>✡  Kabbalah</Text>
              <Text style={styles.infoCardBody}>{traditions.kabbalah.meaning}</Text>
            </View>
          )}

          {/* Ethiopian */}
          {traditions.ethiopian && (
            <View style={[styles.infoCard, { borderColor: COLORS.ethiopian+'40' }]}>
              <Text style={[styles.infoCardTitle, { color: COLORS.ethiopian }]}>✝  Ethiopian (Ge'ez)</Text>
              <Text style={styles.infoCardBody}>{traditions.ethiopian.cycleMeaning}</Text>
              <Text style={[styles.infoCardBody, { fontStyle: 'italic', marginTop: 6 }]}>{traditions.ethiopian.ancestralMessage}</Text>
            </View>
          )}
        </View>
      )}

      {/* CYCLES TAB */}
      {activeTab === 'cycles' && isPerson && (
        <View>
          <Text style={styles.sectionLabel}>Current Cycles</Text>
          <View style={styles.cyclesRow}>
            <View style={styles.cycleCard}>
              <Text style={styles.cycleNum}>{result.cycles.personalYear}</Text>
              <Text style={styles.cycleLbl}>Personal Year</Text>
            </View>
            <View style={styles.cycleCard}>
              <Text style={styles.cycleNum}>{result.cycles.personalMonth}</Text>
              <Text style={styles.cycleLbl}>Personal Month</Text>
            </View>
            <View style={styles.cycleCard}>
              <Text style={styles.cycleNum}>{result.cycles.personalDay}</Text>
              <Text style={styles.cycleLbl}>Personal Day</Text>
            </View>
          </View>

          <Text style={styles.sectionLabel}>Pythagorean Pinnacles</Text>
          {traditions.pythagorean?.pinnacles?.map((p, i) => (
            <View key={i} style={styles.pinnacleRow}>
              <View style={styles.pinnacleNumber}><Text style={styles.pinnacleNum}>{p.number}</Text></View>
              <Text style={styles.pinnaclePeriod}>{p.period}</Text>
            </View>
          ))}

          <Text style={styles.sectionLabel}>Life Challenges</Text>
          {traditions.pythagorean?.challenges?.map((c, i) => (
            <View key={i} style={styles.challengeRow}>
              <Text style={styles.challengeNum}>{c.number}</Text>
              <Text style={styles.challengePhase}>{c.phase}</Text>
            </View>
          ))}

          <Text style={styles.sectionLabel}>Vedic Compatibility (Moolank)</Text>
          {traditions.ankshastra?.compatibility && (
            <View style={[styles.infoCard, { borderColor: COLORS.ankshastra+'40' }]}>
              <Text style={styles.infoCardBody}>{traditions.ankshastra.compatibility.message}</Text>
              <Text style={[styles.infoCardBody, { marginTop: 6, color: COLORS.accent }]}>
                Friendly numbers: {traditions.ankshastra.compatibility.friendly_numbers.join(', ')}
              </Text>
            </View>
          )}
        </View>
      )}

      {/* TRADITIONS TAB */}
      {activeTab === 'traditions' && (
        <View>
          <Text style={styles.sectionLabel}>All Traditions</Text>
          {TRADITION_META.map(({ key, color, icon }) => {
            const tradKey = key === 'lo_shu' ? 'loShu' : key;
            const data = traditions[tradKey];
            if (!data) return null;
            return (
              <TraditionCard
                key={key}
                tradKey={tradKey === 'loShu' ? 'lo_shu' : key}
                data={data}
                color={color}
                icon={icon}
                onPress={() => navigation.navigate('TraditionDetail', { tradKey, data, color, icon })}
              />
            );
          })}
        </View>
      )}

      {/* Share & Save */}
      <View style={styles.actionRow}>
        <TouchableOpacity style={[styles.shareBtn, { flex: 1, marginRight: 8 }]} onPress={handleShare}>
          <Text style={styles.shareBtnText}>↑  {t('results.share')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.shareBtn, { flex: 1, backgroundColor: saved ? COLORS.accent + '20' : 'transparent' }]}
          onPress={handleSave}
        >
          <Text style={styles.shareBtnText}>{saved ? '✓  Saved' : `☆  ${t('results.save')}`}</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.disclaimer}>{result.disclaimer}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  container: { paddingBottom: 60 },

  header: { alignItems: 'center', paddingHorizontal: SPACING.md, paddingTop: SPACING.xl, paddingBottom: SPACING.lg, backgroundColor: COLORS.primaryLight },
  name: { fontSize: FONTS.sizes.xl, fontWeight: '700', color: COLORS.textPrimary, textAlign: 'center' },
  date: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, marginTop: 4 },
  coreTheme: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, textAlign: 'center', marginTop: 8, paddingHorizontal: SPACING.xl },

  badge: { borderWidth: 1, borderRadius: RADIUS.md, padding: 10, margin: 6, alignItems: 'center', minWidth: 56, backgroundColor: COLORS.bgCard },
  badgeLarge: { minWidth: 72, padding: 14, marginTop: 12 },
  badgeNumber: { fontSize: FONTS.sizes.xl, fontWeight: '700' },
  badgeNumberLarge: { fontSize: FONTS.sizes.xxl },
  badgeLabel: { fontSize: 9, color: COLORS.textMuted, marginTop: 3, textTransform: 'uppercase', letterSpacing: 0.5 },

  tabs: { flexDirection: 'row', backgroundColor: COLORS.bgSheet, borderBottomWidth: 1, borderBottomColor: COLORS.primaryMid },
  tab: { flex: 1, paddingVertical: 12, alignItems: 'center' },
  tabActive: { borderBottomWidth: 2, borderBottomColor: COLORS.accent },
  tabText: { color: COLORS.textMuted, fontSize: FONTS.sizes.sm },
  tabTextActive: { color: COLORS.accent, fontWeight: '600' },

  sectionLabel: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, letterSpacing: 2, textTransform: 'uppercase', margin: SPACING.md, marginBottom: 8 },
  sectionTitle: { fontSize: FONTS.sizes.sm, color: COLORS.accent, fontWeight: '600', marginBottom: 10, letterSpacing: 1 },

  synthesisCard: { margin: SPACING.md, backgroundColor: COLORS.bgCard, borderRadius: RADIUS.lg, padding: SPACING.md, borderWidth: 1, borderColor: COLORS.accent+'30', ...SHADOWS.glow },
  synthesisPhase: { fontSize: FONTS.sizes.md, color: COLORS.textPrimary, lineHeight: 22 },
  synthesisGuidance: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, marginTop: 8, lineHeight: 20 },
  elementRow: { flexDirection: 'row', marginTop: 10 },
  elementChip: { backgroundColor: COLORS.primary, borderRadius: RADIUS.full, paddingHorizontal: 10, paddingVertical: 4, marginRight: 8 },
  elementChipText: { color: COLORS.accent, fontSize: FONTS.sizes.xs },

  infoCard: { margin: SPACING.md, marginTop: 6, backgroundColor: COLORS.bgCard, borderRadius: RADIUS.md, padding: SPACING.md, borderWidth: 1 },
  infoCardTitle: { fontSize: FONTS.sizes.sm, fontWeight: '700', marginBottom: 8, letterSpacing: 0.5 },
  infoCardBody: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, lineHeight: 20 },
  infoRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 10, gap: 6 },
  infoChip: { backgroundColor: COLORS.primary, color: COLORS.textSecondary, fontSize: FONTS.sizes.xs, paddingHorizontal: 8, paddingVertical: 4, borderRadius: RADIUS.full },

  cyclesRow: { flexDirection: 'row', justifyContent: 'space-around', padding: SPACING.md },
  cycleCard: { alignItems: 'center', backgroundColor: COLORS.bgCard, borderRadius: RADIUS.md, padding: SPACING.md, width: (width-SPACING.md*2-24)/3, borderWidth:1, borderColor: COLORS.accent+'30' },
  cycleNum: { fontSize: FONTS.sizes.xxl, fontWeight: '700', color: COLORS.accent },
  cycleLbl: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, marginTop: 4, textAlign: 'center' },

  pinnacleRow: { flexDirection:'row', alignItems:'center', marginHorizontal: SPACING.md, marginBottom: 8, backgroundColor: COLORS.bgCard, borderRadius: RADIUS.md, padding: 10 },
  pinnacleNumber: { width: 36, height: 36, borderRadius: 18, backgroundColor: COLORS.pythagorean+'30', alignItems:'center', justifyContent:'center', marginRight: 12 },
  pinnacleNum: { color: COLORS.pythagorean, fontWeight: '700' },
  pinnaclePeriod: { color: COLORS.textSecondary, fontSize: FONTS.sizes.sm },

  challengeRow: { flexDirection:'row', alignItems:'center', marginHorizontal: SPACING.md, marginBottom: 6, backgroundColor: COLORS.bgCard, borderRadius: RADIUS.sm, padding: 10 },
  challengeNum: { fontSize: FONTS.sizes.xl, fontWeight: '700', color: COLORS.danger, width: 36, textAlign: 'center' },
  challengePhase: { color: COLORS.textSecondary, fontSize: FONTS.sizes.sm, marginLeft: 10 },

  tradCard: { margin: SPACING.md, marginBottom: 0, backgroundColor: COLORS.bgCard, borderRadius: RADIUS.lg, padding: SPACING.md, borderWidth: 1 },
  tradHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  tradIcon: { fontSize: 20, marginRight: 8 },
  tradName: { flex: 1, fontWeight: '600', fontSize: FONTS.sizes.md },
  tradArrow: { color: COLORS.textMuted, fontSize: 22 },
  tradNumbers: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' },
  tradSnippet: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, marginTop: 8, lineHeight: 16 },

  loShuGrid: { padding: 4 },
  loShuRow: { flexDirection: 'row' },
  loShuCell: { width: 38, height: 38, margin: 2, borderWidth: 1, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },

  shareBtn: { margin: SPACING.md, marginTop: SPACING.xl, borderWidth: 1, borderColor: COLORS.accent, borderRadius: RADIUS.full, paddingVertical: 14, alignItems: 'center' },
  actionRow: { flexDirection: 'row', marginHorizontal: SPACING.md, marginTop: SPACING.xl },
  shareBtnText: { color: COLORS.accent, fontWeight: '600', letterSpacing: 1 },

  disclaimer: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, textAlign: 'center', marginHorizontal: SPACING.xl, marginTop: SPACING.md, lineHeight: 18 },
});
