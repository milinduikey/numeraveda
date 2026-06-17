import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, FONTS, SPACING, RADIUS } from '../constants/theme';

const TRADITIONS_LEARN = [
  {
    key: 'ankshastra', icon: '🕉️', name: 'Ankshastra (Vedic)', color: COLORS.ankshastra,
    origin: 'Ancient India — Vedic Shastra',
    granth: 'Brihat Samhita, Lal Kitab, Prasna Marga',
    summary: 'Ankshastra is the ancient Indian science of numbers rooted in Vedic tradition. Each digit 1–9 is ruled by a Graha (planet) and carries the energy of a deity. The Moolank (birth day reduced) reveals core personality, while the Bhagyank (full DOB) reveals destiny. The Namank (name number) shows how the world perceives you.',
    keyNumbers: ['Moolank: Birth day reduced to single digit', 'Bhagyank: Full date of birth reduced', 'Namank: Name value reduced'],
  },
  {
    key: 'pythagorean', icon: '△', name: 'Pythagorean (Western)', color: COLORS.pythagorean,
    origin: 'Ancient Greece — 6th century BCE',
    granth: 'Pythagoras of Samos, Theano\'s works',
    summary: 'Pythagoras taught that numbers are the essence of all things. His system assigns A=1 through Z=26, reducing names and dates to single digits. The Life Path (full DOB) is the primary number, showing the road you walk. Expression (full name) shows your potential. Soul Urge (vowels) reveals hidden desires. Personality (consonants) shows your outer mask.',
    keyNumbers: ['Life Path: Sum of full DOB', 'Expression: Full name value', 'Soul Urge: Vowels only', 'Personality: Consonants only'],
  },
  {
    key: 'chaldean', icon: '✦', name: 'Chaldean (Babylonian)', color: COLORS.chaldean,
    origin: 'Ancient Babylon (Mesopotamia)',
    granth: 'Chaldean Oracles, Berossus writings',
    summary: 'The Chaldeans of ancient Babylon developed a numerology system where letters carry vibrations derived from cosmic observation. Unlike Pythagorean, the letter-number mapping is non-sequential, based on celestial vibration. The number 9 is considered sacred and not assigned to letters. Compound numbers carry special compound meanings before final reduction.',
    keyNumbers: ['Compound Name Number: before reduction', 'Single Name: after reduction', 'Master Numbers: 11, 22, 33'],
  },
  {
    key: 'kabbalah', icon: '✡', name: 'Kabbalah (Hebrew Mysticism)', color: COLORS.kabbalah,
    origin: 'Jewish mystical tradition — 12th–13th century',
    granth: 'Sefer Yetzirah, Zohar, Bahir',
    summary: 'Kabbalah numerology (Gematria) assigns values to Hebrew letters. In the adapted Western form, the name is the only input — no birth date. Letters carry large numerical values (Aleph=1, Yod=10, Kaf=20... up to Shin=300, Tav=400). The sum is reduced modulo 9 to reveal the Kabbalistic life number, linked to the Sefirot of the Tree of Life.',
    keyNumbers: ['Kabbalist Number: name value mod 9', 'Sefirot correspondences: 1=Keter to 9=Yesod'],
  },
  {
    key: 'ethiopian', icon: '✝', name: 'Ethiopian (Ge\'ez Tradition)', color: COLORS.ethiopian,
    origin: 'Ethiopia — Ancient Ge\'ez civilization',
    granth: 'Kebra Nagast, Bandlet of Righteousness (Lefafa Sedek)',
    summary: 'Ethiopian numerology draws from the Ge\'ez (classical Ethiopic) tradition, the sacred language of the Ethiopian Orthodox Church. Numbers carry ancestral and spiritual significance rooted in the Book of Enoch (Mets\'hafe Henok) and the Kebra Nagast. The Ethiopian calendar (13 months) creates unique cycle energies. Numbers are linked to the ancestral spiritual continuum.',
    keyNumbers: ['Birth Cycle: birth day reduced', 'Life Number: full DOB reduced', 'Ancestral message by life number'],
  },
  {
    key: 'lo_shu', icon: '☰', name: 'Lo Shu Grid (Chinese)', color: COLORS.lo_shu,
    origin: 'China — legendary Yellow River turtle, c. 2800 BCE',
    granth: 'I Ching, Lo Shu texts, Feng Shui classics',
    summary: 'According to legend, Emperor Yu saw a magical turtle emerging from the Lo River with a 3×3 magic square on its shell where every row, column, and diagonal sums to 15. This Lo Shu grid maps all digits from your birth date onto this grid. Numbers present show your strengths; missing numbers show areas of lesson. The grid is also the basis of Flying Stars Feng Shui.',
    keyNumbers: ['Grid: digits of DOB placed in magic square', 'Missing: absent digits = life lessons', 'Dominant: most frequent digits = strengths'],
  },
  {
    key: 'tamil', icon: '॰', name: 'Tamil Numerology', color: COLORS.tamil,
    origin: 'Tamil Nadu, South India — ancient Dravidian tradition',
    granth: 'Thirukkural, Tamil Siddhar texts, Agastiyar Nadi',
    summary: 'Tamil numerology is one of the oldest systems in India, with roots in the Siddhar (enlightened sage) tradition. It uses the Psychic Number (birth day) for personality and the Destiny Number (full DOB) for life direction. Compound numbers (before reduction) carry karmic meanings from the Chaldean-Tamil synthesis. The name number alignment with psychic and destiny numbers is considered crucial for success.',
    keyNumbers: ['Psychic Number: birth day reduced', 'Destiny Number: full DOB reduced', 'Name Number: name value alignment'],
  },
];

export default function LearnScreen() {
  const [expanded, setExpanded] = useState(null);

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.container}>
      <Text style={styles.pageTitle}>The Seven Traditions</Text>
      <Text style={styles.pageSubtitle}>Ancient systems of numeric wisdom from across the world</Text>

      {TRADITIONS_LEARN.map(trad => (
        <TouchableOpacity
          key={trad.key}
          style={[styles.card, { borderColor: trad.color + '50' }]}
          onPress={() => setExpanded(expanded === trad.key ? null : trad.key)}
          activeOpacity={0.8}
        >
          <View style={styles.cardHeader}>
            <Text style={styles.cardIcon}>{trad.icon}</Text>
            <View style={{ flex: 1 }}>
              <Text style={[styles.cardName, { color: trad.color }]}>{trad.name}</Text>
              <Text style={styles.cardOrigin}>{trad.origin}</Text>
            </View>
            <Text style={styles.chevron}>{expanded === trad.key ? '∧' : '∨'}</Text>
          </View>

          {expanded === trad.key && (
            <View style={styles.cardBody}>
              <View style={[styles.granthaTag, { borderColor: trad.color + '40' }]}>
                <Text style={[styles.granthaText, { color: trad.color }]}>📖  {trad.granth}</Text>
              </View>
              <Text style={styles.summary}>{trad.summary}</Text>
              <Text style={[styles.keyLabel, { color: trad.color }]}>Key Numbers</Text>
              {trad.keyNumbers.map((kn, i) => (
                <Text key={i} style={styles.keyNumber}>• {kn}</Text>
              ))}
            </View>
          )}
        </TouchableOpacity>
      ))}

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          NumeraVeda is offered freely to all people of the world. No advertisements. No charges. No data collection.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg },
  container: { padding: SPACING.md, paddingBottom: 60 },
  pageTitle: { fontSize: FONTS.sizes.xl, fontWeight: '700', color: COLORS.textPrimary, marginTop: SPACING.lg },
  pageSubtitle: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, marginTop: 4, marginBottom: SPACING.xl },

  card: { backgroundColor: COLORS.bgCard, borderRadius: RADIUS.lg, borderWidth: 1, marginBottom: SPACING.md, overflow: 'hidden' },
  cardHeader: { flexDirection: 'row', alignItems: 'center', padding: SPACING.md },
  cardIcon: { fontSize: 28, marginRight: 12 },
  cardName: { fontSize: FONTS.sizes.md, fontWeight: '700' },
  cardOrigin: { fontSize: FONTS.sizes.xs, color: COLORS.textMuted, marginTop: 2 },
  chevron: { color: COLORS.textMuted, fontSize: 18 },

  cardBody: { paddingHorizontal: SPACING.md, paddingBottom: SPACING.md },
  granthaTag: { borderWidth: 1, borderRadius: RADIUS.sm, padding: 8, marginBottom: 10 },
  granthaText: { fontSize: FONTS.sizes.xs },
  summary: { fontSize: FONTS.sizes.sm, color: COLORS.textSecondary, lineHeight: 20, marginBottom: 12 },
  keyLabel: { fontSize: FONTS.sizes.xs, fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 6 },
  keyNumber: { fontSize: FONTS.sizes.sm, color: COLORS.textMuted, marginBottom: 3, marginLeft: 4 },

  footer: { margin: SPACING.md, padding: SPACING.md, backgroundColor: COLORS.primaryLight, borderRadius: RADIUS.md, marginTop: SPACING.xl },
  footerText: { color: COLORS.textSecondary, fontSize: FONTS.sizes.xs, textAlign: 'center', lineHeight: 18 },
});
