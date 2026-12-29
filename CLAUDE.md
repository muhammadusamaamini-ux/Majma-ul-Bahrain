# Majma ul Bahrain

Offline Quran + Pashto tafsir app (التفسیر السیفی الضیائی المسمیٰ مجمع البحرین) for Android (WebView) and Windows (Electron).

- `web/` is the whole app. Both shells load it. No internet is used except for the update check.
- `web/data/`: `quran.js` (Arabic, 6236 ayahs), `names.js` (surahs, paras), `index.js` (sections + translations), `sNNN.js` (one tafsir section each).
  They are made by `tools/build.py`; see `tools/README.md`. **Never edit, correct or normalise the words of the tafsir.**
- Covered now: Al-Fatihah, Al-Baqarah 1-154, Ayat al-Kursi. When coverage grows, update the two sentences in `app.js` that name it.
- Second tafsir, Rooh ul Bayan (Arabic, Ismail Haqqi), as the tab "روح البیان": `tools/rooh-ul-bayan/` (see `build.py`) makes `web/data/rb.js` and `rbS_A.js`.
  Arabic from github.com/qortoba/tafsirs (MIT), never change its words. The Urdu under each paragraph is Claude's translation
  (`NNN-urdu.json`), shown with an "AI translation, not checked by a scholar" note. No ayah translation (Kanzul Iman or any other) is added: the user wants only Majma ul Bahrain, Rooh ul Bayan and Jalalayn. `ayah-urdu.json` stays empty `{}`.
  `build.py` shows an ayah only when all its paragraphs have Urdu, and prints where to continue. The app works out the coverage sentence itself (`rbCover`).
- Third tafsir, al-Jalalayn (asked for by the user on 2026-12-29), as the tab "جلالین", made the same way: `tools/jalalayn/` (`HANDOFF.md`, `build.py`) makes `web/data/jl.js` and `jlS_A.js`.
- "Report a mistake" saves a list on the device; the user sends that list to Claude to fix boundaries.
- `app/` = Android shell, `pc/` = Windows shell. `app/majma.keystore` and the app ID `com.usama.majmaulbahrain` must never change.
- Pushes to `main` build both apps and publish release `build-N`.
- **The commit message becomes the "What's new" text** in the update notification: a short title line, then `- ` bullets.
- Every version must keep "Check for updates" and the update notification with what's new.
- Do not send the user download links for updates; they update from inside the app.
- Bookmarks and settings live in localStorage (`mb.*`); updates must never erase them.
- `web/saved.js`: saved ayahs, saved parts of a tafsir and collections (its first lines describe the stored lists; keep reading old data). A saved part is found again by its letters, so it survives small changes of the text.
- Built-in fonts (all OFL): Lateef (Quran), Gulzar (Urdu), Noto Sans Arabic (Pashto and other Arabic/Persian), Noto Naskh Arabic (fallback). Do not ship Calibri, Al Majeed Quranic Font or Jameel Noori Nastaleeq (licences): the app uses the copy installed on the PC (`local()`), or the file the reader adds in Settings (IndexedDB `majma/fonts`). Pashto, Urdu and Quran each have their own font role (`ROLE` in app.js): Quran (ayahs and ﴿ ﴾ quotes) in Al Majeed, Urdu in Jameel Noori, Pashto and all other Arabic/Persian in Calibri.
