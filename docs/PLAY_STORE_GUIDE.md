# Publishing NumeraVeda to Google Play Store — Step by Step

This guide walks you, Milind, through every step from finished code to a live, free, ad-free listing on the Play Store.

---

## Phase 1 — Prerequisites

1. **Google Play Console account** — one-time **$25 USD** registration fee (paid once, to Google, not recurring). This is unavoidable; Google charges this to all developers regardless of whether the app is free.
2. **A computer with:**
   - Node.js 18+
   - Android Studio (for SDK tools and emulator)
   - Java JDK 17
3. **App icon** — a 512×512 PNG (we can generate this together; suggest a yantra/mandala motif using the saffron-on-indigo palette already in the app).
4. **Feature graphic** — 1024×500 PNG for the Play Store listing banner.
5. **Screenshots** — minimum 2, recommend 4-8, from a real device or emulator (we can capture these once the app runs).

---

## Phase 2 — Local Build Setup

```bash
# From the NumeraVeda project root
npm install

# Generate the debug build to test on an emulator/device first
npx react-native run-android
```

If you hit Gradle sync issues, the most common fixes are:
- Confirm `ANDROID_HOME` and `JAVA_HOME` environment variables are set
- Run `cd android && ./gradlew clean && cd ..`

---

## Phase 3 — Generate Your Upload Keystore

Google requires every release APK/AAB to be signed. Generate this **once** and keep it safe forever (losing it means you can never update the app again under the same listing):

```bash
keytool -genkeypair -v -storetype PKCS12 \
  -keystore numeraveda-upload-key.keystore \
  -alias numeraveda-key-alias \
  -keyalg RSA -keysize 2048 -validity 10000
```

Store the resulting `.keystore` file somewhere safe (NOT in git). Then create `android/gradle.properties` (gitignored) with:

```properties
MYAPP_UPLOAD_STORE_FILE=numeraveda-upload-key.keystore
MYAPP_UPLOAD_KEY_ALIAS=numeraveda-key-alias
MYAPP_UPLOAD_STORE_PASSWORD=your_password_here
MYAPP_UPLOAD_KEY_PASSWORD=your_password_here
```

---

## Phase 4 — Build the Release AAB (Android App Bundle)

Google Play requires `.aab` format (not `.apk`) for new apps:

```bash
cd android
./gradlew bundleRelease
```

Output appears at:
```
android/app/build/outputs/bundle/release/app-release.aab
```

---

## Phase 5 — Play Console Listing

1. Go to **play.google.com/console** → Create app
2. **App details:**
   - App name: `NumeraVeda`
   - Default language: English (add others later via "Translations")
   - App or game: **App**
   - Free or paid: **Free** (this locks in — you cannot switch a free app to paid later, only the reverse)
3. **Declarations:**
   - Confirm it complies with Play's Developer Program Policies
   - Confirm US export law compliance (standard, no action needed)

---

## Phase 6 — Store Listing Content

Use the copy in `docs/STORE_LISTING.md` (included alongside this guide) for:
- Short description (80 chars)
- Full description (4000 chars)
- App category: **Lifestyle** (or **Education**, both fit — Lifestyle generally gets better discovery for numerology apps)

---

## Phase 7 — Content Rating Questionnaire

Go to **Policy → App content → Content ratings**. Answer the questionnaire honestly:
- No violence, no user-generated content, no gambling mechanics → this will land you at **PEGI 3 / Everyone**
- Since the app makes no medical, financial, or legal claims (your disclaimer covers this), there's no additional rating concern

---

## Phase 8 — Data Safety Section

This is the section Google scrutinises most. Since NumeraVeda **collects zero data and has no INTERNET permission**, your answers are simple:

| Question | Answer |
|---|---|
| Does your app collect or share user data? | **No** |
| Is data encrypted in transit? | N/A (no transit) |
| Can users request data deletion? | N/A (nothing is collected) |

This is a major trust signal for users — highlight it in your store listing too.

---

## Phase 9 — Target Audience & Ads Declaration

- Target age group: **18+** is safest given the predictive/astrological framing (Google is stricter about astrology-adjacent apps targeted at children)
- Contains ads: **No**
- In-app purchases: **No**

---

## Phase 10 — Privacy Policy URL

Google **requires** a hosted (publicly accessible) URL for your privacy policy — it cannot just live in the app. Options, free of cost:
1. **GitHub Pages** — host `docs/PRIVACY_POLICY.md` as a simple page (free, recommended)
2. **Google Sites** — free website builder, paste the policy text
3. **Notion public page** — free, generates a public URL instantly

Once hosted, paste that URL into Play Console → Policy → App content → Privacy policy.

---

## Phase 11 — Upload & Rollout

1. **Production → Create new release**
2. Upload your `app-release.aab`
3. Add release notes (e.g. "Initial release — 7 numerology traditions, 10 languages, fully free and ad-free")
4. Choose rollout: start with **staged rollout at 20%** to catch any early crashes, then increase to 100% after a few days

---

## Phase 12 — Review Timeline

- First-time app review: typically **a few hours to 7 days**
- You'll get an email once approved or if changes are requested
- Common rejection reasons to avoid: missing privacy policy URL, mismatched data-safety declarations, broken navigation — none of these should affect NumeraVeda given the current setup

---

## Ongoing — Updates

For every future update:
```bash
# Bump versionCode and versionName in android/app/build.gradle
cd android && ./gradlew bundleRelease
```
Then upload the new `.aab` as a new release in Play Console. Same keystore, every time.

---

## Cost Summary

| Item | Cost |
|---|---|
| Play Console registration | $25 USD (one-time, lifetime) |
| Hosting (GitHub Pages for privacy policy) | Free |
| App itself | Free forever, no ads, no IAP |
| **Total ongoing cost to maintain** | **₹0** |

The $25 is Google's only mandatory fee — there is no way to publish on Play Store without it, even for a completely free app. Everything else in this plan costs nothing.
