# Making the app data from the Word volumes

`build.py` reads the volumes (Google Drive folder "تفسیر شریف"), splits them by ayah and writes `web/data/`.
Paths at the top of `seg.py` / `build.py` (U, OUT, the Quran file) must point to where the files are.

- `S2` in `build.py` = for each volume, the block where each ayah (or group of ayahs) starts. Fix a wrong boundary there.
- `GIVEN` = places where the translation line was picked by hand.
- The last step prints `CHECK … lost …`: every paragraph and table cell of the sources must be in the app. Only cover
  pages and headings that repeat the ayah may be listed. Never change a word of the text.
