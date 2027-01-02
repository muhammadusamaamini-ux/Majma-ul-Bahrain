# Rooh ul Bayan: how to continue (for a new chat)

Work on branch `rooh-ul-bayan-baqarah`. Read `CLAUDE.md`, `PROGRESS.md`, `build.py` and `extract.py` first.

State (2027-01-02 20:10): surahs 1 to 19 are translated on the branch, in full; Ta-Ha (20) is extracted and translated from 20:1 to 20:85 (index 0 to 515 of 916); next is 20:86 (index 516). An-Najm (53) was asked for out of order and is now complete (2027-01-02 20:10, all 200 paragraphs, 58 of 58 ayah parts). Next is Ta-Ha 20:86 (index 516).
The app (newest release) has them up to 12:49. `PROGRESS.md` has the details.

## How to do a surah

1. Get the source from github.com/qortoba/tafsirs (`content/roohalbayan/roohalbayan_NNN*.xml`, sometimes in parts `_01`, `_02`).
   Run `extract.py` on each part (its last line shows the source word count: ours must not be lower) and join the parts in order into `NNN-arabic.json`. Start `NNN-urdu.json` as `{}`.
2. Split the paragraphs into parts of about 8,000 Arabic words, ending at ayah boundaries (an ayah key like `3:31-32` is one unit).
   Translate the parts in parallel with subagents. Each one writes `{"index": "urdu"}` JSON files to a scratch folder and does not touch the repo.
3. Translation rules (match the existing entries in `002-urdu.json`; read a few first):
   - Faithful, complete, scholarly Urdu. Translate every sentence and add nothing; clarifying words go in (round brackets).
   - Keep Quran quotes in Arabic inside ﴿ ﴾ exactly as written, with a short Urdu meaning in (brackets).
   - Hadith and quoted sayings in "double quotes". Honorifics: ﷺ, اللہ تعالیٰ, علیہ السلام, رضی اللہ عنہ, رحمہ اللہ, قدس سرہ.
   - Poetry lines (`v`) start with (شعر) for Arabic or (فارسی شعر) for Persian, then the meaning in one line.
     The Persian uses old print spelling (ك for گ, ج for چ, ب for پ).
   - If a phrase is clearly repeated by a typing error, translate it once and add:
     (اس عبارت کا ایک حصہ عربی متن میں دو بار آیا ہے؛ ترجمہ ایک بار کیا گیا ہے۔)
   - If an honorific is wrong for its person (for example تعالى after a prophet, which `extract.py` often produces),
     use the right one in the Urdu and list it as [index, phrase as printed, phrase with the right honorific] in `honorifics-fix.json`,
     then run `fix_honorifics.py NNN`. It corrects only these script-made honorifics (the user agreed to this on 2026-12-24).
     Never change the book's own words in the Arabic file.
4. Merge all parts into `NNN-urdu.json` (valid JSON, `ensure_ascii=False`, `indent=0`). Check that every index is present and every v-line has its prefix.
5. Run `build.py` and confirm `next: none` for that surah. Open `web/index.html#/a/S/N` in a headless browser for a few ayahs and check the Urdu shows.
6. Add a section for the surah to `PROGRESS.md`. Run `git add tools/rooh-ul-bayan web/data`, commit with a message ending in `[skip ci]`,
   and push to `rooh-ul-bayan-baqarah` only.

## Rules

- Never push to `main` unless the user says "update the app". When they do: merge the branch into `main` with a commit message
  that becomes the "What's new" text (a title line, then `- ` bullets, no `[skip ci]`), push, and check that the build and release succeed.
  Afterwards fast-forward the branch to `main` before the next surah.
- Never add Kanzul Iman or any other ayah translation; `ayah-urdu.json` stays `{}`.
- After each surah, tell the user in short English: ayahs and words done, wrong honorifics, anything odd in the source,
  and remind them to check Settings > Usage (one surah in parallel uses about 1 to 3 million tokens).
