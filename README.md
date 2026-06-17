# NumeraVeda 🕉️

**Ancient Wisdom. Universal Numbers.**

A free, open, ad-free numerology app synthesising seven world traditions — Ankshastra (Vedic), Pythagorean, Chaldean, Kabbalah, Ethiopian, Lo Shu, and Tamil — to explore behaviour patterns and life cycles for individuals, nations, organisations, companies, and markets.

> Offered freely to all people of the world. No advertisements. No charges. No data collection.

---

## ✨ Features

- **7 numerology traditions** computed simultaneously and synthesised
- **5 entity types**: person, nation, organisation, company, market
- **10 languages**: English, Hindi, Tamil, Telugu, Bengali, Arabic, French, Spanish, Amharic, Chinese
- **Personal cycles**: Year, Month, Day calculations
- **Pinnacles & Challenges** (Western life-phase mapping)
- **Lo Shu Grid** visualisation with missing-number lessons
- **Local history** — save readings on-device (no cloud, no account)
- **Fully offline** — zero network calls, zero tracking, zero ads

---

## 🗂️ Project Structure

```
NumeraVeda/
├── App.js                          # Root component
├── index.js                        # RN entry point
├── app.json                        # App name config
├── src/
│   ├── engine/
│   │   └── NumerologyEngine.js     # All 7 tradition calculations
│   ├── screens/
│   │   ├── HomeScreen.js           # Entity type selector
│   │   ├── InputScreen.js          # Name + date entry
│   │   ├── ResultsScreen.js        # Multi-tab results display
│   │   ├── TraditionDetailScreen.js# Deep dive per tradition
│   │   ├── HistoryScreen.js        # Saved readings (AsyncStorage)
│   │   ├── LearnScreen.js          # Tradition explanations
│   │   └── SettingsScreen.js       # Language picker, about, disclaimer
│   ├── navigation/
│   │   └── AppNavigator.js         # Stack + bottom tabs
│   ├── i18n/
│   │   ├── index.js                # i18next config
│   │   └── locales/*.json          # 10 language files
│   └── constants/
│       └── theme.js                # Colors, fonts, spacing tokens
├── android/                         # Native Android project (Play Store ready)
└── docs/
    ├── PRIVACY_POLICY.md           # Required for Play Store
    ├── PLAY_STORE_GUIDE.md         # Full publishing walkthrough
    └── STORE_LISTING.md            # Copy-paste store listing text
```

---

## 🚀 Getting Started

```bash
npm install
npx react-native run-android
```

See `docs/PLAY_STORE_GUIDE.md` for the complete path from this codebase to a live Play Store listing.

---

## 🔢 The Numerology Engine

All calculations live in `src/engine/NumerologyEngine.js` as pure, dependency-free JavaScript functions:

```js
import { analyseHuman, analyseEntity } from './src/engine/NumerologyEngine';

const personResult = analyseHuman('1985-08-15', 'Milind Kumar');
const companyResult = analyseEntity('2008-03-01', 'SBI Funds Management', 'company');
```

Each call returns a structured object with all seven traditions, current cycles, a synthesis summary, and a built-in entertainment disclaimer.

---

## ⚠️ Disclaimer

Numerology is an ancient interpretive art, not an empirical science. NumeraVeda's outputs are intended for entertainment, reflection, and self-exploration only. They carry no guarantee of accuracy and do not constitute professional, medical, financial, or legal advice.

---

## 📜 License

Free to use, modify, and distribute. Offered as a gift — no commercial restrictions, no warranty.
