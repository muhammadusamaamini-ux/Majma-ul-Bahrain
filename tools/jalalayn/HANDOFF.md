# Tafsir al-Jalalayn: how to continue

Work on branch `rooh-ul-bayan-baqarah` (shared with the Rooh ul Bayan work; the app gets both in one update).
The Arabic of all 114 surahs is already here (`NNN-arabic.json`, 186,103 words, from github.com/qortoba/tafsirs, MIT). Do not extract it again.

1. Run `python3 tools/jalalayn/build.py`; its last line says where to continue. Order: surah 1 to 114.
2. Translate about 5,000 Arabic words per run, whole ayahs only, into `NNN-urdu.json`: `{"index": urdu}`, the index is the 0-based position in `NNN-arabic.json`.
   Create the file for a new surah. Valid JSON, `ensure_ascii=False`, `indent=0`.
3. Rules (match `001-urdu.json`):
   - Faithful, complete, scholarly Urdu. Translate every sentence, grammar and qira'at notes too; add nothing. Clarifying words go in (round brackets).
   - Keep every ﴿ ﴾ quote in Arabic exactly as written, in the same order, then its short Urdu meaning in (brackets). Jalalayn explains the ayah word by word, so the brackets read together must give the meaning of the ayah.
   - Hadith and quoted sayings in "double quotes". A word discussed as a word goes in ’’ ‘‘ as in `001-urdu.json`.
   - Honorifics in the Urdu: ﷺ, اللہ تعالیٰ, علیہ السلام, رضی اللہ عنہ, رحمہ اللہ.
   - Do not soften, correct or comment on what the authors say. A misprint in the source stays in the Arabic; note it in `PROGRESS.md`.
4. Run `check.py` (0 errors needed), then `build.py` again, add a row to `PROGRESS.md`, commit (message ends in `[skip ci]`) and push to `rooh-ul-bayan-baqarah` only.

Never push to `main` unless the user says "update the app" (see `tools/rooh-ul-bayan/HANDOFF.md`).
