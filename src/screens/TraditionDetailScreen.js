import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { COLORS, FONTS, SPACING, RADIUS } from '../constants/theme';

function Row({ label, value }) {
  if (value === null || value === undefined || value === '') return null;
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{String(value)}</Text>
    </View>
  );
}

export default function TraditionDetailScreen({ route }) {
  const { tradKey, data, color, icon } = route.params;

  function renderByTradition() {
    switch (tradKey) {
      case 'ankshastra':
        return (
          <>
            <Row label="Moolank (Birth Number)" value={data.moolank} />
            <Row label="Ruling Planet (Moolank)" value={data.planet_moolank} />
            <Row label="Bhagyank (Fate Number)" value={data.bhagyank} />
            <Row label="Ruling Planet (Bhagyank)" value={data.planet_bhagyank} />
            <Row label="Namank (Name Number)" value={data.namank} />
            <Row label="Compound (raw)" value={data.compound} />
            <Row label="Master Number" value={data.isMasterNumber ? 'Yes' : 'No'} />
            {data.qualities_moolank && (
              <View style={styles.descBlock}>
                <Text style={styles.descTitle}>Moolank Qualities</Text>
                <Text style={styles.descText}>{data.qualities_moolank.quality}</Text>
                <Row label="Element" value={data.qualities_moolank.element} />
                <Row label="Deity" value={data.qualities_moolank.deity} />
                <Row label="Lucky Colour" value={data.qualities_moolank.lucky_color} />
                <Row label="Lucky Day" value={data.qualities_moolank.lucky_day} />
              </View>
            )}
            {data.compatibility && (
              <View style={styles.descBlock}>
                <Text style={styles.descTitle}>Compatibility</Text>
                <Text style={styles.descText}>{data.compatibility.message}</Text>
                <Row label="Friendly Numbers" value={data.compatibility.friendly_numbers?.join(', ')} />
              </View>
            )}
          </>
        );

      case 'pythagorean':
        return (
          <>
            <Row label="Life Path" value={data.lifePath} />
            <Row label="Expression" value={data.expression} />
            <Row label="Soul Urge" value={data.soulUrge} />
            <Row label="Personality" value={data.personality} />
            <Row label="Birthday Number" value={data.birthdayNumber} />
            <Row label="Master Number" value={data.masterMeaning} />
            {data.pinnacles && (
              <View style={styles.descBlock}>
                <Text style={styles.descTitle}>Pinnacles</Text>
                {data.pinnacles.map((p, i) => (
                  <Row key={i} label={p.period} value={p.number} />
                ))}
              </View>
            )}
            {data.challenges && (
              <View style={styles.descBlock}>
                <Text style={styles.descTitle}>Challenges</Text>
                {data.challenges.map((c, i) => (
                  <Row key={i} label={c.phase} value={c.number} />
                ))}
              </View>
            )}
          </>
        );

      case 'chaldean':
        return (
          <>
            <Row label="Compound Name Number" value={data.compoundName} />
            <Row label="Single Name Number" value={data.singleName} />
            <Row label="DOB Sum" value={data.dobSum} />
            <Row label="DOB Reduced" value={data.dobReduced} />
            <Row label="Master Number" value={data.isMaster} />
            {data.compoundMeaning && (
              <View style={styles.descBlock}>
                <Text style={styles.descTitle}>Compound Meaning</Text>
                <Text style={styles.descText}>{data.compoundMeaning}</Text>
              </View>
            )}
          </>
        );

      case 'kabbalah':
        return (
          <>
            <Row label="Raw Value" value={data.rawValue} />
            <Row label="Kabbalist Number" value={data.kabbalistNumber} />
            <View style={styles.descBlock}>
              <Text style={styles.descTitle}>Meaning</Text>
              <Text style={styles.descText}>{data.meaning}</Text>
            </View>
          </>
        );

      case 'ethiopian':
        return (
          <>
            <Row label="Birth Cycle" value={data.birthCycle} />
            <Row label="Life Number" value={data.lifeNumber} />
            <View style={styles.descBlock}>
              <Text style={styles.descTitle}>Cycle Meaning</Text>
              <Text style={styles.descText}>{data.cycleMeaning}</Text>
            </View>
            <View style={styles.descBlock}>
              <Text style={styles.descTitle}>Ancestral Message</Text>
              <Text style={[styles.descText, { fontStyle: 'italic' }]}>{data.ancestralMessage}</Text>
            </View>
          </>
        );

      case 'loShu':
        return (
          <>
            <View style={styles.descBlock}>
              <Text style={styles.descTitle}>Dominant Numbers</Text>
              {data.dominantInterpretations?.map((d, i) => (
                <Row key={i} label={`${d.number} (${d.element})`} value={d.area} />
              ))}
            </View>
            <View style={styles.descBlock}>
              <Text style={styles.descTitle}>Missing Numbers — Lessons</Text>
              {data.missingInterpretations?.map((m, i) => (
                <View key={i} style={{ marginBottom: 10 }}>
                  <Row label={`Number ${m.number}`} value={m.area} />
                  <Text style={styles.descText}>{m.remedy}</Text>
                </View>
              ))}
            </View>
          </>
        );

      case 'tamil':
        return (
          <>
            <Row label="Psychic Number" value={data.psychicNumber} />
            <Row label="Destiny Number" value={data.destinyNumber} />
            <Row label="Name Number" value={data.nameNumber} />
            <Row label="Compound DOB" value={data.compoundDob} />
            {data.compoundMeaning && (
              <View style={styles.descBlock}>
                <Text style={styles.descTitle}>Compound Meaning</Text>
                <Text style={styles.descText}>{data.compoundMeaning}</Text>
              </View>
            )}
            {data.psychicMeaning && (
              <View style={styles.descBlock}>
                <Text style={styles.descTitle}>Psychic Number Quality</Text>
                <Text style={styles.descText}>{data.psychicMeaning.quality}</Text>
              </View>
            )}
          </>
        );

      default:
        return <Text style={styles.descText}>No detailed data available.</Text>;
    }
  }

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.icon}>{icon}</Text>
        <Text style={[styles.title, { color }]}>{data.tradition}</Text>
      </View>
      <View style={styles.body}>
        {renderByTradition()}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  container: { paddingBottom: 60 },
  header: { alignItems: 'center', paddingVertical: SPACING.xl },
  icon: { fontSize: 44 },
  title: { fontSize: FONTS.sizes.lg, fontWeight: '700', marginTop: 8 },
  body: { paddingHorizontal: SPACING.md },

  row: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: COLORS.primaryMid,
  },
  rowLabel: { color: COLORS.textSecondary, fontSize: FONTS.sizes.sm, flex: 1.4 },
  rowValue: { color: COLORS.textPrimary, fontSize: FONTS.sizes.sm, fontWeight: '600', flex: 1, textAlign: 'right' },

  descBlock: { marginTop: SPACING.lg, backgroundColor: COLORS.bgCard, borderRadius: RADIUS.md, padding: SPACING.md },
  descTitle: { color: COLORS.accent, fontSize: FONTS.sizes.sm, fontWeight: '700', marginBottom: 8, letterSpacing: 0.5 },
  descText: { color: COLORS.textSecondary, fontSize: FONTS.sizes.sm, lineHeight: 20 },
});
