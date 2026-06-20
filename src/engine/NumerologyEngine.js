{
  "name": "numeraveda",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "android": "react-native run-android",
    "ios": "react-native run-ios",
    "start": "react-native start",
    "test": "jest",
    "lint": "eslint ."
  },
  "dependencies": {
    "astronomy-engine": "^2.1.19",
    "react": "18.2.0",
    "react-native": "0.73.4",
    "@react-navigation/native": "^6.1.10",
    "@react-navigation/native-stack": "^6.9.17",
    "@react-navigation/bottom-tabs": "^6.5.11",
    "react-native-screens": "^3.29.0",
    "react-native-safe-area-context": "^4.8.2",
    "react-native-vector-icons": "^10.0.3",
    "react-native-date-picker": "^4.3.3",
    "react-native-localize": "^3.0.6",
    "i18next": "^23.8.2",
    "react-i18next": "^14.0.5",
    "react-native-async-storage": "^1.21.0",
    "@react-native-async-storage/async-storage": "^1.21.0",
    "react-native-share": "^10.0.2",
    "react-native-svg": "^14.1.0",
    "react-native-reanimated": "^3.6.2",
    "react-native-linear-gradient": "^2.8.3",
    "moment": "^2.30.1"
  },
  "devDependencies": {
    "@babel/core": "^7.20.0",
    "@babel/preset-env": "^7.20.0",
    "@babel/runtime": "^7.20.0",
    "@react-native/babel-preset": "^0.73.21",
    "@react-native/eslint-config": "^0.73.2",
    "@react-native/metro-config": "^0.73.5",
    "@react-native/typescript-config": "^0.73.1",
    "@types/react": "^18.2.6",
    "@types/react-native": "^0.73.0",
    "eslint": "^8.19.0",
    "jest": "^29.6.3",
    "typescript": "5.0.4"
  },
  "jest": {
    "preset": "react-native"
  }
}
/**
 * NumeraVeda — Multi-Tradition Numerology Engine
 * Implements: Ankshastra (Vedic), Pythagorean, Chaldean,
 *             Kabbalah, Ethiopian, Lo Shu (Chinese), Tamil
 *
 * For entertainment purposes only.
 * Free & open — no commercial use.
 */

// ─── LETTER MAPPINGS ─────────────────────────────────────────────────────────

const PYTHAGOREAN = {
  A:1,B:2,C:3,D:4,E:5,F:6,G:7,H:8,I:9,
  J:1,K:2,L:3,M:4,N:5,O:6,P:7,Q:8,R:9,
  S:1,T:2,U:3,V:4,W:5,X:6,Y:7,Z:8
};

const CHALDEAN = {
  A:1,B:2,C:3,D:4,E:5,F:8,G:3,H:5,I:1,
  J:1,K:2,L:3,M:4,N:5,O:7,P:8,Q:1,R:2,
  S:3,T:4,U:6,V:6,W:6,X:5,Y:1,Z:7
};

const KABBALAH = {
  A:1,B:2,C:3,D:4,E:5,F:6,G:7,H:8,I:9,
  J:600,K:10,L:20,M:30,N:40,O:50,P:60,Q:70,R:80,
  S:90,T:100,U:200,V:700,W:900,X:300,Y:400,Z:500
};

// Ankshastra (Vedic) — Planets mapped to digits
// 1=Sun, 2=Moon, 3=Jupiter, 4=Rahu, 5=Mercury,
// 6=Venus, 7=Ketu, 8=Saturn, 9=Mars
const ANKSHASTRA_PLANET = {
  1:'Surya (Sun)', 2:'Chandra (Moon)', 3:'Guru (Jupiter)',
  4:'Rahu', 5:'Budha (Mercury)', 6:'Shukra (Venus)',
  7:'Ketu', 8:'Shani (Saturn)', 9:'Mangal (Mars)'
};

const ANKSHASTRA_QUALITIES = {
  1: { element:'Fire', quality:'Leadership, authority, individuality, originality', deity:'Lord Vishnu', lucky_color:'Gold/Orange', lucky_day:'Sunday' },
  2: { element:'Water', quality:'Diplomacy, sensitivity, cooperation, intuition', deity:'Goddess Parvati', lucky_color:'White/Silver', lucky_day:'Monday' },
  3: { element:'Ether', quality:'Wisdom, expansion, optimism, abundance', deity:'Lord Brahma', lucky_color:'Yellow', lucky_day:'Thursday' },
  4: { element:'Earth', quality:'Hard work, stability, discipline, foundations', deity:'Rahu (Shadow)', lucky_color:'Blue/Grey', lucky_day:'Saturday' },
  5: { element:'Air', quality:'Freedom, versatility, communication, travel', deity:'Lord Ganesha', lucky_color:'Green', lucky_day:'Wednesday' },
  6: { element:'Water', quality:'Love, harmony, responsibility, nurturing', deity:'Goddess Lakshmi', lucky_color:'Pink/Blue', lucky_day:'Friday' },
  7: { element:'Ether', quality:'Spirituality, mysticism, introspection, wisdom', deity:'Ketu (Shadow)', lucky_color:'Violet/Maroon', lucky_day:'Tuesday' },
  8: { element:'Earth', quality:'Power, karma, material success, endurance', deity:'Lord Shiva', lucky_color:'Black/Dark Blue', lucky_day:'Saturday' },
  9: { element:'Fire', quality:'Humanitarianism, courage, completion, universal love', deity:'Lord Hanuman', lucky_color:'Red/Crimson', lucky_day:'Tuesday' },
};

// Tamil numerology — Katapayadi based compound interpretations
const TAMIL_COMPOUND = {
  10:'Wheel of Fortune — rise after struggles',
  11:'Peril — hidden enemies, caution needed',
  12:'Sacrifice — victim of others\' schemes',
  13:'Change — upheaval leads to renewal',
  14:'Movement — magnetic personality, bold risks',
  15:'The Magician — occult power, persuasion',
  16:'The Shattered Tower — unexpected downfall',
  17:'The Star of the Magi — immortality of name',
  18:'Spiritual materialism — conflict within',
  19:'Prince of Heaven — success assured',
  20:'Awakening — new purpose, call to action',
  21:'The Crown of the Magi — honours, victory',
  22:'Submission — lack of imagination brings loss',
  23:'Royal Star of the Lion — success, protection',
  24:'Love & Money — help from superiors',
  25:'Strength through experience — future vision',
  26:'Partnerships bring peril — be selective',
  27:'Sceptre — authority, power, command',
  28:'Loss through trust — legal tangles possible',
  29:'Grace under fire — spiritual tests',
  30:'Loner\'s success — meditation brings clarity',
  31:'Eccentric strength — isolation, self-made',
};

// Ethiopian/Ge'ez numerological tradition
// Based on Amharic alphabet positional values
const ETHIOPIAN_CYCLES = {
  1: 'Andegna (First) — Pioneering energy, new beginnings, creation',
  2: 'Hulet (Two) — Balance, partnership, the feminine principle',
  3: 'Sost (Three) — Divine trinity, creativity, divine expression',
  4: 'Arat (Four) — Earth, stability, the four winds of Ethiopia',
  5: 'Amist (Five) — Movement, freedom, the five books of Moses',
  6: 'Sidist (Six) — Harmony, family, six days of creation',
  7: 'Sebat (Seven) — Sacred number, completion, spiritual wisdom',
  8: 'Simint (Eight) — Infinity, abundance, material mastery',
  9: 'Zetegn (Nine) — Universal completion, the ancestors',
};

// Lo Shu Grid (Chinese) — Magic square 3×3
const LO_SHU_POSITIONS = {
  1: { position: 'Bottom-Centre', element: 'Water', meaning: 'Career, Life path' },
  2: { position: 'Top-Right', element: 'Earth', meaning: 'Relationships, Marriage' },
  3: { position: 'Middle-Left', element: 'Wood', meaning: 'Family, Health, Growth' },
  4: { position: 'Bottom-Left', element: 'Wood', meaning: 'Wealth, Blessings' },
  5: { position: 'Centre', element: 'Earth', meaning: 'Unity, Centre of life' },
  6: { position: 'Top-Left', element: 'Metal', meaning: 'Helpful people, Travel' },
  7: { position: 'Middle-Right', element: 'Metal', meaning: 'Children, Creativity' },
  8: { position: 'Bottom-Right', element: 'Earth', meaning: 'Knowledge, Skills' },
  9: { position: 'Top-Centre', element: 'Fire', meaning: 'Fame, Recognition' },
};

// Master Numbers (Pythagorean + Chaldean)
const MASTER_NUMBERS = {
  11: 'Master Intuitive — spiritual messenger, higher calling, visionary',
  22: 'Master Builder — architect of great works, practical visionary',
  33: 'Master Teacher — selfless humanitarian, cosmic consciousness',
};

// ─── UTILITY FUNCTIONS ───────────────────────────────────────────────────────

export function reduceNumber(n, keepMaster = true) {
  if (keepMaster && (n === 11 || n === 22 || n === 33)) return n;
  if (n <= 9) return n;
  const sum = String(n).split('').reduce((a, d) => a + parseInt(d), 0);
  return reduceNumber(sum, keepMaster);
}

export function reduceToSingleFull(n) {
  // Reduce fully without keeping master numbers — for certain Vedic methods
  if (n <= 9) return n;
  const sum = String(n).split('').reduce((a, d) => a + parseInt(d), 0);
  return reduceToSingleFull(sum);
}

function nameToValue(name, mapping) {
  return name
    .toUpperCase()
    .replace(/[^A-Z]/g, '')
    .split('')
    .reduce((sum, ch) => sum + (mapping[ch] || 0), 0);
}

function vowels(name) {
  return name.toUpperCase().replace(/[^AEIOU]/g, '');
}

function consonants(name) {
  return name.toUpperCase().replace(/[^BCDFGHJKLMNPQRSTVWXYZ]/g, '');
}

// ─── DATE UTILITIES ──────────────────────────────────────────────────────────

export function parseDateParts(dateStr) {
  // Accepts YYYY-MM-DD
  const [year, month, day] = dateStr.split('-').map(Number);
  return { year, month, day };
}

export function personalYear(dateStr, targetYear = new Date().getFullYear()) {
  const { month, day } = parseDateParts(dateStr);
  return reduceNumber(month + day + reduceNumber(targetYear));
}

export function personalMonth(dateStr, targetYear, targetMonth) {
  const py = personalYear(dateStr, targetYear);
  return reduceNumber(py + reduceNumber(targetMonth));
}

export function personalDay(dateStr, targetYear, targetMonth, targetDay) {
  const pm = personalMonth(dateStr, targetYear, targetMonth);
  return reduceNumber(pm + reduceNumber(targetDay));
}

// ─── CORE CALCULATIONS ───────────────────────────────────────────────────────

/**
 * ANKSHASTRA (Vedic Numerology)
 */
export function calculateAnkshastra(dateStr, fullName = '') {
  const { year, month, day } = parseDateParts(dateStr);

  // Moolank — Birth number (Radical Number): only the birth day
  const moolank = reduceToSingleFull(day);

  // Bhagyank — Destiny/Fate number: full DOB
  const bhagyank = reduceNumber(
    reduceNumber(day) + reduceNumber(month) + reduceNumber(year)
  );

  // Namank — Name number (using Pythagorean as base for Roman script)
  const namank = fullName
    ? reduceNumber(nameToValue(fullName, PYTHAGOREAN))
    : null;

  // Karmank — Compound number before reduction
  const compound = day + month + year;

  return {
    tradition: 'Ankshastra (Vedic)',
    moolank,
    bhagyank,
    namank,
    compound,
    planet_moolank: ANKSHASTRA_PLANET[moolank],
    planet_bhagyank: ANKSHASTRA_PLANET[bhagyank],
    qualities_moolank: ANKSHASTRA_QUALITIES[moolank],
    qualities_bhagyank: ANKSHASTRA_QUALITIES[bhagyank],
    compatibility: ankshasthaCompatibility(moolank, bhagyank),
    isMasterNumber: [11,22,33].includes(bhagyank),
  };
}

function ankshasthaCompatibility(moolank, bhagyank) {
  const friendly = {
    1:[1,2,4,7], 2:[1,2,3], 3:[2,3,6,9], 4:[1,4,7,8],
    5:[1,5,6,9], 6:[3,5,6,9], 7:[1,4,7], 8:[4,8], 9:[3,5,6,9]
  };
  return {
    friendly_numbers: friendly[moolank] || [],
    neutral: [5],
    message: friendly[moolank]?.includes(bhagyank)
      ? 'Moolank and Bhagyank are in harmony — life path flows with birth energy.'
      : 'Moolank and Bhagyank create tension — growth through challenge.'
  };
}

/**
 * PYTHAGOREAN (Western)
 */
export function calculatePythagorean(dateStr, fullName) {
  const { year, month, day } = parseDateParts(dateStr);

  const lifePathRaw = reduceNumber(day) + reduceNumber(month) + reduceNumber(year);
  const lifePath = reduceNumber(lifePathRaw);

  const expressionRaw = nameToValue(fullName, PYTHAGOREAN);
  const expression = reduceNumber(expressionRaw);

  const soulUrgeRaw = nameToValue(vowels(fullName), PYTHAGOREAN);
  const soulUrge = reduceNumber(soulUrgeRaw);

  const personalityRaw = nameToValue(consonants(fullName), PYTHAGOREAN);
  const personality = reduceNumber(personalityRaw);

  // Pinnacles (4 life phases)
  const pinnacles = calculatePinnacles(day, month, year);

  // Challenges
  const challenges = calculateChallenges(day, month, year);

  return {
    tradition: 'Pythagorean (Western)',
    lifePath,
    expression,
    soulUrge,
    personality,
    birthdayNumber: reduceNumber(day),
    pinnacles,
    challenges,
    isMaster: MASTER_NUMBERS[lifePath] || null,
    masterMeaning: MASTER_NUMBERS[lifePath] || MASTER_NUMBERS[expression] || null,
  };
}

function calculatePinnacles(day, month, year) {
  const reduced_day = reduceToSingleFull(day);
  const reduced_month = reduceToSingleFull(month);
  const reduced_year = reduceToSingleFull(year);
  const lifePath = reduceToSingleFull(reduced_day + reduced_month + reduced_year);

  return [
    { period: `Birth to age ${36 - lifePath}`, number: reduceNumber(reduced_month + reduced_day) },
    { period: `Age ${36 - lifePath} to ${45 - lifePath}`, number: reduceNumber(reduced_day + reduced_year) },
    { period: `Age ${45 - lifePath} to ${54 - lifePath}`, number: reduceNumber(reduceNumber(reduced_month + reduced_day) + reduceNumber(reduced_day + reduced_year)) },
    { period: `Age ${54 - lifePath} onwards`, number: reduceNumber(reduced_month + reduced_year) },
  ];
}

function calculateChallenges(day, month, year) {
  const d = reduceToSingleFull(day);
  const m = reduceToSingleFull(month);
  const y = reduceToSingleFull(year);
  const c1 = Math.abs(d - m);
  const c2 = Math.abs(d - y);
  const c3 = Math.abs(c1 - c2);
  const c4 = Math.abs(m - y);
  return [
    { phase: 'First Challenge', number: c1 },
    { phase: 'Second Challenge', number: c2 },
    { phase: 'Main Challenge', number: c3 },
    { phase: 'Fourth Challenge', number: c4 },
  ];
}

/**
 * CHALDEAN
 */
export function calculateChaldean(dateStr, fullName) {
  const { year, month, day } = parseDateParts(dateStr);

  const compoundName = nameToValue(fullName, CHALDEAN);
  const singleName = reduceNumber(compoundName);

  const dobSum = day + month + year;
  const dobReduced = reduceNumber(dobSum);

  const karmaNumber = compoundName <= 31
    ? TAMIL_COMPOUND[compoundName] || null
    : null;

  return {
    tradition: 'Chaldean',
    compoundName,
    singleName,
    dobSum,
    dobReduced,
    karmaNumber,
    compoundMeaning: TAMIL_COMPOUND[compoundName] || null,
    isMaster: MASTER_NUMBERS[singleName] || null,
  };
}

/**
 * KABBALAH
 */
export function calculateKabbalah(fullName) {
  const raw = nameToValue(fullName, KABBALAH);
  const reduced = ((raw - 1) % 9) + 1; // Kabbalah uses modulo 9

  return {
    tradition: 'Kabbalah',
    rawValue: raw,
    kabbalistNumber: reduced,
    meaning: getKabbalistMeaning(reduced),
  };
}

function getKabbalistMeaning(n) {
  const meanings = {
    1: 'Beginnings — pure potential, divine spark of creation',
    2: 'Duality — union of opposites, the sacred feminine',
    3: 'Trinity — creativity, the divine expression through matter',
    4: 'Foundation — stability, the four worlds of Kabbalah',
    5: 'Severity — discipline, divine judgment, transformation',
    6: 'Beauty — harmony, the heart of the Tree of Life (Tiferet)',
    7: 'Victory — endurance, nature, the eternal cycles',
    8: 'Splendour — intellect refined, divine language and logic',
    9: 'Foundation of manifestation — the Moon, dreams, reflection',
  };
  return meanings[n] || '';
}

/**
 * ETHIOPIAN NUMEROLOGY
 */
export function calculateEthiopian(dateStr, fullName = '') {
  const { year, month, day } = parseDateParts(dateStr);

  // Ethiopian calendar offset — Ethiopian New Year is ~Sept 11
  // Simplified: use birth number + cycle
  const birthCycle = reduceToSingleFull(day);
  const yearCycle = reduceToSingleFull(year);
  const lifeNumber = reduceNumber(birthCycle + reduceNumber(month) + yearCycle);

  return {
    tradition: 'Ethiopian (Ge\'ez Tradition)',
    birthCycle,
    lifeNumber,
    cycleMeaning: ETHIOPIAN_CYCLES[lifeNumber],
    ancestralMessage: generateEthiopianMessage(lifeNumber),
  };
}

function generateEthiopianMessage(n) {
  const messages = {
    1: 'The ancestors say: You are the first fire — lead with courage.',
    2: 'The ancestors say: You are the river between two banks — find your balance.',
    3: 'The ancestors say: You are the sacred triangle — creativity is your gift to the world.',
    4: 'The ancestors say: You are the four winds — be the pillar others lean upon.',
    5: 'The ancestors say: You are the free bird — your wings were made for new horizons.',
    6: 'The ancestors say: You are the healer — your heart is a refuge for the weary.',
    7: 'The ancestors say: You are the night sky — wisdom lives in your silence.',
    8: 'The ancestors say: You are the great mountain — endure, and you shall inherit.',
    9: 'The ancestors say: You are the returning tide — complete what others began.',
  };
  return messages[n] || '';
}

/**
 * LO SHU GRID (Chinese)
 */
export function calculateLoShu(dateStr) {
  const { year, month, day } = parseDateParts(dateStr);
  const digits = `${day}${String(month).padStart(2,'0')}${year}`.split('').map(Number).filter(d => d > 0);

  const grid = {};
  digits.forEach(d => {
    grid[d] = (grid[d] || 0) + 1;
  });

  const missing = [1,2,3,4,5,6,7,8,9].filter(n => !grid[n]);
  const dominant = Object.entries(grid).sort((a,b) => b[1]-a[1]).map(([n]) => parseInt(n));

  return {
    tradition: 'Lo Shu Grid (Chinese)',
    grid,
    missingNumbers: missing,
    dominantNumbers: dominant.slice(0, 3),
    missingInterpretations: missing.map(n => ({
      number: n,
      area: LO_SHU_POSITIONS[n]?.meaning,
      remedy: `Cultivate the energy of ${n} (${LO_SHU_POSITIONS[n]?.element}) to fill this gap.`
    })),
    dominantInterpretations: dominant.slice(0,3).map(n => ({
      number: n,
      area: LO_SHU_POSITIONS[n]?.meaning,
      element: LO_SHU_POSITIONS[n]?.element,
    })),
  };
}

/**
 * TAMIL NUMEROLOGY
 */
export function calculateTamil(dateStr, fullName = '') {
  const { year, month, day } = parseDateParts(dateStr);

  const psychicNumber = reduceToSingleFull(day);
  const destinyNumber = reduceNumber(
    reduceToSingleFull(day) + reduceToSingleFull(month) + reduceToSingleFull(year)
  );

  const nameNumber = fullName ? reduceNumber(nameToValue(fullName, PYTHAGOREAN)) : null;

  const compoundDob = day + month + reduceToSingleFull(year);
  const compoundMeaning = TAMIL_COMPOUND[compoundDob] || null;

  return {
    tradition: 'Tamil Numerology',
    psychicNumber,
    destinyNumber,
    nameNumber,
    compoundDob,
    compoundMeaning,
    psychicMeaning: ANKSHASTRA_QUALITIES[psychicNumber],
    destinyMeaning: ANKSHASTRA_QUALITIES[destinyNumber],
  };
}

// ─── UNIFIED ANALYSIS ────────────────────────────────────────────────────────

/**
 * Full multi-tradition analysis for a PERSON
 */
export function analyseHuman(dateStr, fullName, targetYear = new Date().getFullYear()) {
  const ankshastra = calculateAnkshastra(dateStr, fullName);
  const pythagorean = calculatePythagorean(dateStr, fullName);
  const chaldean = calculateChaldean(dateStr, fullName);
  const kabbalah = calculateKabbalah(fullName);
  const ethiopian = calculateEthiopian(dateStr, fullName);
  const loShu = calculateLoShu(dateStr);
  const tamil = calculateTamil(dateStr, fullName);

  const py = personalYear(dateStr, targetYear);
  const pm = personalMonth(dateStr, targetYear, new Date().getMonth() + 1);
  const pd = personalDay(dateStr, targetYear, new Date().getMonth() + 1, new Date().getDate());

  // Consensus core number (most traditions agree on)
  const coreNumbers = [
    ankshastra.moolank,
    pythagorean.lifePath,
    chaldean.dobReduced,
    ethiopian.lifeNumber,
    tamil.psychicNumber,
  ];
  const frequency = {};
  coreNumbers.forEach(n => { frequency[n] = (frequency[n] || 0) + 1; });
  const dominantNumber = Object.entries(frequency).sort((a,b) => b[1]-a[1])[0][0];

  return {
    entityType: 'person',
    input: { dateStr, fullName },
    traditions: { ankshastra, pythagorean, chaldean, kabbalah, ethiopian, loShu, tamil },
    cycles: { personalYear: py, personalMonth: pm, personalDay: pd },
    dominantNumber: parseInt(dominantNumber),
    synthesis: generateSynthesis(parseInt(dominantNumber), py),
    disclaimer: 'This analysis is for entertainment purposes only. Results are not guaranteed to be accurate.',
  };
}

/**
 * Full analysis for a NATION / ORGANISATION / BUSINESS / MARKET
 */
export function analyseEntity(foundingDateStr, entityName, entityType = 'organisation') {
  const ankshastra = calculateAnkshastra(foundingDateStr, entityName);
  const pythagorean = calculatePythagorean(foundingDateStr, entityName);
  const chaldean = calculateChaldean(foundingDateStr, entityName);
  const loShu = calculateLoShu(foundingDateStr);
  const tamil = calculateTamil(foundingDateStr, entityName);

  const currentYear = new Date().getFullYear();
  const entityYear = personalYear(foundingDateStr, currentYear);

  return {
    entityType,
    input: { foundingDateStr, entityName },
    traditions: { ankshastra, pythagorean, chaldean, loShu, tamil },
    currentCycle: {
      year: entityYear,
      meaning: ANKSHASTRA_QUALITIES[entityYear],
      yearPlanet: ANKSHASTRA_PLANET[entityYear],
    },
    synthesis: generateEntitySynthesis(pythagorean.lifePath, entityYear, entityType),
    disclaimer: 'This analysis is for entertainment purposes only.',
  };
}

// ─── SYNTHESIS GENERATORS ────────────────────────────────────────────────────

function generateSynthesis(dominantNumber, personalYear) {
  const phase = getLifePhaseDescription(personalYear);
  const core = ANKSHASTRA_QUALITIES[dominantNumber];
  return {
    coreTheme: core?.quality || '',
    currentPhase: phase,
    element: core?.element || '',
    guidance: generateGuidance(dominantNumber, personalYear),
  };
}

function generateEntitySynthesis(lifePath, entityYear, entityType) {
  const entityPhrases = {
    nation: 'This nation\'s collective energy',
    organisation: 'This organisation\'s operational cycle',
    company: 'This company\'s market energy',
    market: 'This market\'s vibrational cycle',
  };
  const prefix = entityPhrases[entityType] || 'This entity\'s cycle';
  return {
    coreTheme: ANKSHASTRA_QUALITIES[lifePath]?.quality || '',
    currentCycleTheme: `${prefix} is governed by the number ${entityYear} — ${ANKSHASTRA_QUALITIES[entityYear]?.quality || ''}`,
    element: ANKSHASTRA_QUALITIES[lifePath]?.element || '',
  };
}

function getLifePhaseDescription(py) {
  const phases = {
    1: 'A year of fresh starts — plant new seeds, initiate bold ideas.',
    2: 'A year of cooperation — partnerships and patience bear fruit.',
    3: 'A year of expression — creativity, communication, and joy bloom.',
    4: 'A year of foundation building — focus, discipline, hard work pays.',
    5: 'A year of change — embrace transformation, travel, and freedom.',
    6: 'A year of love and responsibility — family, community, healing.',
    7: 'A year of introspection — study, solitude, spiritual deepening.',
    8: 'A year of power — material ambition and karmic harvest.',
    9: 'A year of completion — release what no longer serves, prepare to renew.',
    11: 'A master year of illumination — spiritual awakening and inspiration.',
    22: 'A master year of building — monumental projects materialise.',
    33: 'A master year of teaching — uplift humanity through compassion.',
  };
  return phases[py] || '';
}

function generateGuidance(dominant, py) {
  if (dominant === py) return 'Your birth energy and current cycle are perfectly aligned — this is a power year for you.';
  if ((dominant + py) % 9 === 0) return 'Your core number and personal year create a nine-fold completion — a year of profound transformation.';
  return `Your core energy (${dominant}) meets the year\'s vibration (${py}) — navigate this dance consciously.`;
}

export default {
  analyseHuman,
  analyseEntity,
  calculateAnkshastra,
  calculatePythagorean,
  calculateChaldean,
  calculateKabbalah,
  calculateEthiopian,
  calculateLoShu,
  calculateTamil,
  personalYear,
  personalMonth,
  personalDay,
  reduceNumber,
};
