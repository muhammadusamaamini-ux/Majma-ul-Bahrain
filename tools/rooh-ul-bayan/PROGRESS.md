# Rooh ul Bayan: Al-Baqarah progress

Work happens on branch `rooh-ul-bayan-baqarah`. Pushes there do not build the app.
When all of Al-Baqarah has Urdu, the user asks Claude to merge this branch into `main`: that makes one app update.

Each scheduled run translates about 10,000 Arabic words of `002-arabic.json`, ending at the end of an ayah,
writes them into `002-urdu.json`, runs `build.py`, and adds a line below.

| Run (Pakistan time) | Ayahs done | Arabic words this run | Total done |
|---|---|---|---|
| 2026-12-19 01:15 (chat) | 2:1 to 2:3 | 2,132 | 2,132 of 127,614 |
| 2026-12-19 05:39 | 2:4 to 2:6 | 1,519 | 3,651 of 127,614 |
| 2026-12-19 10:37 | 2:7 to 2:9 | 1,541 | 5,192 of 127,614 |
| 2026-12-19 15:43 | 2:10 to 2:15 | 3,434 | 8,626 of 127,614 |
| 2026-12-19 23:43 | 2:16 to 2:24 | 3,271 | 11,897 of 127,614 |
| 2026-12-20 05:46 | 2:25 to 2:33 | 3,847 | 15,744 of 127,614 |
| 2026-12-20 10:48 | 2:34 to 2:42 | 4,379 | 20,123 of 127,614 |
| 2026-12-20 15:44 | 2:43 to 2:52 | 4,200 | 24,323 of 127,614 |
| 2026-12-20 23:45 | 2:53 to 2:60 | 4,662 | 28,985 of 127,614 |
| 2026-12-21 05:44 | 2:61 to 2:73 | 5,069 | 34,054 of 127,614 |
| 2026-12-21 10:44 | 2:74 to 2:87 | 4,808 | 38,862 of 127,614 |
| 2026-12-21 15:44 | 2:88 to 2:102 | 5,014 | 43,876 of 127,614 |
| 2026-12-21 23:45 | 2:103 to 2:113 | 4,979 | 48,855 of 127,614 |
| 2026-12-22 05:43 | 2:114 to 2:124 | 4,794 | 53,649 of 127,614 |
| 2026-12-22 10:44 | 2:125 to 2:130 | 5,018 | 58,667 of 127,614 |
| 2026-12-22 12:37 | 2:131 to 2:157 | 9,810 | 68,477 of 127,614 |
| 2026-12-22 15:51 | 2:158 to 2:181 | 9,800 | 78,277 of 127,614 |
| 2026-12-22 16:47 | 2:182 to 2:202 | 9,735 | 88,012 of 127,614 |
| 2026-12-22 17:15 | 2:203 to 2:227 | 10,056 | 98,068 of 127,614 |
| 2026-12-22 17:58 | 2:228 to 2:286 | 29,650 | Al-Baqarah complete (all 279 ayah parts) |

# Al-Imran (surah 3)

`003-arabic.json` made by `extract.py` from `roohalbayan_003_01.xml` and `roohalbayan_003_02.xml` (joined in that order).

| Run (Pakistan time) | Ayahs done | Arabic words this run | Total done |
|---|---|---|---|
| 2026-12-22 18:26 (chat) | 3:1 to 3:200 | 54,007 | Al-Imran complete (all 189 ayah parts) |

# An-Nisa (surah 4)

`004-arabic.json` made by `extract.py` from `roohalbayan_004_01.xml` and `roohalbayan_004_02.xml` (joined in that order).

| Run (Pakistan time) | Ayahs done | Arabic words this run | Total done |
|---|---|---|---|
| 2026-12-22 18:42 (chat) | 4:1 to 4:176 | 56,771 | An-Nisa complete (all 166 ayah parts) |

# Al-Ma'idah (surah 5)

`005-arabic.json` made by `extract.py` from `roohalbayan_005_01.xml` and `roohalbayan_005_02.xml` (joined in that order).

| Run (Pakistan time) | Ayahs done | Arabic words this run | Total done |
|---|---|---|---|
| 2026-12-22 19:01 (chat) | 5:1 to 5:120 | 39,761 | Al-Ma'idah complete (all 113 ayah parts) |

# Al-An'am (surah 6)

`006-arabic.json` made by `extract.py` from `roohalbayan_006_01.xml` and `roohalbayan_006_02.xml` (joined in that order).

| Run (Pakistan time) | Ayahs done | Arabic words this run | Total done |
|---|---|---|---|
| 2026-12-22 23:42 (chat) | 6:1 to 6:165 | 39,033 | Al-An'am complete (all 164 ayah parts) |

# Al-A'raf (surah 7)

`007-arabic.json` made by `extract.py` from `roohalbayan_007_01.xml` and `roohalbayan_007_02.xml` (joined in that order).

| Run (Pakistan time) | Ayahs done | Arabic words this run | Total done |
|---|---|---|---|
| 2026-12-23 00:03 (chat) | 7:1 to 7:206 | 52,794 | Al-A'raf complete (all 186 ayah parts) |

# Al-Anfal (surah 8)

`008-arabic.json` made by `extract.py` from `roohalbayan_008.xml`.

| Run (Pakistan time) | Ayahs done | Arabic words this run | Total done |
|---|---|---|---|
| 2026-12-23 00:23 (chat) | 8:1 to 8:75 | 20,330 | Al-Anfal complete (all 67 ayah parts) |

# At-Tawbah (surah 9)

`009-arabic.json` made by `extract.py` from `roohalbayan_009_01.xml` and `roohalbayan_009_02.xml` (joined in that order).

| Run (Pakistan time) | Ayahs done | Arabic words this run | Total done |
|---|---|---|---|
| 2026-12-23 03:50 (chat) | 9:1 to 9:129 | 44,135 | All extracted paragraphs translated (all 120 ayah parts), but see the gap below |

# Known gap: `extract.py` skips source text (found 2026-12-23; FIXED: all nine surahs are filled)

The old `extract.py` read only text inside `<p>` tags. In the source, the prose after a line of poetry often stands outside `<p>`,
so it was left out of `NNN-arabic.json`, and so it has no Urdu. "Complete" in the tables above means only the extracted paragraphs.
Example: 9:112 stops at العابدون; the commentary from الراكعون to وبشر المؤمنين is in the XML but not in the JSON.

| Surah | Words extracted | Words skipped | Ayah parts affected |
|---|---|---|---|
| 1 | 6,475 | 3,360 | 4 of 7, **filled 2026-12-23** |
| 2 | 127,726 | 78,093 | 154 of 279, **filled 2026-12-23** |
| 3 | 54,007 | 21,288 | 76 of 189, **filled 2026-12-23** |
| 4 | 56,771 | 27,211 | 84 of 166, **filled 2026-12-23** |
| 5 | 39,761 | 23,063 | 59 of 113, **filled 2026-12-23** |
| 6 | 39,033 | 23,328 | 65 of 164, **filled 2026-12-23** |
| 7 | 52,794 | 31,461 | 75 of 186, **filled 2026-12-23** |
| 8 | 20,330 | 12,989 | 35 of 67, **filled 2026-12-23** |
| 9 | 44,135 | 34,884 | 68 of 120, **filled 2026-12-23** |
| Total | 441,032 | 255,677 (37% of the source) | |

The fixed `extract.py` takes all text in order. Old paragraphs keep their Arabic and Urdu; only the new ones are translated. Surahs marked "filled" are now whole.

# Yunus (surah 10)

`010-arabic.json` made by the fixed `extract.py` from `roohalbayan_010.xml`, then `fix_honorifics.py`.

| Run (Pakistan time) | Ayahs done | Arabic words this run | Total done |
|---|---|---|---|
| 2026-12-24 00:51 (chat) | 10:1 to 10:109 | 40,048 | Complete, all 106 ayah parts |

Misprinted Quran quotes kept as in the source: 10:51 (وقد منتم for وقد كنتم) and 10:75 (وما كانوا مجرمين for وكانوا قوما مجرمين).

# Hud (surah 11)

`011-arabic.json` made by `extract.py` from `roohalbayan_011_01.xml` and `roohalbayan_011_02.xml`, then `fix_honorifics.py` (61 corrected).

| Run (Pakistan time) | Ayahs done | Arabic words this run | Total done |
|---|---|---|---|
| 2026-12-25 04:21 (chat) | 11:1 to 11:123 | 54,410 | Complete, all 122 ayah parts |

Source oddities, kept as printed: 11:121 lacks لا (للذين يؤمنون); hadith stand in Quran brackets at 11:31 and 11:115; the wine-price ruling at 11:60
has words missing; a needed لا is missing at 11:32 (the Urdu says so). 11:42 holds the author's disputed view on the Prophet's parents, marked in the Urdu as his.

# Yusuf (surah 12)

`012-arabic.json` made by `extract.py` from `roohalbayan_012_01.xml` and `roohalbayan_012_02.xml`; then `fix_honorifics.py` (51 corrected).

| Run (Pakistan time) | Ayahs done | Arabic words this run | Total done |
|---|---|---|---|
| 2026-12-25 04:34 (chat) | 12:1 to 12:49 (index 0 to 717) | 28,898 | 28,898 of 57,936. Next: 12:50, index 718 |
| 2026-12-26 10:32 (chat) | 12:50 to 12:111 | 29,038 | Complete, all 110 ayah parts |

12:40 prints ﴿الا الله﴾ for الا لله, 12:51 ﴿حصص الحق﴾ for حصحص, 12:54 ﴿لدنيا﴾ for لدينا; kept as in the source. At 12:87 two hadith qudsi stand in Quran brackets.

# Ar-Rad (surah 13)

`013-arabic.json` made by `extract.py` from `roohalbayan_013.xml` (26,600 words; source 26,176), then `fix_honorifics.py` (15 corrected so far).

| Run (Pakistan time) | Ayahs done | Arabic words this run | Total done |
|---|---|---|---|
| 2026-12-27 12:23 (scheduled) | 13:1 to 13:6 (index 0 to 104) | 4,966 | 4,966 of 26,600. Next: 13:7, index 105 |
| 2026-12-27 15:43 (scheduled) | 13:7 to 13:14 (index 105 to 191) | 5,137 | 10,103 of 26,600. Next: 13:15, index 192 |
| 2026-12-27 23:48 (scheduled) | 13:15 to 13:23 (index 192 to 314) | 5,148 | 15,251 of 26,600. Next: 13:24, index 315 |
| 2026-12-28 05:44 (scheduled) | 13:24 to 13:31 (index 315 to 395) | 4,908 | 20,159 of 26,600. Next: 13:32, index 396 |
| 2026-12-28 10:45 (scheduled) | 13:32 to 13:41 (index 396 to 491) | 5,246 | 25,405 of 26,600. Next: 13:42, index 492 |
| 2026-12-28 15:49 (scheduled) | 13:42 to 13:43 (index 492 to 522) | 1,198 | Complete, all 43 ayah parts (26,607 words after honorific fixes) |

Source oddities, kept as printed: 13:4 drops ﴿صنوان﴾ before "نعت لنخيل" (index 60) and prints وزره for ﴿وزرع﴾ (index 73);
13:6 prints "مضت رمن قبلهم المثلات}" for ﴿من قبلهم المثلات﴾ (index 86), فالرجل for فالرجاء (index 100), and "جواز العقوبة بدون التوبة"
where the sense is forgiveness without repentance (index 94; the Urdu says so).
13:13 index 177 runs two sentences together ("اعتى من ذلكفاذهب", a قال seems missing) and index 189 prints الماؤ for الماء.
13:17 index 217 prints البقاء where البقاع (places) is meant, index 219 تاب (likely تذاب), and index 221 "فان ذلك الزبد ويتأخر وجوده الاستمرارى" seems to miss a word (the Urdu says so).
13:18 index 226 prints لى for الى; index 234 puts the Prophet's words "انما ذلك العرض..." inside ﴿ ﴾ though they are hadith, not Quran (the Urdu gives them as hadith).
13:20 index 264 prints "بمقدوره على انفسهم" (likely بما عقدوه). 13:21 index 281 prints مرفوض where مفروض is meant (the Urdu says so).
13:22 index 286 starts "رى -" for "روى -"; index 291 has a muddled phrase "ما لا يستقبح اقل منه فى المبالغة" (the Urdu says so);
index 300 prints والرحمان for والحرمان and index 303 "يتبعون الحسنة بالسيئة" in reversed order (both noted in the Urdu); index 313 ends with an unclear word بقى.
Wrong honorifics fixed this run: index 213 "فقال تعالى ما اقضى" and index 240 "انه تعالى قال لجبريل" (both the Prophet, now ﷺ).
13:24 index 316 prints عليم for عليهم and 317 is a lone half-line of Persian verse; index 318 ياقون for ياقوت; index 320 الضم for الصنم.
13:26 index 346 prints يسبط for ﴿يبسط﴾ and فارغقهم for فاغرقهم (the Urdu notes the first). 13:28 index 355 says "four hearts" but names three;
index 363 prints الجانى for الجامى and has an unclear "من نسبته" (both noted in the Urdu). 13:29 index 376 "لم يكن مستحقا لان يعبد" only makes sense as a question (the Urdu says so).
13:31 index 385 drops ﴿سيرت به الجبال﴾ before "والمعنى بالفارسية" and prints ةجه for وجه; index 391 gives the sayings of Abu Bakr, Uthman and Ali but not Umar (both noted in the Urdu).
Wrong honorifics fixed on 2026-12-28: index 316 "حضرت رسالت تعالى", 318 "فقال تعالى بلغ", 356 "فقال تعالى الا", 386 "قال تعالى والذى" (the Prophet, now ﷺ);
355 "لخليله تعالى" and 385 "عليه تعالى هذه" (now عليه السلام); 356 "بذكره ﷺ" (Allah's remembering them, now تعالى).
13:34 index 414 prints "تار القطيعة" for نار; 13:35 index 426 prints "الى هى" for التى. 13:37 index 444 runs three different verses together inside one ﴿ ﴾ (the Urdu says so).
13:38 index 446 prints "فى النهار" where "فى النهاية" is meant and يزعجم for يزعجهم; index 452 prints the hadith as "اشبعت خلقى وخلقى" for اشبهت (both noted in the Urdu).
13:39 index 458 prints القب for القلب; index 459 "باطن البد فو قول" for "باطن العبد وهو قول"; index 465 واثبا for واثباتا; index 466 has "حق تعالى وتعالىنظر" (the Urdu: حق سبحانہ و تعالیٰ).
13:40 index 483 prints نبض for نقبض (noted in the Urdu); index 484 has an unclear "وعندنا" after ﴿نعدهم﴾.
Wrong honorifics fixed on 2026-12-28 (second run): 438 "يدعونه تعالى", "خطاب له تعالى"; 448 "وطاف تعالى", "واوتى تعالى", "اعطى تعالى"; 449 "ازواجه تعالى";
459 "خاص به تعالى"; 475 "وقوله تعالى فى الحديث"; 484 "كما كان تعالى يخبر", "وقال تعالى رأيت الجنة" (the Prophet, now ﷺ); 445 "لداود تعالى", 448 "وسليمان تعالى" (now عليه السلام).
13:42 index 494 prints المثتوى for المثنوى; index 501 للمك for للملك. 13:43 index 508 "نزلت فى فالمراد" misses a word after فى (the Urdu says so); index 521 المحودية for المحمودية.
Wrong honorifics fixed on 2026-12-28 (third run): 492 "بابراهيم/بموسى/بعيسى/بصالح تعالى" (now عليه السلام); 502 "انه تعالى امر فى", "امر تعالى براحلته", "فقال تعالى ما انتم"; 504 "للرسول تعالى"; 508 "نعته تعالى" (the Prophet, now ﷺ).

# Ibrahim (surah 14)

`014-arabic.json` made by `extract.py` from `roohalbayan_014.xml` (459 paragraphs, 21,304 words; source 20,969), then `fix_honorifics.py` (29 corrected).

| Run (Pakistan time) | Ayahs done | Arabic words this run | Total done |
|---|---|---|---|
| 2026-12-28 15:49 (scheduled) | 14:1 to 14:7 (index 0 to 85) | 3,974 | 3,974 of 21,304. Next: 14:8, index 86 |
| 2026-12-28 23:45 (scheduled) | 14:8 to 14:21 (index 86 to 189) | 5,213 | 9,187 of 21,304. Next: 14:22, index 190 |
| 2026-12-29 05:44 (scheduled) | 14:22 to 14:34 (index 190 to 289) | 5,644 | 14,831 of 21,304. Next: 14:35, index 290 |
| 2026-12-29 10:44 (scheduled) | 14:35 to 14:46 (index 290 to 423) | 4,845 | 19,676 of 21,304. Next: 14:47, index 424 |
| 2026-12-29 15:49 (scheduled) | 14:47 to 14:52 (index 424 to 458) | 1,629 | Complete, all 50 ayah parts |

Source oddities, kept as printed: index 1 السللوك for السلوك; index 5 الحنجدى (index 16 has الخجندى) and المكتوبة where المكتومة (hidden) seems meant; index 7 جسم for چشم in the Persian;
index 9 "لى نور" for "الى نور" and "اله تعالى" for "الله تعالى"; index 11 "فى تقتضى" where "فلا تقتضى" is meant (the Urdu says so);
index 23 is only "}}" (the end of the quote ﴿دعوا هنالك ثبورا﴾ in index 22; the Urdu says there is nothing to translate); index 25 repeats "ان لا يرضى" and prints شهواتنا for شهواتها;
index 32 باسنتهم for بألسنتهم and المتشبعة for المتشعبة; index 39 فضيحة for فصيحة; index 41 puts the commentary word بالخروج inside ﴿ويهدى من يشاء بالخروج﴾ (the Urdu says so);
index 44 gives "الغزالى كرم الله وجهه" (kept); index 45 وحدث for وحدت; index 54 "اذا لم يجبه" for اذ and "او ان اجابه" for وان; index 56 "عند الكلام" where a dying person seems meant (the Urdu says so);
index 57 تصفيان for نصفان; index 66 quotes ﴿ولنبلونكم بالشر والخير فتنة﴾ (the mushaf has ونبلوكم); index 73 repeats a clause of Sa'di al-Mufti (translated once) and prints لذك for ذلك;
index 75 الأويلات for التأويلات; index 78 نشمين for نشيمن; index 80 "لك يحرم" for "لم يحرم".
14:9 index 96 prints the hadith as "رفع الى الدنيا" for "رفع لى الدنيا" and العدنية for العدنانية; index 97 بالمعدزات for بالمعجزات, قبين for فبين; index 102 "علامة الشر والسعادة" seems to miss words (all noted in the Urdu).
14:10 index 103 تعلا for تعالى. 14:13 nothing odd. 14:14 index 131 has a loose phrase "وحدثهم وسجدنا شكرا لله تعالى" (translated literally, noted). 14:12 index 118 لحلاج for الحلاج.
14:15 index 138 prints the ayah as "رواستفتحوا ... }". 14:17 index 147 prints ﴿وما هو بميت﴾ as "وماهو ما بميت" and فيشير where فيسيغه seems meant; index 151 "عيون الانسان" for "انسان العيون".
14:18 index 156 المبينة for المبنية; index 157 "مل عليه ثعبان" where حمل seems meant. 14:19 index 167 prints "صلى الله علسه وسلم", a stray يذهبكم, and repeats "فقامت لك" (translated once).
14:20 index 170 بمعتذر for بمتعذر; index 174 يتصمن for يتضمن; index 176 بنطق for فنطق and "يا رسول رسول الله"; index 177 "ولم يأخذوهم بالصعود" for "ولم يأخذ وهم بالصعود". 14:21 index 180 "يكون الرجل" for "للرجل".
Wrong honorifics fixed on 2026-12-28 (second run): 97 "جنابه تعالى"; 150 "ارضعته تعالى", "بولادته تعالى"; 153 "شفاعته تعالى", "خصائصه تعالى"; 157 "فقال تعالى كل قبر"; 161 "اتى تعالى بسبايا"; 162 "فقال تعالى ما بال"; 176 "فقال تعالى بلغ" (the Prophet, now ﷺ).
14:22 index 192 "لقوله الله" (no تعالى); index 193 مزاق for مذاق; index 194 بيزاز for بيزار; index 197 مبعود where the Mathnawi has مطرود. 14:23 index 201 بقومه for بقوله.
14:25 index 205 "لا ثمارها" for لاثمارها. 14:26 index 207 الكسوب (الكشوث, dodder, seems meant); index 213 "حق تعالى وتعالىتشبيه".
14:27 index 218 جوجيس for جرجيس; 219 "رياض الموصل جبار" and فشدر; 221 صلوا for ضلوا; 228 لكل for لكن; 230 فقبض for فقيض; 232 السوطى for السيوطى; 245 المتنقط for المتيقظ.
14:28 index 246 فحفظا for فقحطوا; 247 drops "بنو المغيرة" from the list of the two clans (the Urdu adds it in brackets). 14:31 index 259 prints the ayah with الذى for الذين; 264 "ام من قبل" for "اى من قبل".
14:32-34 index 271 "ثمر او كان" for "ثمرا وكان"; 276 مصلا for مصر; 285 "ايسرّك الله انك مجنون" (stray الله); 287 نعتش for نعمتش (all noted in the Urdu where it matters).
14:35 index 290 "لوقوع الامن الا من فيه" (garbled); 292 تياعد for تباعد and an unclear "لا هى"; 293 واجبنا for واجنبنا. 14:37 index 311 اليلقع for البلقع; 321 "لى عبادك" for "الى عبادك"; 326 opens a Persian "[" that never closes.
14:40 index 336 معدّ لا for معدلا and "وهو يخالف قوله" where "does not contradict" is meant (noted in the Urdu). 14:41 index 337 وهاذ for وهذا; 338 quotes ﴿فلما تيبن﴾ for تبين and الحالة for الخالة; 342 يكرم for يكره; 346 "اسفلى" and "لكيلا يحجبونى وعن رؤيتك".
14:42 index 351 ولا تخزن for ولا تحزن. 14:43 index 358 "احمد بن حضرويه" (usually خضرويه); 371 "قال السعدى فى سره" (unclear). 14:44 index 377 "او" for "اى" after the Persian. 14:46 index 422 وجاوزنا for وجاوزوا (all noted in the Urdu where it matters).
14:47 index 426 (Persian) has "جها نيزه" for چهار نيزه, an unclear "روز ستبق", and a missing verb after "بهوا"; 431 the Mathnawi line "ذلت نفسه"; 436 "لا تبدلان مرتين" though the passage then describes two changes (noted in the Urdu); 440 "شددنه شاد" for "شددته شدا";
442 فيرحق for فيحرق; 447 اوراح for ارواح; 449 quotes ﴿ولينذورا به﴾ for ﴿ولينذروا به﴾; 450 "ما كانوا يعملون" where يعلمون seems meant, and a Persian "[" closed by "}"; 453 همست بست for همت پست; 454 الملوى for المولى (all noted in the Urdu where it matters).
Wrong honorific fixed on 2026-12-29 (second run): 337 "قبل تبين الامر له تعالى" (Ibrahim, now عليه السلام).
Wrong honorifics fixed on 2026-12-29: 201 "فانه تعالى لما ام", "فما صلاه تعالى لنفسه"; 229 "وكان تعالى اذا فرغ"; 271 "وكان تعالى ياخذ"; 283 "بيعمبر ماست تعالى" (the Prophet, now ﷺ).
Wrong honorifics fixed on 2026-12-28: 31 "بلوط تعالى" (now عليه السلام); 32 "ولقد بعث تعالى"; 33 "انه تعالى انما بعث", "فهو تعالى مبعوث"; 54 "رسولنا تعالى مبعوثا", "دعوته تعالى فكان" (the Prophet, now ﷺ).

# Al-Hijr (surah 15)

`015-arabic.json` made by `extract.py` from `roohalbayan_015.xml` (564 paragraphs, 25,443 words; source 25,022), then `fix_honorifics.py` (25 corrected).

| Run (Pakistan time) | Ayahs done | Arabic words this run | Total done |
|---|---|---|---|
| 2026-12-29 15:49 (scheduled) | 15:1 to 15:13 (index 0 to 76) | 3,334 | 3,334 of 25,443. Next: 15:14, index 77 |
| 2026-12-29 23:45 (scheduled) | 15:14 to 15:25 (index 77 to 179) | 5,268 | 8,602 of 25,443. Next: 15:26, index 180 |
| 2026-12-30 05:45 (scheduled) | 15:26 to 15:40 (index 180 to 287) | 5,262 | 13,864 of 25,443. Next: 15:41, index 288 |
| 2026-12-30 15:43 (scheduled) | 15:41 to 15:74 (index 288 to 421) | 5,053 | 18,917 of 25,443. Next: 15:75, index 422 |
| 2026-12-30 23:34 (asked by the user) | 15:75 to 15:99 (index 422 to 563) | 6,526 | Complete, all 91 ayah parts |

Source oddities, kept as printed: index 1 "وما ابا من المتكلفين" for "وما انا"; 5 to 7 split the ayah quotes with stray { and }}; 21 "لا تتضى" for "لا تقتضى"; 25 "جعل مقدر" where اجل seems meant;
32 "شفتى" (lips) where the eyelids are meant; 36 اولالياء and "ائرة العشق" for دائرة; 42 "وهر مركبة" for "وهى"; 43 "بعد ذراريهم" for بعض; 45 "لانها بين اسمين" (a negation seems missing) and "الى انكروه" for الذى;
57 "ابن داود" (usually ابو داود); 60 "ابى يوما تعالى": the source has an honorific mark here, which the script made تعالى; it reads as "come!" and was kept; 62 "سيف الذين" for الدين, "ونو عينى" for "ونور عينى", and the Sayf al-Din quote sits inside the Farazdaq story;
74 "وزتفكر" for "ولا تفكر" (all noted in the Urdu where it matters).
15:15 index 83 قمسين for قسمين. 15:18 index 98 "قطاع السموات" (قطان, dwellers, seems meant); 100 "مكان كذبا" for "كان كذبا"; 102 "تترا اى الناس فتتلون" for "تتراءى للناس فتتغول"; 103 "بعثة للنبى" and معنىى; 114 a garbled clause "الا ان ترتفع الحاجة والضرورة بانه اوقع المكالمة".
15:19 index 116 "الله تعالى وتعالىقبل" (تعالى twice, as in 14:26 index 213). 15:21 nothing odd. 15:22 index 136 "حال مقدور" for "حال مقدرة"; 138 "لاعتبار اطلاقها" for "لا باعتبار". 15:23 index 142 "بمواقت طاعات" for بموافقت; 159 حدا for خدا (Persian). 15:24 index 164 "ام من تقدم" for "او من".
15:25 index 166 "يتقدم ... ليراها" where "لئلا يراها" (so as not to see her) is meant; 168 الصحح for الصحيح; 169 "غلى المكاره" for على; 173 and 174 "الا بعد" for الابعد, "ولا حياء" for "ولاحياء"; 177 "وكان ذائقة من وجوده" where واثقا seems meant (all noted in the Urdu where it matters).
15:26 index 181 "حق تعالى وتعالىآدم" (تعالى twice) and an unclear بتغريبها. 15:28 index 189 a stray "\[" and "بهجت" for بجهت; 190 "لان فى الجمعية" (a word seems missing). 15:29 index 201 "لروح" for الروح.
15:31-33 index 222 "وفيه ذكره تفريق" (garbled); 232 خاست for "خاك است"; 235 "آدم ر ينبغى" (stray ر). 15:34-35 index 241 لبيض for ابيض; 244 وقع for وقوع. 15:37 index 255 "عيله السلام".
15:39 index 268 prints the ayah word as يما for بما (noted in the Urdu). 15:40 index 275 اخصلتهم for اخلصتهم.
15:41 index 288 "الى الوصول الى من غير" (a word, probably الىّ, seems lost). 15:42 index 289 الوجوج for الوجود; 295 اشراة for اشارة. 15:43-44 index 306 the list from Bahr al-Ulum names only six organs for "seven" (noted in the Urdu); 308 "درهرفت" for "در هر هفت".
15:45 index 312 وردجاتها for ودرجاتها, "لو لكل" for "او لكل". index 314 quotes ﴿يأكاون﴾ for ﴿يأكلون﴾. 15:47 index 321 "قيل تزكية النفس" for "قبل". 15:50 index 333 "وترجيح وعد الطف" (garbled); 337 "لقى يحيى عليهما السلام" (عيسى seems missing; the Urdu adds it in brackets) and تعاللى.
15:52 index 346 "يعجل حنيذ" for "بعجل". 15:56 index 351 "البيان" for "لبيان"; 353 "مة شهوته" for "من", مخصه for وخصه. 15:60 index 359 "واسمها واهله" (the name واهلة). 15:63-64 index 362 فيمتورن; 363 "بالمتقين" for "باليقين". 15:65 index 367 a garbled Persian "بنجم لست".
15:66 index 370 استثى for استثنى. 15:72 index 401 "ويمتازون" (unclear). 15:74 index 417 a Persian gloss without its opening "[", طردانيم for گردانیم; 419 "او كان طبخت" for "كانت".
15:76 index 423 "ويروم" for "ويرون". 15:77 index 427 "قلبكم" for "قبلكم", خراجه for خواجه, "مجدوانى" for غجدوانى, خزقه for خرقه. 15:79 index 436 "يوم الظلمة" for "يوم الظلة"; 438 quotes ﴿لبأمام﴾; 447 النيى for النبى; 453 "جيكرست" for "ديكرست".
15:80 index 456 لاتقانهم for لاتفاقهم; 457 "اذا لكل اخذون" for "اذ الكل آخذون". 15:83 index 465 opens the ayah with { and closes with ]. 15:85-87 index 474 "قم قسمت" for "ثم"; 482 garbled Persian; 489 وائمر for وأمر; 494 "اى لا مظهر الآيات الحق" (garbled);
495 "جذبة لحق", "العلم بمن" for "العليم بمن", "البزوافاويه" for "البز والافاويه". 15:88 index 498 "فان اوتيته" for "فان ما اوتيته"; 502 ينخط for ينحط. 15:90-91 index 512 "لا نزال" for "لانزال"; 513 "على لنبى" and "فان عليه الصلاة" (فانه); 514 "ابطال اسمعه" for اسمه; 515 "مفعولا او لا" for "اولا".
15:93 index 522 للؤمنين, يألكون. 15:94 index 528 "والحقائق" twice (translated once, noted); 533 "فقالاللهم" and "والوزغ والارتعاش" (the gloss is cut short). 15:95-96 index 536 "عمر بن العاص" for عمرو, السعاب for الشعاب, صتر for صار; 537 مشيئته for مشيته. 15:98 index 555 "جمل عليها" where "حمل عنها" seems meant. 15:99 index 560 ends with a stray "وحقيقة.".
Wrong honorifics fixed on 2026-12-30 (third run): 427 "حضرت رسالت تعالى" and 538 "سيد عالم تعالى" (Persian), 447 "عن النيى تعالى", 468 "خشى تعالى", 487 "وكان تعالى احسن الناس", 495 "قوله تعالى لابى سعد", 533 "يغمز به تعالى", 536 "الاستهزاء به تعالى" (the Prophet, now ﷺ); 467 "ان صالحا تعالى"; 510 "لآدم تعالى" (now عليه السلام).
Wrong honorifics fixed on 2026-12-30 (second run): 332 "حضرت بيغمبر تعالى" (Persian; the Prophet, now ﷺ); 346 "وانما قاله تعالى حين"; 350 "وكان مقصده تعالى استعظام" (Ibrahim, now عليه السلام); 382 "بحسب اعتقاده تعالى"; 385 "وكان تعالى يمنعهم"; 394 "ان لوطا تعالى لما" (Lut, now عليه السلام).
Wrong honorifics fixed on 2026-12-30: 190 "والساجدين لآدم تعالى"; 209 "على انه تعالى بمنزلة" (Adam, now عليه السلام).
Wrong honorifics fixed on 2026-12-29 (second run): 96 "فاذا كان قرينه تعالى"; 97 "انما يستعيذ تعالى", "من وسوسته تعالى", "من نوره تعالى", "انه تعالى لا يعمل"; 103 "وقد ابطله تعالى بقوله" (the hadith "لا غول") (the Prophet, now ﷺ).
Wrong honorific fixed on 2026-12-29: 3 "حضرت رسول تعالى" (Persian; the Prophet, now ﷺ).

# An-Nahl (surah 16)

`016-arabic.json` made by `extract.py` from `roohalbayan_016.xml` (772 paragraphs, 45,817 words; source 45,059), then `fix_honorifics.py` (29 corrected).

| Run (Pakistan time) | Ayahs done | Arabic words this run | Total done |
|---|---|---|---|
| 2026-12-30 23:48 (scheduled) | 16:1 to 16:8 (index 0 to 69) | 4,963 | 4,963 of 45,817. Next: 16:9-11, index 70 |
| 2026-12-31 00:21 (asked by the user) | 16:9-11 to 16:19 (index 70 to 149) | 5,001 | 9,964 of 45,817. Next: 16:20, index 150 |
| 2026-12-31 02:48 (asked by the user, "next 50") | 16:20 to 16:40 (index 150 to 244) | 5,459 | 15,423 of 45,817. Next: 16:41, index 245 |
| 2026-12-31 02:55 (same request) | 16:41 to 16:53 (index 245 to 298) | 3,159 | 18,582 of 45,817. Next: 16:54-55, index 299 |
| 2026-12-31 03:00 (same request) | 16:54-55 to 16:68-69 (index 299 to 390) | 5,478 | 24,060 of 45,817. Next: 16:70, index 391 |
| 2026-12-31 05:44 (scheduled) | 16:70 to 16:80 (index 391 to 475) | 4,986 | 29,046 of 45,817. Next: 16:81, index 476 |
| 2026-12-31 15:44 (scheduled) | 16:81 to 16:96 (index 476 to 582) | 5,039 | 34,085 of 45,817. Next: 16:97, index 583 |
| 2026-12-31 17:18 (scheduled, ~1,000-word batch) | 16:97 to 16:99 (index 583 to 590) | 830 | 34,915 of 45,817. Next: 16:100, index 591 |
| 2026-12-31 18:18 (scheduled, ~1,000-word batch) | 16:100 to 16:101 (index 591 to 604) | 1,072 | 35,987 of 45,817. Next: 16:102, index 605 |
| 2026-12-31 19:18 (scheduled, ~1,000-word batch) | 16:102 to 16:105 (index 605 to 624) | 1,155 | 37,142 of 45,817. Next: 16:106, index 625 |
| 2026-12-31 20:18 (scheduled, ~1,000-word batch) | 16:106 to 16:109 (index 625 to 640) | 849 | 37,991 of 45,817. Next: 16:110, index 641 |
| 2026-12-31 21:18 (scheduled, ~1,000-word batch) | 16:110 to 16:111 (index 641 to 657) | 1,093 | 39,084 of 45,817. Next: 16:112-113, index 658 |
| 2026-12-31 22:18 (scheduled, ~1,000-word batch) | 16:112-113 to 16:114 (index 658 to 671) | 949 | 40,033 of 45,817. Next: 16:115, index 672 |
| 2026-12-31 23:18 (scheduled, ~1,000-word batch) | 16:115 to 16:117 (index 672 to 692) | 920 | 40,953 of 45,817. Next: 16:118, index 693 |
| 2027-01-01 00:18 (scheduled, ~1,000-word batch) | 16:118 to 16:121-122 (index 693 to 711) | 927 | 41,880 of 45,817. Next: 16:123, index 712 |
| 2027-01-01 01:18 (scheduled, ~1,000-word batch) | 16:123 to 16:124 (index 712 to 728) | 1,078 | 42,958 of 45,817. Next: 16:125, index 729 |
| 2027-01-01 02:18 (scheduled, ~1,000-word batch) | 16:125 (index 729 to 753) | 1,128 | 44,086 of 45,817. Next: 16:126-127, index 754 |
| 2027-01-01 03:18 (scheduled, ~1,000-word batch) | 16:126-127 to 16:128 (index 754 to 771) | 1,220 | Complete, all 116 ayah parts (45,817 words). Next: Al-Isra (17), to be extracted |

Source oddities, kept as printed: index 1 quotes ﴿فلا تسعجلوه﴾ for تستعجلوه, and stray { } [ ] around the ayah words; 8 "ويبر خفيات" (ويبصر seems meant); 11 "وهو بشيع" (شنيع); 12 "ابن ابى حيثمة" for خيثمة, "عنه قوله تعالى" for "عند"; 13 "خالج بن سنان" for خالد;
14 quotes the ayah as ﴿على ما يشاء﴾ (the ayah has "من", as index 19 quotes it), "كن نيست" for "كه نيست", "سعدى المتفى" for المفتى; 17 "اقصى كمالات القوة العلمية" twice (the second seems meant as العملية), وكفاء الحوادي; 19 بتبجل for بتجلى;
24 "لا بالباطل والبعث" for والعبث; 28 "شرعة نسيانهم" for سرعة; 29 "اى بن خلف" for ابى, and the Persian gloss sits inside ﴿ ﴾; 31 "يعد ان خلقوا" for بعد; 35 quotes ﴿فيها دف﴾ without the hamza; 50 "محمد بن الحسين بن على" for الباقر (he is محمد بن على بن الحسين);
53 "اصلب ونقل" (واثقل?); 54 "الكسب ... بكسب الماء" for السكب; 55 الورود for الورد; 60 "ركبهم بنى" for نبى, النى for النبى; 63 الظم for الظلم (all noted in the Urdu where it matters).
16:9-11 index 72 the flag pictures of the source are printed as "88-", and "ليلة الاثنين والعشرين" (a date, garbled); 74 "تقليح الاذهان" for تلقيح; 80 "غصب الحبيب" for غضب; 82 a hadith and a Persian gloss sit inside ﴿ ﴾; 83 "الخب" for الحب, and a sentence on the owl that does not follow on;
85 "تحت على الكرم" for تحث. 16:12 index 95 ملوكته for ملكوته; 100 مختفا for مختلفا; 101 فمر for قمر. 16:14 index 108 "الغرف" for العرف; 114 "ففرق" for فغرق, and "حق تعالى وتعالىازروى" (تعالى twice, Persian). 16:15 index 119 "نبت" for ثبت; 122 the first half of a Persian verse is missing (only ">").
16:16 index 124 "النعس" for النعش; 125 "ثم كفروا" for "ثم كفوا"; 133 and 134 the closing }} of a quote stands alone as index 134. 16:17 index 135 quotes ﴿ومنه من يمشى﴾ for ومنهم, "اللعقلاء", "يا هل مكة". 16:18 index 139 "القب" for القلب.
16:20 index 150 "شنأهم" for شأنهم. 16:22 index 154 "وهم قول" for "وهم قوم". 16:23 index 156 "الجبال المتكبر" for الجبار. 16:24 index 164 "عن السعدى" (السدى is usual), "وباطيلهم" for واباطيلهم. 16:25 index 166 "على يوم القيامة" for الى; 171 "احدورر" for "احد وزر".
16:48-49 index 282 الجسام for الاجسام; 284 الثابة, الملخوقات, الشمش; 285 "بقول الفقير" for يقول, "عظيما" for تعظيما. 16:50 index 293 "وفه" for وفيه. 16:53 index 298 تتضعرون for تتضرعون.
Wrong honorifics fixed on 2027-01-01 03:18: 755 "ثم دعا تعالى ببردته", 757 "وقال له تعالى هل" and "انه تعالى كرهه", 758 "فكفر تعالى عن يمينه", 761 "ثم امر به تعالى صريحا" and "وصبره تعالى" (all the Prophet; now ﷺ).
16:126-127 index 754 "معابة" for معاقبة; 755 "هذا الآية", "وقال المؤمنين" for المؤمنون; 759 "تحرير المثلة" for تحريم; 760 "ليؤديه" for ليؤدبه; 762 "يسجع عليه" for يشجع. 16:128 index 767 "مشاد الدينورى" for ممشاد; 769 "المركه" for المكره.
Wrong honorific fixed on 2026-12-31 (second run): 192 "ان نوحا تعالى" (now عليه السلام).
16:54-55 index 300 الآلة for الآلهة; 301 "يقاوت" for ياقوت; 306 "من الكفار" for الكفران. 16:56 index 307 ويعقتدون. 16:57-58 index 310 "الاولا" for الاولاد. 16:60 index 315 "غير المجالس" (المجانس seems meant); 318 "سعبة بن علمة". 16:61 index 324 "ويتناسوا" (ويتناسلوا?).
16:70 index 398 "طور الفضولية" for الطفولية (and "seven stages" lists six); 399 الانحاط; 403 quotes ﴿لكيلا لا يعلم﴾ (extra لا). 16:71 index 411 "ممالكيهم" for مماليكهم; 413 "مذوما" for مذموما; 414 "يعطمنى" for يطعمنى; 415 "بيش وثن" (شمن is usual).
16:73 index 422 quotes ﴿زقا﴾ for رزقا. 16:75 index 433 "الاربشاد", "فضلا عن العباد" (العبادة seems meant). 16:76 index 435 "ذور أى"; 436 "حى من مدلج" (Ans is of مذحج), شهيده. 16:77 index 439 "لان بعض المقدورات" (لانه), "طهور" for ظهور; 443 "يغربها" (unclear; read as "gives").
16:78 index 448 and 449 "حسن" for حس; 456 "لعلكم تشركون" for تشكرون. 16:79 index 459 "الريوش"; 461 "فتعلوا" for فتعلقوا, "عيله"; 464 Persian "سوى سبا" for سما; 466 "وعودا", "الا هواء"; 467 "وعد الله وعقابه" for وعيد, "يجنب" for بجنب, "الحياة" for الحياء.
16:80 index 471 "فلا جوز"; 473 says "ويجوز الانتفاع بشحوم الميتة" right before the hadith that forbids it (kept as printed).
Wrong honorific fixed on 2026-12-31 05:44: 440 "قال تعالى ما اعددت لها" (the Prophet speaking; now ﷺ).
16:82-83 the key 16:82 covers index 496 (the words of 16:83) and 16:83 starts at 498 with the Ta'wilat quote. 16:86 index 508 is only the closing "}" of a quote; 516 starts with "}}" and has "غير مبنية" for مبينة.
16:88 index 506 "صاحبوا" for صاحوا; 513 "حميتها", "المهم" for ألمهم; 514 "خمسة انها رمن صفر" for "انهار من", "تطيهر". 16:90 index 533 "من الماء" (المال seems meant), "لجلاله"; 543 "آخر الخبطة" for الخطبة. 16:92 index 560 "تبشبيه"; 561 "الملكية" (المكية?), "تآمرهن"; 562 Persian "يكستن", "وسن" (رسن). 16:93 index 568 "لقضبة الحكمة" for لقضية, "الاختبار" (الاختيار?); 569 "والمرآة" for والرياء, "القطعية"; 570 "وشتغل". 16:95 index 575 "ضعفه المسلمين". 16:96 index 577 "احدها", "الكمالت". 16:97 index 583 "الكرة" for الكفرة, "السمرقدنى" for السمرقندى; 585 "مان كانوا" for مما, and the quote of 4:40 opens with "{" and closes as "}}" at the start of 586; 589 the ayah quote opens without ﴿ ("فاذا قرأت القرآن}"), "خوارجه بارسا" (خواجه پارسا).
Wrong honorific fixed on 2026-12-31 17:18: 583 "فقال جبرائيل تعالى" (now عليه السلام).
16:100 index 594 "فان قريته" for قرينه, "وبتفكر" for ويتفكر; 595 "وتمنحى" for وتنمحى; 599 "اسورة" for السورة, "ارابد" for اراد; 600 Persian "بساتعاذه" for باستعاذه; 601 "نقى" for نفى. 16:101 index 603 "سلطال المفسرين" for سلطان.
Wrong honorifics fixed on 2026-12-31 18:18: 592 "به تعالى وتعالى" (now به سبحانه وتعالى); 593 "اسلم شيطانه على يده تعالى" (the Prophet, now ﷺ).
Wrong honorifics fixed on 2026-12-31 15:44: 515 "ولوط تعالى" (now عليه السلام); 523 four times تعالى for the Prophet (لمن سأله, رأى عمر, اخفض, ارفع; now ﷺ); 543 "وكان تعالى يقرأ ق" (now ﷺ); 548 Persian "حضرت رسالت تعالى" (now ﷺ); 548 and 562 "حق تعالى وتعالى" (now حق سبحانه وتعالى, as at index 8).
16:62-63 index 328 "حقال", "لنيته" for لنفيه; 329 "افطرته" for افرطته, "خلقته" for خلفته, "نصر فنسه". 16:64-65 index 331 "يتصر", "مالك بم دينار". 16:66 index 343 "لو الدم", "الفرت", "ايى هسل"; 344 كشرها; 347 "اللذيثن", "الخبية".
16:67 index 355 "{ان فى ذلك)" mixed brackets, التأمر for التأمل; 359 and 360 one sentence split ("انتهى / مافى التأويلات"). 16:68-69 index 367 "تبينه" for تبنيه; 377 المشاهبة, "لا ميره"; 379 "أترجع الى اهل" (garbled); 382 "وقوبهم" in the ayah quote for وقلوبهم, "فما فى الصدور" for لما;
388 ends mid-sentence ("ومنهم من يجعل امره"); 390 الحيونات.
16:125 index 736 "مع يناسبها" for ما يناسبها; 740 "تنفرو"; 744 "المقربيت" for المقربين, "جادل اهل الوفاق" (و missing); 745 "والعقل والتام" (extra و); 750 "عدو وفى الظاهر" (extra و), "كاسستار"; 751 "انا الله وانا اليه راجعون" (for انا لله, without ﴿ ﴾), "يجر كثير" (كثيرا); 752 Persian "توبت" for نوبت.
16:123 index 716 "فبقى مع بلا هو فى خلوة" (garbled), "حد لمتابعة" for حد المتابعة; 717 starts with "ما فى التأويلات." (end of "انتهى" in 716). 16:124 index 721 "ترك الصد" for الصيد; 724 "الرضوان بالجمعة" for الراضون; 727 "فكن لله فيه شاكر" (شاكرا), "بعدى" for بعدلى, "ثنثان" for ثنتان; 728 Persian "ظلم تست" for ظلمات است.
Wrong honorifics fixed on 2027-01-01 01:18: 715 "وكان تعالى على دين قومه", 716 "هويته تعالى" and "فان كان تعالى فى الدنيا" (the Prophet, now ﷺ); 721 "بينه تعالى وبين بعض المشركين" (Ibrahim, now عليه السلام).
16:102 index 609 دانشمدند for دانشمند. 16:105 index 620 "المنبئ عنه مما" (معا seems meant); 621 "قاللا" (قال لا run together); 624 "ان اقر بجنته" (بجنونه seems meant).
16:118 index 693 "بهتو او لم يجرأوا" (بهتوا ولم). 16:119 index 696 "وان كان يعمل" (يعلم seems meant), "متعلقة بالخير" for بالخبر; 697 "يثبت على طاعته" (يثيب?; translated as printed); 701 Persian "بيخ عرمت" for عمرت; 703 "لا اله اله الله" for "الا الله". 16:120 index 707 "يقصودنه", "اذا السادات" for اذ. 16:121-122 index 711 the ayah words "وآتيناه فى الدنيا حسنة" stand without ﴿ ﴾, "غاية الكامل" for الكمال.
Wrong honorifics fixed on 2027-01-01 00:18: 707 "وهو تعالى رئيس اهل التوحيد" (Ibrahim; now عليه السلام); 711 "حضرة الرسالة تعالى" (now ﷺ).
16:106 index 625 "كابن حنطل" (ابن خطل is usual); 626 "المستنثى" for المستثنى; 627 "يسمح عينيه" for يمسح, "فعدلهم" for "فعد لهم", "عى جواز", "كا فعله". 16:107-108 index 628 mixed brackets "{دوست داشتند ...]", "اعظم من الغفلة" (a word like "اذ لا غفلة" seems missing). 16:109 index 629 "اذا ضيعوا" for اذ; 630 Persian "يمنو" for مينو; 636 "ولا حجاب" (لولا seems meant); 637 "آفنتست" for آفتست.
16:115 index 674 "حباة" for حياة; 676 Persian "ر جهان" (the د of در is missing); 679 "لالله" for "لا لله", "واضطراه" for واضطره; 680 "الضوررة"; 681 "البرغير" run together; 682 "المراجعة الى المجالس" (unclear, kept); 683 Persian "دردخون" (درد خود seems meant); 687 "وجوبا آخر" for وجواب. 16:116 index 689 "حوشى" for حواشى, "لا حكم عليه عقد" (word order); 691 "الناقد بلغنا" for "انا قد". 16:117 index 692 "لا يكتنه كنههم" (كنهه seems meant).
Wrong honorifics fixed on 2026-12-31 23:18: 672 twice "انه تعالى نهى" (the Prophet forbidding; now ﷺ).
Wrong honorific fixed on 2026-12-31 (19:18 run): 617 "بحضرت بيغمبر تعالى" in a Persian gloss (the Prophet, now ﷺ).
16:110 index 641 quotes 29:1-2 as ﴿ألم احسب الناس﴾ (الم and أحسب run together); 642 "الفغور" for الغفور; 645 "فابتعله" for فابتلعه; 650 "وعفور" for وغفور, "تويحد", "افاعلهم" for افعالهم. 16:111 index 653 Persian "يا شود" (يار شود seems meant).
16:112-113 index 660 "بهانعمة" (بها نعمة run together); 665 "جلعوا" for جعلوا; 666 "ولقد جاءهم رسول الله ﷺ بقوله ... ما اصابهم" (a verb such as فاصابهم seems missing); 667 "جميع مصلحة" for جمع. 16:114 index 671 "والفناء فى المعنى داخلة" for والفاء (translated as the fa).
Wrong honorific fixed on 2026-12-31 (21:18 run): 656 "الا محمدا تعالى" (the Prophet, now ﷺ).
Wrong honorifics fixed on 2026-12-31 (third run): 310 the ayah word سبحانه (the script wrote تعالى); 375 "وكان تعالى يحب الحلواء" (the Prophet, now ﷺ).
Wrong honorifics fixed on 2026-12-31: 84 "زاده تعالى" (the Prophet's provision in Hira), 90 "اشار تعالى بقوله" before a hadith (the Prophet, now ﷺ); 125 "ادريس النبى ﷺ" (now عليه السلام).
Wrong honorifics fixed on 2026-12-30: 1 and 8 the ayah word سبحانه (the blank stood for it; the script wrote تعالى); 11 "ونبوته تعالى", 33 "فضلاته تعالى", 34 "خصائصه تعالى", 50 "انه تعالى ملك", 51 "انه تعالى ضحى", 52 "له تعالى" (twice), 54 "له تعالى سبعة", 58 "له تعالى بغال", 59 "له تعالى من الحمر", 60 "وجده تعالى" (the Prophet, now ﷺ); 54 "عند قوله ﷺ" before a Quran verse (now تعالى).

# Honorifics

`extract.py` guesses the honorifics (the source has only blanks). `honorifics-fix.json` + `fix_honorifics.py` correct the wrong ones:
24 in surah 16 (so far), 25 in surah 15, 21 in surah 14, 36 in surah 13, 51 in surah 12, 61 in surah 11, 54 in surah 10 and 327 in surahs 1 to 9 (the paragraphs filled on 2026-12-23).
Not done yet: the older paragraphs of surahs 1 to 9. About 590 of them look wrong (the Urdu has more ﷺ or علیہ السلام than the Arabic); each needs a look.

# Al-Isra (surah 17)

`017-arabic.json` made by `extract.py` from `roohalbayan_017_01.xml` (906 paragraphs, 49,147 words; source 48,294) and `roohalbayan_017_02.xml` (75 paragraphs, 2,935 words; source 2,877), joined in order: 981 paragraphs, 52,082 words, 108 ayah parts. Then `fix_honorifics.py`.
17:1 alone is 13,563 words (index 0 to 229, the story of the Mi'raj). It is translated over several ~1,000-word runs, by paragraph; build.py shows it in the app only when all its paragraphs have Urdu.

| Run (Pakistan time) | Ayahs done | Arabic words this run | Total done |
|---|---|---|---|
| 2027-01-01 04:18 (scheduled, ~1,000-word batch) | part of 17:1 (index 0 to 20) | 1,030 | 1,030 of 52,082. Next: 17:1 continued, index 21 |
| 2027-01-01 05:18 (scheduled, ~1,000-word batch) | part of 17:1 (index 21 to 47) | 964 | 1,994 of 52,082. Next: 17:1 continued, index 48 |
| 2027-01-01 06:18 (scheduled, ~1,000-word batch) | part of 17:1 (index 48 to 70) | 1,086 | 3,080 of 52,082. Next: 17:1 continued, index 71 |
| 2027-01-01 07:18 (scheduled, ~1,000-word batch) | part of 17:1 (index 71 to 101) | 1,002 | 4,082 of 52,082. Next: 17:1 continued, index 102 |
| 2027-01-01 08:18 (scheduled, ~1,000-word batch) | part of 17:1 (index 102 to 115) | 1,045 | 5,127 of 52,082. Next: 17:1 continued, index 116 |
| 2027-01-01 09:18 (scheduled, ~1,000-word batch) | part of 17:1 (index 116 to 123) | 967 | 6,094 of 52,082. Next: 17:1 continued, index 124 |
| 2027-01-01 10:18 (scheduled, ~1,000-word batch) | part of 17:1 (index 124 to 135) | 1,014 | 7,108 of 52,082. Next: 17:1 continued, index 136 |
| 2027-01-01 11:18 (scheduled, ~1,000-word batch) | part of 17:1 (index 136 to 158) | 958 | 8,066 of 52,082. Next: 17:1 continued, index 159 |
| 2027-01-01 12:18 (scheduled, ~1,000-word batch) | part of 17:1 (index 159 to 170) | 889 | 8,955 of 52,082. Next: 17:1 continued, index 171 |
| 2027-01-01 13:18 (scheduled, ~1,000-word batch) | part of 17:1 (index 171 to 179) | 1,023 | 9,978 of 52,082. Next: 17:1 continued, index 180 |
| 2027-01-01 14:18 (scheduled, ~1,000-word batch) | part of 17:1 (index 180 to 189) | 1,040 | 11,018 of 52,082. Next: 17:1 continued, index 190 |
| 2027-01-01 15:18 (scheduled, ~1,000-word batch) | part of 17:1 (index 190 to 200) | 1,008 | 12,026 of 52,082. Next: 17:1 continued, index 201 |
| 2027-01-01 16:18 (scheduled, ~1,000-word batch) | part of 17:1 (index 201 to 219) | 1,011 | 13,037 of 52,082. Next: 17:1 continued, index 220 |
| 2027-01-01 16:51 (user asked for a ~10,000-word batch) | rest of 17:1 (index 220 to 229; 17:1 now complete), then 17:2 to 17:28 (index 230 to 384) | 9,950 | 22,987 of 52,082. Next: 17:29, index 385 |
| 2027-01-01 17:20 (scheduled, ~1,000-word batch) | 17:29 to 17:30 (index 385 to 404) | 1,204 | 24,191 of 52,082. Next: 17:31, index 405 |
| 2027-01-01 18:40 (user asked for a ~20,000-word batch) | 17:31 to 17:84 (index 405 to 809) | 19,437 | 43,628 of 52,082. Next: 17:85, index 810 |
| 2027-01-01 20:22 (user asked for a ~50,000-word batch; part 1) | 17:85 to 17:111 (index 810 to 980; surah complete) | 8,460 | Complete, all 108 ayah parts (52,082 words). Next: Al-Kahf (18), to be extracted |

17:1 index 0 "فناب منابة" for منابه; 3 Persian "محما ست" for محمد است; 4 "نبوة والوهة" (بنوة, sonship, seems meant; the Urdu says so), "مناقصا" for مناقضا; 9 "صلىالله"; 11 "لا يكن الا ليلا" for يكون; 14 Persian "اشك بشنم" for شبنم; 19 "لا بدمن"; 20 "ورآه" for وراءه, "الا بعد" for الابعد.
Wrong honorifics fixed on 2027-01-01 04:18: 2 "دون نزوله تعالى"; 3 Persian "كه محما ست تعالى"; 6 "ان معراجه تعالى" and "على انه تعالى عرج"; 11 "قالوا انه تعالى ولد" (the Prophet, now ﷺ).
17:1 index 21 "الا بعد" for الابعد again; 23 Persian "ازمه" for ازمكه, "ومنكرآ أن", "بمرتبهقربت", "صححه" for صحيحه, "كشث"; 27 "الاليلة" for الليلة; 29 the quote of 53:18 opens with "{" and closes as "}}" at the start of 30; 32 "اوا دنى" for او ادنى, "باللهو" (بالله و run together), "الهوّ", "هوالسميع", "بافعال له" for بافعاله; 34 "في يسمع" for فبى يسمع; 37 Umm Hani's husband is printed "جبيرة" (هبيرة is usual); 44 Persian "يبخواب" for بيخواب; 46 "السكنة" for السكينة, "مر وريد جبريل" for مرور يد جبريل.
Wrong honorifics fixed on 2027-01-01 05:18: 27 "أرى خليله تعالى" (Ibrahim, now عليه السلام); 32 "لقوله تعالى بلا اذن", 37 "انه تعالى بات" and "واضطجع تعالى", 45 "له تعالى الما" and "قلبه تعالى", 47 "ووقع له تعالى" (the Prophet, now ﷺ).
17:1 index 48 "الملقة السوداء" for العلقة, "مائلة الى الحضرة" for الخضرة, "كرز الحجلة" for كزر; 52 to 55 Persian "يسيج" for بسيج, "از بابى ر كابش كشته سوه" (از پايى ركابش گشته سوده); 57 "اولا ظهار" for او لاظهار; 63 "فنبت الاصفر" (الورد seems missing); 64 "النهر وانى" (النهروانى); 70 "حتى بلغ ارضنا" (ارضا seems meant; translated "a land"), "عفاريتا ... يطلبه" (plural with a singular verb; translated as one), "فانكب فيه" (لفيه?).
Wrong honorifics fixed on 2027-01-01 06:18: 48 "قلبه تعالى", 50 "كان تعالى يحتجم", 61 "قبله تعالى", 66 "قال تعالى (فركبتها)", 70 "لانه تعالى مخصوص", "بينا هو تعالى", "فقال تعالى (بلى)", "فقال تعالى (ذلك)" (the Prophet, now ﷺ).
17:1 index 82 "اتى اتقوا" for اى اتقوا; 83 "هؤلا"; 84 "﴾ويأكلون" (no space); 86 the quote of 7:86 opens with "{" and closes as "}}" at the start of 87; 87 "والائمة والمضلة" (extra و; translated as one phrase); 93 "حجر" (جحر, a hole, is usual in this hadith; translated as printed, a stone); 95 "وفى المثوى" for المثنوى; 100 Persian "عقال" for عاقل; 101 "قال له يعاتب ربه" (له seems extra).
Wrong honorifics fixed on 2027-01-01 07:18: 71 "ورآى تعالى", 74 and 81 "وكشف له تعالى", 79 "ورأى تعالى", 86 "فاتى تعالى", 99 "ومر تعالى" and "قال تعالى (من هذا)", 101 "ومر تعالى على موسى" and "انه تعالى نزل" (the Prophet, now ﷺ); 101 "موسى بن عمران تعالى" (now عليه السلام).
17:1 index 102 "جبربيل", "لاسلام" for السلام; 103 "اغفلقت" for اغلقت, "التجارين" (النجارين, carpenters; translated so); 105 "ركعين" for ركعتين; 108 "فشرتبه" for فشربته; 109 "قبةالمعراج", "عن يقين الصخرة" (عن يمين, to the right of, seems meant; translated so).
Wrong honorifics fixed on 2027-01-01 08:18: 102 "ومر تعالى على شجرة", "فنزل تعالى", "ومضى تعالى"; 103 "من قدره تعالى"; 105 "استوى تعالى", "فسلم تعالى", "فرددن تعالى", "دخل تعالى"; 109 "عرج به تعالى"; 112 "اسرى به تعالى"; 115 "فصعد تعالى" (the Prophet, now ﷺ).
17:1 index 116 "والحمد الله" for لله; 117 "فانه ﷺ الفلك الاثيرى" (a verb such as خرق seems missing; translated "crossed" in brackets), "اوامر آخر" for "او امر آخر"; 117/118 one hadith sentence is split across the two paragraphs; 119 Persian "كبج" for گنج, "خداد داد" for خدا داد; 121 "لى مقارها" for الى; 123 "ذريتة", "رأيت رجال" for رجالا.
Wrong honorifics fixed on 2027-01-01 09:18: 117 "فانه تعالى الفلك", 118 "ولادته تعالى", 121 "رؤيته تعالى لآدم", 122 "رأى تعالى من الانبياء" (the Prophet, now ﷺ).
17:1 index 124 "متبعهما" for منبعهما (translated as the source); 125 the gatekeeper's "من هذا قال جبريل" is missing before "قيل ومن معك" (translated as printed); 129 "فاستفح" for فاستفتح; 131 "فمنعهم من اطلقه" for فمنهم من اطلقه; 132 "استخراج" for استخرج; 133 "ابن أبى كبشه" for كبشة, "ابن ابى الاصفر" for بنى الاصفر, "تعصى" for تعاصى.
Wrong honorifics fixed on 2027-01-01 10:18: 124 "رؤيته تعالى لهم", "انه تعالى رأى"; 129 "فيه تعالى الى الاحتضار", "ارشاده تعالى"; 131 "لغيره تعالى"; 133 "شأنه تعالى"; 134 "لقاؤه تعالى"; 135 "عقله تعالى" (the Prophet, now ﷺ); 129 "بيوسف تعالى", 131 "ليوسف تعالى" and "بادريس تعالى", 133 "لادريس تعالى" and "بهارون تعالى" (now عليه السلام).
17:1 index 136 "اقناء الفضائل" for اقتناء; 146 "واذ ابراهيم" for واذا; 148 "رسول الله قال" without ﷺ (the Urdu adds (ﷺ)), "قاله له" for قال له; 150 "والحمدلله"; 155 Persian (Jami) "بسمله" where the hadith has سبحان الله (سبحله seems meant; translated as printed), "اشجاران" for اشجار آن; 156 "نيزا ازان".
Wrong honorifics fixed on 2027-01-01 11:18: 136 "ذلك تعالى", "تدبيره تعالى"; 144 "مر تعالى عليه" (the Prophet, now ﷺ); 136 "بموسى تعالى", 145 "لموسى تعالى" and "بابراهيم تعالى" (now عليه السلام).
17:1 index 159 "والآخره" for والآخرة; 160 "جميع الفيل" for جمع الفيل, "ولا فنانها حنين" for ولافنانها, "وام فيها رسول الله" without ﷺ (the Urdu adds (ﷺ)); 161 "ومر الفرات" (مدّ, flooded, seems meant; translated so); 162 "ترا بها" for ترابها; 164 to 168 Persian (Sa'di) "درتيه", "مجالم تماند" for نماند, "بما ندم", "بوزد برم" for بسوزد پرم; 170 "وعلى عبد الله الصالحين" for عباد الله.
Wrong honorifics fixed on 2027-01-01 12:18: 159 "ورأى تعالى فى السماء", 162 "ودخل تعالى الجنة" and "ورأى تعالى جبرائيل", 169 "انه تعالى عرج", 170 "فبدأ تعالى بالثناء" and "فعمم تعالى" (the Prophet, now ﷺ); 170 "فقال ﷺ \"السلام عليك ايها النبى\"" (Allah's reply in the tashahhud story, now تعالى).
17:1 index 171 "لا عيان الارواح" for لأعيان, "الا حمى" for الأحمى; 174 Persian "زحدديندن" for زحد ديدن, "مبرس" for مپرس; 175 "كل جزء منه سمعا" (بصرا may be meant; translated as printed), "فانه جملة ما ينفصل" (unclear; translated literally); 176 "فافهم يرونه" for فانهم يرونه; 179 "لا حياء العلم" for لإحياء, "بحسنه" for بحسنة.
Wrong honorifics fixed on 2027-01-01 13:18: 172 "فسمع تعالى كلام الحق", 176 "لنبيّنا تعالى", 179 "انه تعالى كان يصلى" and "عنه تعالى يعنى" (the Prophet, now ﷺ).
17:1 index 182 the quote of 15:43 is printed "اجميعن" for اجمعين (no ﴿ ﴾), "بتخلف" for يتخلف, "فاذ على بابها" for فاذا, "مع عدا خلاقه" for مع عدّ اخلاقه; the words "فى الارض السابعة" stand without a clear link to what follows (translated as printed); 188 "اى عظمة" for عظمه.
Wrong honorifics fixed on 2027-01-01 14:18: 180 "ولم يزل تعالى يسأل" and "اى لانه تعالى كان", 182 "بالسلام عليه تعالى", 185 "ونزل تعالى الى بيت", 189 "قد ذهب تعالى وجاء" (the Prophet, now ﷺ).
17:1 index 190 Persian "بى نتوان بردكه جون" (پى نتوان برد كه چون); 192 "صهبه" for صهبة, "الظملة" for الظلمة; 193 "تعقيد الغصب" (العصب seems meant; translated so, marked as likely), "سنوءة" for شنوءة; 200 "مما يباح لكم مجتاز" for لكل مجتاز, "وسواداى" run together.
Wrong honorifics fixed on 2027-01-01 15:18: 192 "حتى جلس اليه تعالى", 193 "ولم يدخل تعالى الحمام", "اظهار كذبه تعالى", "انه تعالى لم يره", "حتى رآه تعالى" (the Prophet, now ﷺ); 193 "لسليمان تعالى" (now عليه السلام).
17:1 index 202 "اسماء بنت عميش" for عميس, "طعاتك" for طاعتك, "فقال له رسول الله" without ﷺ (the Urdu adds (ﷺ)); 206 "فطعلت" for فطلعت, "لم يتمالك محبة رؤيته" (محبه, his lover, seems meant; translated so); 211 "مستقبلا لصخرة الله" (translated as printed, "the rock of Allah"); 213 "النور التوفيق" for نور التوفيق, the quote of 37:105 "قد صدقت الرؤيا" has no ﴿ ﴾; 215 and 217 "رسول الله" without ﷺ (the Urdu adds (ﷺ)); 217 the quote of 4:101 opens with "{" and closes as "}}" at the start of 218.
Wrong honorifics fixed on 2027-01-01 16:18: 201 "حبست له تعالى", 202 "وقع له تعالى فى خيبر" and "كان تعالى يوحى اليه", 211 "فصلاته تعالى بالناس" (the Prophet, now ﷺ); 214 "لداود تعالى" (now عليه السلام).
17:1 index 220 "زجلات" (an unclear mountain name, kept); 222 "فيشئا" (unclear; translated "resembles"); 226 the quote of 37:143 closes as "}" at the start of 226. 17:2 index 230 the Quran quote is printed "﴿وآيتنا موسى الكتاب﴾" for وآتينا (kept as printed); 231 Persian "آيافرا ميكيريد". 17:3 index 235 "اطمعنى" for اطعمنى, "عليه السام"; 236 "بنوا اسرائيل". 17:4 index 239 to 247 Persian (Kashifi, the story of Sennacherib and Nebuchadnezzar) "يسنجاريب", "وفتادهزار" for هفتاد هزار, "باايسان"; 244/245 one Persian sentence is split across the two paragraphs. 17:5 index 250 "فان الكافر ليس من اهل" (a word such as التشريف seems missing; translated as printed); 251 "يقتال" for بقتال. 17:7 index 256 a phrase ("فعل به ما يكره ... آثار") is printed twice (the second time "بثناهم"); translated once with the note; "الامرة" for الا مرة; 257 "علبوه" for غلبوه, the quote "﴿وليدخلواالمسجد﴾" (no space).
17:8 index 261 Persian "كندب برشما وبازشمار منعم"; 270 "زبانتيها" for زبانيتها; 271 "ويرجون" for ويرجو; 273 "الكشافى" for الكاشفى; 277 "القرائ", "واذلالال"; 278 "الشاطى" for الشاطبى; 282 "ويطعلنا" for ويطلعنا. 17:11-12 index 283 "اذا دعاء" for دعا; 286 Persian "لقمة ثان" for نان; 289 "ال المعدود" for الى; 290 the quote "﴿وجعلنا آي النهار﴾" for آية (kept), "بجناحة"; 292 "بالآخرة" for بالآخر, "سرأن", "مستقاد" for مستفاد; 294 "وبحسب" for ويحسب, "يكيل القسطنطينية" for بكيل, "تقتقرون" for تفتقرون; 297 "توضى", "قيامة" for قيامه.
17:14 index 309 Persian "حاساب" (310), "نمدارم", "تراب درين"; 312 Persian "رلست" for راست; 17:15 index 314 "الازم" for لازم, "بسيئه"; 316 "المنشقة" (المنتقشة, engraved, seems meant; translated so, with the printed word in brackets); 318 "فجوزوا" for جوزوا, "فى قوته" for وقته, "عقيب العبث" for البعث. 17:17 index 321 "يحترم فيها المرؤ" (kept in brackets); 323 "قبل العاقل" for قيل; 324 Persian "بهزه اعتبار ازاز برداشت"; 326 "يرقوم" for برقوم, "دعوى الانبياء" for دعوة. 17:19 index 330 "فيزيد الآخرة" for فيريد. 17:20 index 331 "مدد" for مددا, "ومنه على" for ومنبه على, "يمحض" for بمحض. 17:21 index 335 "يحجب" for يجب, "معنى المرتبة" for بمعنى; 339 "الحقيقة" for الحقيقية, "قيتفاوتون"; Abu Sufyan and Suhayl: "فقال لسهيل" makes Abu Sufyan the speaker of words usually given to Suhayl (translated as printed).
17:23 index 350 "بر الولدين"; Persian "بزنيد تابير شوند" (بزيند); 352 "الفا آن"; 353 "لكل خص" for لكن, "الآدب", "وديدن الدعاء" (unclear, kept in brackets). 17:24 index 354 "بمنزله", "تخبيلا" for تخييلا; 356 "بهاحجه"; 357 "او قد" for اوقد; 360 the hadith "باستغفار والدك" (the hadith is usually "ولدك", your child; translated as printed); 362 Persian "نو" for تو; 363 "أنى الى منهما" for انى ألى. 17:25 index 365 "العزالى" for الغزالى; 366 "الآخرة" for الآخر; 367 "تعبهما" for تعبها; 369 Persian "خدى" for خدا; 372 "العيون" for العيوب. 17:26 index 378 "ولكونه من الشرفاء" (لا لكونه seems meant; translated as printed); 379 "فالنفقة على الابوين" (على الابن seems meant; translated as printed), "الولاء" for الولاد, "الغنياء", "لرحم بمحرم" for بغير محرم (translated "not mahram"); 380 "الاناث" for الأثاث. 17:27 index 382 Persian "اكبر" for اگر. 17:28 index 384 "[واكر}", "عليه السلم".
Wrong honorifics fixed on 2027-01-01 16:51: 235 "ببركة شكره تعالى" (Nuh, now عليه السلام); 321 "لقوله تعالى لغلام", 347 "الخطاب للرسول تعالى", 370 "فبكى تعالى" (the Prophet, now ﷺ); and, as in surah 16, the doubled "حق تعالى وتعالى" in Kashifi's Persian at 247, 260 and 315 (now "حق سبحانه وتعالى").
17:29 index 392 Persian "مسلمه بايهوديه", "نبو آب" (نبوت مآب), "بيراعى" for بيراهنى, "حصرت", "سائر" for سائل, the quote closes as "الخ}"; 17:30 index 396 "فى بضع الاوقات" for بعض; 397 Persian "جودان" for جاودان; 398 Persian "زان غنا وزان مردود شد" (a word, غنى, seems missing; the Urdu says "and that rich man" in brackets); 402 "الخلاج" for الحلاج (later in the same paragraph "الحلاج"), "فيطعى" for فيعطى; 404 "فلتعزل" for فلتغزل, "اهم كلام الشيخ" for انتهى (?), "الا كبر", "الا ذفر".
Wrong honorifics fixed on 2027-01-01 17:20: 392 Persian "حضرت رسالت بناه تعالى" (now ﷺ) and "موسى كليم تعالى" (now عليه السلام); 404 "الشارع تعالى بقوله" (the Prophet, now ﷺ).
17:31 index 405 "وادهم" for وأدهم; 408 the quote printed "﴿ان قتلهم كان خطأ كبير﴾" (كبيرا; kept as printed). 17:32 417 "فقال لا بأس" (the woman speaks; قالت). 17:33 419 "سببب"; 420 Persian "كشته سدى". 17:34 421 Persian "ما يه", "كآنك". 17:35 424 "لنا كثيه" for لناكثه; 427 "قرب بالخلائق" (اقرب seems meant), "فبدله بالحكم" for بالحلم; 428 "الحياة" for الحياء; 434 only one hemistich of a Persian verse is printed (the Urdu says so); 436 Persian "ورخسن نمى شنوى" for ور سخن; 438 "واختضر" for واحتضر. 17:36 441 "نبعه" for تبعه; 442 "لاعتقاد"; 445 "علىخمس"; 447 "بصمم"; 448 "النصحية". 17:38 462 "اعقتاد"; 463 "الارداة", "جوب" for وجوب. 17:40 471 "ارادها" for اردأها; 477 "اانها". 17:43 479 the quote of سبحانه is missing: the paragraph opens "تعالى }" (the Urdu gives ﴿سبحانه﴾ and notes what is printed); 481 "نم صنمه". 17:44 488 "لا خلا لكم" (لاخلالكم), "مع انتم"; 495 "السفق" for السقف; 497 "الميجب", "الجديد" for الجريد; 509 "فئتنى"; 510 "كدواد"; 511 "مخلتفة"; 516 "تد كدك"; 520 "الخبر" for الخبز; 530 "النجيمة"; 531 "المكوت"; 532 "المديمومية", "على العجز" for عن, "ولكون" for ولكن.
17:45 534 "اجبترأوا", "مفعهم"; 535 "ام لهب" (ام جميل is usual), "لترضخحه"; 539 "امته" for امنه. 17:46 543 a phrase ("نفورا هو مصدر ... حال كونهم") is printed twice; translated once with the note. 17:49 552 the quote printed "﴿رائذا كنا﴾" (kept), Persian "سويم". 17:51 554 "مرفوته"; 557 the quote printed "﴿فيسنغضون﴾" for فسينغضون (kept). 17:52 559 "لادعاء"; 563 Persian "خدى", "الحياء" for الحياة; 573 to 583 the Mathnawi verses are badly printed, translated as far as they can be read. 17:53 585 "تقضى" for تفضى; 586 "لا يزيد صلاحهم" for يريد, "اذا خرج" for اذ اخرج. 17:54 589 "تجبرهم"; 591 Persian "وبأعلما". 17:55 594 "فىذلك", "لا فضلية"; 595 "فضيلا", "متغذ"; 601 "ادم", "كلمة تكليما".
17:57 608 "متبدأ", "اىمعبوديهم"; 619 to 622 the Mathnawi hemistichs are printed one line out of step (the Urdu says so). 17:58 624 "الزلالزل"; 626 "القبيلة" for القبلية, "بيمنيه". 17:59 633 "للبالغة", "فكفرا", "المهلكه"; 634 "واهلكم", "عذب أى عذاب"; 637 "جزيا". 17:60 639 "ونقضت", "الملطقة"; 642 "فنتقدح"; 653 "ولاستكبار"; 654 "النصر العالى" for العنصر; 656 "اكذبه" for اكد به; 660 the Persian verse of 659 is printed again as a paragraph (translated, with a note). 17:62 661 "اجميعن". 17:64 671 "يضر بها"; 674 "والوأدج", "مغوارا"; 681 "الشطيان" (twice); 682 "يقسط هم" for يمسهم, "بالوساس", "النفسية" for النفيسة. 17:67 685 "وتسغيثون". 17:68 686 "يلقبه". 17:69 693 the quote printed "﴿ثم لا تجدو لكم﴾" (kept). 17:70 704 "كرمة", "الناسوتيه"; 715 "صلىالله"; 718 "جدار" for جدا. 17:71-72 728 "النيا"; 729 "ومهاتهم", "شيآن"; 731 "اعزاز" for اعواز.
17:73 748 "اهواهم", "لا تخذوك". 17:74 750 "قدرا يسير". 17:78 759 "ويسعد" for يصعد. 17:79 761 the quote printed "﴿نافله لك﴾", and later "قال ﴿نافلة لكم﴾" (the Quran has نافلة لك; kept), "بقدير"; 766 Persian "غمركه روز رستخبز" (گفت پيغمبر كه روز رستخيز), 770 "فت شان". 17:80 783 "عتاب بن اسد" (beside اسيد), "فقلقها", "اوامر" for او امر. 17:81 785 and 17:84 798 only one hemistich of a Persian verse is printed (the Urdu says so); 790 "بمحضرة" for بمخصرة. 17:82 794 "ولد" (a son), "منا" for منه. 17:84 803 "الحصر", "طعاكم".
Wrong honorifics fixed on 2027-01-01 (20,000-word batch): 452 "لوجهه تعالى", 497 "وكان تعالى يخطب", 508 "محمدا تعالى", 514 "وخص تعالى" and "له تعالى بالنبوة", 544 "عن يمينه تعالى", 596 "انه تعالى لما كان افضل", 627 "مثل ما اوذى تعالى", 639 "ما عاينه تعالى", 671 "من قوله تعالى حين", 682 "فقال تعالى لأبى", 729 "انه تعالى قال" and "وكان تعالى يغير", 749 "انه تعالى ما هم", 753 "وقوله تعالى حين خرج", 754 "حيث هاجر تعالى" and "بعد هجرته تعالى", 761 "فى حقه تعالى", 783 "وعنه تعالى انه استعمل", 790 "انه تعالى دخل مكة" (the Prophet, now ﷺ); 761 "عائشة رضى الله عنهما" (now عنها); and 682 "يرده قوله ﷺ" before a Quran verse (7:201; now قوله تعالى).
17:85 812 "دواود", "الاعلى" for الا على; 813 "القنوى", "الحسن" for الحس; 815 Persian "علمنه", "نزيدك"; 818 "الارداة", "بالورح"; 820 "علاما", "الجنة بحر" (لجة seems meant); 822 "مختلقة", "والحسن" for والحس. 17:89 833 "مصحافنا"; 840 Persian "درسيان" for درميان; 852 "والحسن" for والحس. 17:90 856 "عد الله" for عند الله. 17:93 862 "ين يتحكموا" for ان, "النوبة" for النبوة, "تخيل" for نخيل; 863 "بالواضع" for بالتواضع, "سلطان ورعية". 17:97-98 877 the quote printed "﴿فهو المتهد﴾" (المهتد; kept); 878 "لآ من" for لآمن; 884 "استنائف"; 885 "تتاجوز"; 887 "باستفياء", "الى جاء" for التى جاء; 890 "لظفه", "متسأنفين". 17:100 895 "ملاحة" for ملاحظة; 898 "ماستر"; 899 "ويتسأنفون". 17:101 906 "والجم والطوقان" for والدم والطوفان; 908 "وستدلوا". 17:103 918 "بالفارسة". 17:104 925 "فينتهم" for سفينتهم; 927 "من تم" for ثم, "الاتصار" for الاتصال; 930 Persian "درتيبان", "ابى كجوارى" (ابى الحوارى), "قاروزه", "كفيتم". 17:105 932 the quote printed "﴿وما ارسناك﴾" (ارسلناك; kept). 17:107 939 only one hemistich of a Persian verse is printed (the Urdu says so); 940 "والمطبل", "يتؤمنوا". 17:108 944 "خلفه" for خلف. 17:109 947 "الشمس القمر". 17:110 955 "متسقلة", "والاليهة"; 958 "فصهر"; 963 Persian "فمدار رآن", "خيرا الامور", "المتقدون". Last paragraph (980): the author finished Al-Isra in the middle of Jumada al-Ula 1105.
Wrong honorifics fixed on 2027-01-01 (50,000-word batch): 810 Persian "حضرت بيغمبر تعالى", 822 "يكون روحه تعالى" and "يظن به تعالى", 826 "خطاب له تعالى", 856 "فقال تعالى ما انا" and "فقال تعالى ذلك", 874 "تسلية له تعالى" (the Prophet, now ﷺ); 931 Persian "خضر تعالى" (now عليه السلام).

# Al-Kahf (surah 18)

`018-arabic.json` made by `extract.py` from `roohalbayan_018.xml` (940 paragraphs, 45,090 words; source 44,398), 105 ayah parts. Then `fix_honorifics.py`.

| Run (Pakistan time) | Ayahs done | Arabic words this run | Total done |
|---|---|---|---|
| 2027-01-01 21:04 (50,000-word batch, part 2) | 18:1 to 18:104 | 41,687 | 18:1 to 18:104 (866 of 940 paragraphs; next 18:105) |
| 2027-01-01 21:26 (20,000-word batch, part 1) | 18:105 to 18:110 | 3,403 | Complete, all 105 ayah parts (45,090 words) |

18:1-33 index 59 "مدنيتهم"; 62 "ثبتانهم"; 63 "ياقانا"; 75 "بالسطان"; 80 "ويوسف" for ويوسع; 91 "الى آووا"; 92 a phrase is printed twice (translated once with the note); 93 Persian printed inside ﴿ ﴾; 106 "عليه الرسلام"; 120 and 257 only one hemistich of a Persian verse is printed (the Urdu says so); 223 "المخصلين"; 227/228 a Quran quote is split across two paragraphs; 230 "الذلة" for الزلة, "حر الناس" for النار; 267 the paragraph is only "}}" (the Urdu says so).
18:34-49 index 271 "انبت" for اثبت; 274 "مشكرا"; 278 "ذك ابالغا"; 280 "اولا جراء"; 284 "سلب للخراب" (سبب); 288 "عمالتها"; 291 "فارحتقها"; 295 and 304-307 Persian garbled; 297 the quote printed "﴿رخير ثوابا﴾" (kept); 301 "فعرون" for فرعون; 309 "كما استئناف"; 331 "عليه السالم"; 365 the story of Umar is printed out of order ("حتى سقط. الجدى"); translated by the sense, with a note; 373 "ويقولوان", "تضاعفيه".
18:50-58 index 392 "كام ان" for كما ان; 402 the name "ابعوال" (اعور is usual; noted in the Urdu); 417/418 and 433/434 a Quran quote is split across two paragraphs (434 is only "}}"); 417 "يسجيبوا"; 431 "محاكماتها" for محكماتها; 439 "يضحمل"; 440 "ابراهم".
18:60-67 index 466 "يوضع" for يوشع; 468 "الخصر"; 471 and 484 only one hemistich of a Persian verse is printed; 486 and 491 "يوشفع"; 488 a Persian sentence breaks off; 493 "لم استعظم" for لما; 517 "التمهدي", "علهي"; 519 "الحضر"; 529 "الامام مسلم" for مسلّم, "من مذهب", "الباطل" for الباطن; 538 "غر كسب", "كلب" for طلب; 540 a phrase ("من الفرد الكامل") is printed twice (translated once with the note); 542 "كمال قال"; 545 "االذى", "الركى" for الزكى, "الصوفية" without الشافعية; 549 "اخعذ", "للراشاد", "من لاشكر"; 563 "والنزال", "مقاد".
18:67-81 index 567 "هوا كمل", "لا لفته"; 574 "والذبييح", "الحكم" for الحلم; 585, 587, 610 Persian verse garbled; 593 "المضى" for المفضى; 600 "على الناس" for الناسى; 611 "سديى", "ينفذ"; 612 "القاء" for اللقاء; 621/622 a Quran quote is split across two paragraphs; 626 "عيله", "موسىعلى"; 634 "ما استطعتم" for ما استطعم, "وساطه"; 643 "يحمل" for بحمل; 651 "بمقالة" for بمقابلة, "الى لا" for التى لا; 652 "جور" for جوز; 653 "الملآل"; 654 "النصحية"; 659 "العلم" for العمل; 680 "اشاراتن"; 681 "رواءهم".
18:81-104 index 695, 711, 864 Persian verse garbled; 699 "يبد له" for يبدله; 703 "يونس" for يؤنس; 704 a garbled passage (translated by the sense, with a note); 715 one sentence of al-Khadir's advice is garbled (translated by the sense, with a note); 741 "المدنية", "هذا امرا"; 742 "ذو القرنين" for ذى; 759 "وهذه" for وهدة; 764 "مرت" for امرت; 765 "او ابوا" for ان ابوا; 770 "تعالى ربى" for سبحان ربى (first of four, the others are سبحان; noted in the Urdu), "يملك" for بملك; 777 "تماسك" for ناسك; 779 "وجوهم"; 790 "اكفت"; 791 "المجبس"; 801 "دوما" for او ما, "لقلبيلتين"; 806 "نزالهم", "قد هم"; 808 "الزمة" for الذمة; 809 "بفعله" for بفعلة; 816 "لرتفاعه"; 817 the hadith of the man who saw the barrier stops after "قد رأيته" (the Urdu says so); 818 "مجاهديه" for مجاوريه; 819 "الشار"; 823 "زينت" for زينب, "عم" for نعم; 827 "القمه"; 828 a sentence is printed twice (translated once with the note); 829 "المنخيل"; 830 "يميتيهم"; 847 "عن ذكرى" printed twice; 855 "يدل" for يعد; 861 "لاذاتى"; 862 "والحاصلة"; 865 "بالنهر وان".
Wrong honorifics fixed on 2027-01-01 (50,000-word batch, Al-Kahf, 50 in all): ﷺ for تعالى at 18 (×3), 119, 160, 161, 201, 239, 335, 448, 509, 510, 521 (×5), 626, 627, 628 (×2), 629, 824 (×2), 850 and others listed in `honorifics-fix.json`; عليه السلام for تعالى after Ibrahim, Adam, Musa, Yusuf, Yusha, Hud, Isa and the prophet Yusuf (214, 405, 465, 483, 485, 555, 568, 575, 629, 742, 782, 799); "حق تعالى وتعالى" in Kashifi's Persian (41, 44, 90, 123, 141, 402, 538) now "حق سبحانه وتعالى"; 178 تعالى for ﷺ before 36:82.
18:105-110 index 866 "يوضع له قدر" (لا يوضع seems meant; the Urdu says so); 868 "كفرا" for كفروا, "وانكاهم"; 869 the hadith quote mark falls inside "ما"ت"; 871 "اكرام"; 884 "االعلم"; 886 "حييى", "نقسا"; 891 "فلما" for قلما, a garbled sentence (translated by the sense, with a note); 895 "كلما" for كلمات; 896 "الملعومات" (twice); 897 the quote printed "﴿قل انم اناا بشر﴾" (kept); 901 "والمرد", "استمره"; 903 "خلف" for خاف, "ايديى"; 911 "سترنى" for سرّنى; 924 "عين المعنى" for عين المعانى; 936 "المرغنانى". The last two paragraphs (938, 939): the author finished Al-Kahf on Monday 23 Ramadan 1105.
Wrong honorifics fixed (20,000-word batch): 869 "به تعالى انه بصق", 911 "تصديقا له تعالى", 924 "فقال تعالى أفلا" (the Prophet, now ﷺ).

# Maryam (surah 19)

`019-arabic.json` made by `extract.py` from `roohalbayan_019.xml` (462 paragraphs, 23,180 words; source 22,816), 89 ayah parts. Then `fix_honorifics.py`.

| Run (Pakistan time) | Ayahs done | Arabic words this run | Total done |
|---|---|---|---|
| 2027-01-01 21:26 (20,000-word batch, part 2) | 19:1 to 19:64 | 16,748 | 19:1 to 19:64 (322 of 462 paragraphs; next 19:65) |
| 2027-01-01 23:33 (30,000-word batch, part 1) | 19:65 to 19:98 | 6,437 | Complete, all 89 ayah parts (23,180 words) |

19:1-12 index 1 "اوانه"; 5 "تفصايل", "الاله" for الا له; 20 "يحاجته"; 34 "بلغلام", Persian "مسمىنبوده", "بعد ازوا"; 36 Persian "اقبت", "محداست"; 38 "فكاف", "زكرياكما"; 40 "فانى" for فانما, "العبادة" for العادة, "القدره"; 43 Persian "برقدت"; 44 "البشرين" for الشيخين; 47 "لا تلقى" for لأتلقى, "تطيع" for تطيق, "الكلام الناس"; 48 "لا وحى"; 53 "محتاج", "همها".
19:12-22 index 56 Persian "جفسيده"; 61 "وواحد", "يحى"; 69 "بما" for ربما, "خطيئه"; 77 "الورح" for الروح, "المرة" for المرآة, "طهاره"; 78 "وسيله"; 80 "حرارهم" for حرائرهم, "انبها" for ابنها; 82 "واقعا"; 85 "حسان"; 89 "الشرك" for الشرط; 91 "قى", "لا كون"; 94 "بانكاح", Persian "جين"; 97 "عليه السلم", "بمقضتى", "المختلقة"; 100 Persian "جمين"; 103 "الجزعة"; 104 "حضرويه"; 109 "المنافد", "كالفهم" for كالفم, "سط".
19:22-29 index 112 "طالبت" for طالت; 113 "ردائته"; 114 "ورجلاء", "ابنسطت"; 116 "الطبلان"; 117 "لذكرههنا", "مدائحا"; 119 "مكان" for مكانا; 120 "النسأى"; 122 "يتكن"; 124 "النتهى"; 125 "رأس لانه", "خرست"; 127 "وبضعهم"; 132 "نادها"; 136 "قتول"; 138 "يا بس", "الطرب" for الرطب, "سببز"; 140 "التكذير" for التكرير; 142 "فان لله"; 151 "الفقيران"; 152 "الرائب"; 159 "نفساها"; 160 "الاخترى"; 162 "هارون النبى السلام" (عليه missing; the Urdu gives it), "وقبل", "اسعمالا"; 163 Persian "اقصارا"; 167/168 a Quran quote is split across two paragraphs.
19:30-50 index 185 "الحلال" for الجلال, "كل لسانه" for كلّ, "لغبة", "لكلم"; 193 "الملعم"; 195 "عدنان بن داود" for بن ادّ; 196 "الا بلغ"; 198 the quote ﴿سبحانه﴾ is missing (printed "تعالى }"; the Urdu gives it and says so), "لاحبس"; 200 "وبنيه" for ونبيه; 205 "وتصادر"; 211 "الاعلى" for الا على; 213 "ببلالى", "يا حجا"; 215 "ولا رباب"; 217 "باراهيم", "متطلفا", "م الياء"; 219 "وزال"; 220 "الشطيان"; 221 "استنائف", "يتلعق"; 222 "وهواسئناف"; 223 "يموتعلى"; 228 "كونى" for كوثى, the quote printed "﴿بغلام عليم﴾" for حليم (kept in the Arabic; the Urdu notes it); 229/230 a Quran quote is split across two paragraphs.
19:50-64 index 234 "الصحبة" for لصحبة, "اعزلة", a garbled clause (translated by the sense, with a note); 239 "الام", "الامن", "ولا خلاص"; 241 "ازلا" for اذ لا; 242 "كلمة"; 243 Persian "نجا", "تار", "خطب" for خطر; 247 a garbled clause about the Prophet's intercession (translated by the sense, with a note); 253 "شرائم" for شرا ثم; 256 "نجر" for انجز; 257 "جزهم" for جرهم; 258 "سريعة" for شريعة; 265 "كثرا كله", "كثز"; 268 "منى"; 269 "عباس ان عطاء" for ابن عطاء, "مرتب"; 272 Persian "داشنه"; 274 Persian "متسحاب", "بافر", "باستعدعاى"; 275 "علومكانه", "ذلك الشمس" for فلك, "الى هو" for الذى هو; 277 "تتصور"; 279 Persian "درياسات"; 283 "عى", "يقالوا"; 285 Persian "دريايدى"; 287 "السمع" for الشمع; 289 Persian "سجدهُ نجمست" for پنجم; 291 "يعنىاليهود"; 292 "امه" for امة, "يفلعون", "بلسانة"; 293 "الشمهور" for المشهور, "والصبت"; 307 "قوت" for قوم; 309 "جيى"; 311 "بطل حقه" (the rule is usually لم يبطل; the Urdu says so); 317 "حبرائيل", "وسفية" for سفينة; 318 "يوحىاليه".
Wrong honorifics fixed (20,000-word batch, Maryam): 2 Persian "حضرت رسالت را تعالى", 223 "انه تعالى قال لعمه", 317 "فقال له تعالى ما حبسك" (the Prophet, now ﷺ); 9 Zakariya, 39 Jibra'il, 58 Yahya, 110 Isa, 267 Idris (now عليه السلام); 34 "رضى الله عنهما" after Zaynab (now عنها); "حق تعالى وتعالى" in Kashifi's Persian at 34, 58 and 274 (now "حق سبحانه وتعالى").
19:65-98 index 324 "والثمل"; 330 "صلى الله تعالى" (the honorific tool cannot fix this form; the Urdu gives ﷺ and says so); 331 and 334 garbled (translated by the sense, with a note); 335 "الولى"; 356 "بالزين"; 357 "متابع"; 361 "العزة"; 363 "والما", "لجبار", "والمار"; 368 garbled (translated by the sense, with a note); 372 "الا" missing and "تعالى الله" for سبحان الله; 377 "الذكب"; 387 "تغربهم"; 388 "موافقة"; 393 only one hemistich of a verse is printed; 410 the paragraph is only a quote mark; 423 a misprint noted in the Urdu; 438 "النطح", "عبدا", "بخلوس"; 442 "يقلب"; 456 and 459 Persian verse garbled.
Wrong honorifics fixed (30,000-word batch, Maryam): 354 (×3, the Prophet, now ﷺ).

# Ta-Ha (surah 20)

`020-arabic.json` made by `extract.py` from `roohalbayan_020.xml` (916 paragraphs, 41,268 words; source 40,635), 126 ayah parts. Then `fix_honorifics.py`.

| Run (Pakistan time) | Ayahs done | Arabic words this run | Total done |
|---|---|---|---|
| 2027-01-01 23:33 (30,000-word batch, part 2) | 20:1 to 20:82 | 23,700 | 20:1 to 20:82 (490 of 916 paragraphs; next 20:83) |
| 2027-01-01 (1,000-word batch) | 20:83 to 20:85 | 1,000 | 20:1 to 20:85 (516 of 916 paragraphs; next 20:86) |

20:1-12 index 17 "مكانس"; 23 "الحس", "الايجاد", "السورة"; 26 "الاعين"; 33 "وستقبال", "ومه"; 38 "ال"; 41 "حين", "ذالة"; 47 unclear; 53 "مطلبوه"; 58 "اشتغل".
20:12-21 index 60 "وتتتصل"; 63 "بقر"; 69 only one hemistich of a Persian verse is printed; 79 "حقيقة" for خفيفة; 86 "مسع"; 87 "والحسن" for والحس; 95 "قومه" for قوسه; 99/100 and 121/122 a Quran quote is split across two paragraphs; 100 "نفسيا" for نفيسا; 105 "الحاصرة", "برى"; 124 "معتدلة" for معنوية.
20:21-36 index 125 "عله", "الايس"; 127 "لاسلام"; 131/132 a Quran quote is split (132 starts with "}}"); 132 "يقضيه" (يقيضه seems meant); 149 "مغمزه"; 151 "باصغيره"; 152 "ليحته", "يقتله", "فاحضرا", "اليقاوت", "سيره"; 157 a phrase ("كما") is printed twice; 158 "حباء", "وبعينه", "الوزير" for الوزر, "النقل" for الثقل; 162 "بإذان"; 163 "وشكوته"; 165 "الرعبات", "وتزايره"; 170 "قد سره", "كانت"; 171 "فاستيعنوا"; 177 "مظره", "الوزراة", "يجيبهم" for يحييهم; 178 "المعاند" (المعاد seems meant).
20:36-43 index 195 "العظمية"; 198 "هها"; 199 "بلسان الحال" for بلسان المعرفة; 201 "ايسنت"; 205 "عنده"; 207 "بابكر"; 209 "لا لقيت", "راقبك"; 212 "المضارغ"; 215 "مقتدمة", "التحلبة"; 222 "حفظاك"; 224 "وان يعلم" for وان لم يعلم; 225 "فخدمة"; 228 "نبينا" for نبيا, "عيله"; 229 "العظمة"; 231 "رسالى"; 233 "واصنعتك"; 240/241 a Quran quote is split across two paragraphs; 242 "السامين"; 248 "مجد"; 255 "موصى"; 257 "سرده".
20:43-54 index 263 "لنفسها"; 263/264 a Quran quote is split (264 is only "}}"); 266 "وساتراطه"; 270 "التمليذ"; 272 "مال" for مآل, "القول" for القبول; 276 "لقدر العبدة", "والالم"; 277 "وهو موسى"; 278 "الا من", "سبى", "الدلواى"; 281/282 a Quran quote is split across two paragraphs; 283 "استنائف", "ربما" for ربهما; 287 "يقد رالله"; 297 "آباه", "مسكنهما"; 300 "الايجاء"; 302 "يعذبوا"; 304 "وهو انا" for هوانا, "والقابلة", "يدرجاههم", "كالنستاس"; 310 Persian "رسلولان برودكاريم"; 314 "التويلات", "ومخالقتهم"; 321 "احكام والكائنات", "السو"; 325 "سيان", "ازوجا", "الناميأت", "يتسوى"; 326 "وجود" for وجوه; 327 "والمعزاى".
20:54-69 index 332 "المثانية"; 341 "الجسدانية"; 342 "فهيا"; 343 "المشعبذة", "بخفه", "التمام" (النمام seems meant); 352 "المعياد", "تهبئة"; 355 the fourth feast is not named; 362 "والنصرف"; 363 "تدعو"; 364 "للحسرة" for للسحرة; 365 "كأنه ذلك"; 366 Persian and Arabic garbled ("واصله" twice, "ارتحلوا" for ان تخلو, "اى مخففة" for ان; translated by the sense, with a note); 367/368 a Quran quote is split across two paragraphs; 370 "منك", "الجميع"; 373 "حثالهم"; 383 "اعزهالله"; 386 "ليحيل"; 387 "اليها"; 388 "عن النفرة"; 393 "رابانيا"; 394 "لقفاة"; 396 "بالتموية"; 398 "كالفلاح" (كلا فلاح seems meant; translated by the sense, with a note).
20:69-82 index 403 "الاجماعة", "وبالحسر"; 404 "يعقتد"; 406 "ويرفق"; 409 "بالجرس"; 410 "ومارون"; 411 "الافسود"; 412 "خطواط" and some unclear words (translated by the sense, with a note); 414 "السحره"; 417 "سور"; 418 "يتبعون", "بالحسرة", "التفيل"; 420 "السحر" for السحرة, "هذه الحد"; 424-427 Kashifi's Persian runs across the verses into 427; 430 "الاعلى" for الا على; 433 "بينهما", "فما", "وهونا ظر"; 440 "النقل والنقل"; 451 "والالم"; 454 "فاتخذوا عمل" garbled; 459 "الى" for اى, "ستمائه"; 460 "ما توا", "بالعذب"; 468 Persian "ننشيمنم"; 470 "الترنجيين"; 473 "وقلنالكم"; 474 "تتجاوزا"; 476 the opening ﴿ of the quote is missing; 483 Persian "هرمزده".
Wrong honorifics fixed (30,000-word batch, Ta-Ha, 15 in all): 10, 33 (×2), 171, 337, 341 (the Prophet, now ﷺ); 87, 89, 96, 133, 225, 228, 418 Musa and 170 Sulayman (now عليه السلام); 337 "رضى الله عنه" after Ibn Abbas (now عنهما; the entry includes the next letters so a second run does not change it again).
20:83-85 index 494 Persian bracket "[بسوى تو}"; 500 "ينبعى", "تلك" (ترك seems meant); 514 "اولان". Wrong honorific fixed: 514 "عند قدومه تعالى" (Musa, now عليه السلام).

# An-Najm (surah 53), asked for out of order on 2027-01-02: 1,000 words an hour

`053-arabic.json` made by `extract.py` from `roohalbayan_053.xml` (200 paragraphs, 24,748 words; source 24,243), 58 ayah parts. Then `fix_honorifics.py`. Ta-Ha stays at 20:86 until An-Najm is done.

| Run (Pakistan time) | Paragraphs done | Arabic words this run | Total done |
|---|---|---|---|
| 2027-01-02 00:00 (run 1) | index 0 to 5 (53:1, part of 53:2) | 1,073 | 1,073 of 24,748; next index 6 |
| 2027-01-02 01:09 (run 2) | index 6 to 11 (rest of 53:2, 53:3) | 1,027 | 2,100 of 24,748; next index 12 |
| 2027-01-02 02:12 (run 3) | index 12 to 19 (53:4, 53:5, part of 53:6; index 19 alone is 1,254 words, not split) | 1,682 | 3,782 of 24,748; next index 20 |
| 2027-01-02 03:10 (run 4) | index 20 to 28 (rest of 53:6, 53:7 to 53:11, part of 53:12) | 1,229 | 5,011 of 24,748; next index 29 |
| 2027-01-02 04:12 (run 5) | index 29 to 42 (more of 53:12) | 1,157 | 6,168 of 24,748; next index 43 |
| 2027-01-02 05:11 (run 6) | index 43 to 50 (more of 53:12) | 1,025 | 7,193 of 24,748; next index 51 |
| 2027-01-02 06:12 (run 7) | index 51 to 58 (rest of 53:12, 53:13, 53:14-15; index 58 alone is 593 words, not split) | 1,393 | 8,586 of 24,748; next index 59 |
| 2027-01-02 07:10 (run 8) | index 59 to 72 (53:16, 53:17, part of 53:18) | 1,061 | 9,647 of 24,748; next index 73 |
| 2027-01-02 08:12 (run 9) | index 73 to 79 (more of 53:18) | 1,265 | 10,912 of 24,748; next index 80 |
| 2027-01-02 09:10 (run 10) | index 80 to 85 (rest of 53:18, 53:19-20, 53:21-22, part of 53:23) | 1,028 | 11,940 of 24,748; next index 86 |
| 2027-01-02 10:10 (run 11) | index 86 to 96 (rest of 53:23, part of 53:24) | 1,001 | 12,941 of 24,748; next index 97 |
| 2027-01-02 11:11 (run 12) | index 97 to 104 (rest of 53:24, 53:25 to 53:29) | 1,137 | 14,078 of 24,748; next index 105 |
| 2027-01-02 12:10 (run 13) | index 105 to 116 (rest of 53:29, 53:30; index 116 alone is 383 words, not split) | 1,049 | 15,127 of 24,748; next index 117 |
| 2027-01-02 13:11 (run 14) | index 117 to 123 (53:31, part of 53:32; index 123 alone is 569 words, not split) | 1,277 | 16,404 of 24,748; next index 124 |
| 2027-01-02 14:12 (run 15) | index 124 to 140 (rest of 53:32, 53:33 to 53:35, 53:36-37; index 140 alone is 392 words, not split) | 1,322 | 17,726 of 24,748; next index 141 |
| 2027-01-02 15:13 (run 16) | index 141 to 148 (rest of 53:36-37, 53:38, part of 53:39; index 148 alone is 962 words, not split) | 1,947 | 19,673 of 24,748; next index 149 |
| 2027-01-02 16:10 (run 17) | index 149 to 152 (rest of 53:39, 53:40) | 1,027 | 20,700 of 24,748; next index 153 |
| 2027-01-02 17:10 (run 18) | index 153 to 165 (53:41 to 53:44) | 1,055 | 21,755 of 24,748; next index 166 |
| 2027-01-02 18:10 (run 19) | index 166 to 171 (53:45 to 53:50) | 1,049 | 22,804 of 24,748; next index 172 |
| 2027-01-02 19:11 (run 20) | index 172 to 190 (53:51 to 53:58) | 1,102 | 23,906 of 24,748; next index 191 |
| 2027-01-02 20:10 (run 21) | index 191 to 199 (53:59 to 53:62, end of the surah); An-Najm complete | 842 | 24,748 of 24,748; none left |

53:1-2 index 0 "غرنيين", "او آئلها ولامجموعها"; 1 Persian garbled in places ("بردرو", "بكى", "اضهار", "بداننكه"), "ولايكاد السابع منها" without يرى, "القوة" for لقوة; 2 "غديه", "شكيه"; 3 "وهويه"; 4 "وتقول" for وتقوّل, "بتناول" for لتناوله; 5 "الا على" for الاعلى, "فهيم" for فيهم.
53:2-3 index 6 Persian "اكرد" for كرد, "دبر" for دير; 9 "سماها" for سماه; 10 "يقل" for يقال, "وقد قال" for وقيل, "تبعدون" for تعبدون, one clause garbled ("لان فى استمرار النطق عنه").
53:4-6 index 12 "ابو زيد" for ابو يزيد; 13-17 Persian verses in old spelling, 13 seems to lack a word ("ازجه محفوظست ازخطا"); 18 "الكلام" for الكلاب; 19 "ليؤكدان" for ليؤكد ان, "ماوفى" joined, "قدره" for قدرة, "بجرى" for بمجرى, "تتمثل" for تمثل, "ليقلتوه" for ليقتلوه, "مجيئة" for مجيئه, "اكشف" for اكثف, two clauses garbled ("بل هيى الروح تتشكل بذلك الشكل وعليه على يصير", "غاية مافى الباب ان العامل عن طريق اقدار الله به").
53:6-12 index 20 one clause garbled ("فصار ماحصر الكل من دونه"); 21 Persian "نزيدك" for نزديك; 22 "لتدلى" for والتدلى, Persian at the end cut short ("وبالفارسية اونك"); 23 "لا لتبس" for لالتبس, "الا فادة" for الافادة; 24 "حنيئذ" for حينئذ; 26 "لتدور" for لتدر; 28 Persian "احديث" for احديت, "وظفيه" for وظيفه, "نزهست" for نيزهست, "بغض" for نقض, "انظمام" for انضمام, "نكنجند" for نكنجد, "رضا وسخط يكى عين" printed twice, "وتعالىبمثابه" joined.
53:12 index 32 "صورة" for سورة; 33 "الشيوخ" for الشيخ, "الاخيروهو" joined; 40 Persian "على" for طى, one clause garbled ("ودامانت بسيار واقع شده"); 39-40 one Persian verse split across two paragraphs; 41 "والثاينة" for والثانية, "الىغيرهم" joined; 42 "استحبيتم" for استحييتم.
53:12 index 43 "تحل" for تجلّ, "يحسب" for بحسب; 46 "فالنا فى" split, "نورانى" joined for نور انى; 49 "بعضن" for بعض, "والافهم" joined; 50 "ظاهر" for ظاهرا, Persian "أيا" for آيا.
53:12-15 index 52 "شهود والوحدة" for شهود الوحدة; 54 "ا سم" split; 55 "مننزه" for منزه; 58 "استضلال" for استظلال, "اذا لقدم" for اذ القدم, "الى انزل" for التى انزل, "يسجن" probably for يسكن, two clauses garbled ("والرب فى المكان", "وهو فى الامكان").
53:16-18 index 60 "الملاكئة" for الملائكة, "فانه" for فانهم; 61 "مصاردها" for مصادرها; 66 "قيامة" for قيامه, Persian "جواجب" for جواب, "دون" for جون; 68 Persian "تالا جرم" joined; 69 Persian "توينم" for بينم; 71 Persian "باز كشف" for باز كشت (first time), "ناديست" probably for نكريست, "نوارنس" for نور انس, "تكوين" for تلوين; 72 "العشررين" for العشرين; 66-67 and 72-73 a quote runs on into the next paragraph.
53:18 index 75 Persian "سفيها نراست" for سفيهانراست; 76 "علهيم" for عليهم, "لهما" for لهم, "سماء" for سماه, "ابن ابى الاصفر" for بنى الاصفر, "هرقل المقوقس" without و, "مسند اظهره" for مسندا ظهره, "عنداهل" joined, one phrase garbled ("كسبحل وزبرج"); 79 "جمسانيه" for جسمانيه, "المكوتية" for الملكوتية, "يديى" for ثديي.
53:18-23 index 80 "الذات الصفات" for الذات والصفات; 81 "رسول الله عليه وسلم" without صلى الله, "وفى المتأخرة" for وهى المتأخرة, "يسمعوا" for يسموا (first time), "قليبة" for قلبية, "هيا كل" split; 82 "انكار الهم" for انكارا لهم, "ظلو ميتكم" split; 84 Persian "آياتها" for آيا, "مادة" for ماده, "بضيزه" for يضيزه, "الظمانية" for الظلمانية, "الظاهر" for المظاهر; 85 "ماهو الاسم" for ما هو الا اسم. No wrong honorifics in 80-85.
53:23-24 index 89 "سيمتموها" for سميتموها (in the Quran quote), "التسمة" for التسمية, "الى فى الاعراف" for الا فى الاعراف, "الا مارة" split; 90 "ابو زيد" for ابو يزيد; 91 "يقينة" for يقينه; 95 "اسعتداد" for استعداد. No wrong honorifics in 86-96.
53:24-29 index 98 "لانتقاء" for لانتفاء; 99 "كا قال" for كما قال, "يشفعون" for يشفعوا; 100 "اى كل يسمون" with an extra كل, "على وجه الذى" for على الوجه الذى; 101 one phrase garbled ("ويقال ذلك فرج بعضهم"); 102 "شأ" for شأن, "الىعين" joined, "الحقيقة" for الحقيقية, "ونفسه" for فى نفسه (first time), "سرفة" for سرقة, an extra quote mark after the hadith; 104 "نهى الآية" for نسخ الآية, "شرط الجواز" for شرط جواز, "فيكف" for فكيف.
53:29-30 index 105 Persian "درسنك" joined; 106 "ملزمه" for ملزومه, one clause seems to lack ومن ("ترك النظر فى دلائل الله"); 110 "الىغيره" joined, "باعتباره معنى" for باعتبار معنى, "والجلمة" for والجملة, "هو ان" split for هوان; 113 Persian "اند زير" for اندر زير; 114 Persian "جرسكين" for جز مسكين; 115 "ينجوا" with an extra alif, "تعبث" for تعبت; 116 "علام الفضل" for عالم الفضل, "متعلقا" for متعلقها, "وتعالىالى" joined.
53:31-32 index 117 "اصلالا" joined for اصلا لا, "ماعلموا" for ماعملوا, "الغائبة" for الغائية; 120 "الافعال الاقوال" without و; 122 "ا لا" split, "فاغفر جما" for تغفر جما, "رضى الله" without عنه; 123 "فماوفقة" for فموافقة, "بلا هوتيته" split, "ا مر" and "ا لله" split, "ذو عمر صالح" for ذو عمل صالح, "الواسطة" for الواسعة, "وضروره" for وضرره, one clause garbled ("واما تعبد العبد فمخلوق عن امر الله"). No wrong honorifics in 117-123.
53:32-37 index 124 "حاحة" for حاجة, "ا لله" split; 128 "جه" for وجوه; 133 "تأن" for بأن; 134 "الواحدية" apparently printed for الاحدية in the first place, "مقيد قواه" without ب; 135 Persian "يبرىء" for پیروی; 137 "الشرية" for البشرية, "الرياضيات" for الرياضات, "واستفاء" for واستيفاء; 139 "اخبرت" apparently for أخبرني (twice), "معفولاه" for مفعولاه; 140 "القهستاتى" for القهستانى, a phrase garbled ("قرءآن والصحف"), "وفروأتم" joined, "اركع الى" for اركع لى, "عه" for عنه, "مغلويا" for مغلوبا. No wrong honorifics in 124-140.
53:36-39 index 142 "تز" for تزر (in the Quran quote), "لا لتى" for لا التى, "وسببته" for وسببيته, "وفىهذا" joined; 143 "فعله" for فله, "أفأ تصدق" split, "الطعبية" for الطبيعية, "وفى النجاة" apparently for وهى النجاة, "للحسن" apparently for للحسين (بن الفضل), "او قتل" apparently for اول قتيل, "الاض" for الارض, "الثبور" for القبور; 144 "مه" for منه; 148 "بعلم غيره" apparently for بعمل غيره, "لا كثر" split, "وذللك" for وذلك, "والآخرة" for والآخر, "رأه" for رآه.
53:39-40 index 149 "جمعيا" for جميعا, "كلاوقاف" for كالاوقاف, "ويقية" for وبقية, "ذلك الله" for ذلك لله; 151 "اذا ليس" for اذ ليس, "وسكنانه" for وسكناته, "كان حاصل" for كان حاصلا; 152 "سيعه" for سعيه (in the Quran quote), "الأتزر" for الا تزر, "الحقائية" for الحقانية. No wrong honorifics in 149-152.
53:41-44 index 153 "يقال جزآء عمله" printed twice, "الا وفى" split, "اذا اصلا" at the end; 154 "لاستقلالا والا اشتراكا" for لا استقلالا ولا اشتراكا, "اذلا له" for اذ لا اله; 156 Persian "ن" for آن; 157 Persian "كر ار هاست" for گر اژدهاست; 158 one clause garbled ("وعند ذلك تطلب المعلولات منه الابتدآء"); 159 "بالمدسيلان" joined, "والاعمال الصالحة" printed for والاعمال الطالحة, "بالمطرا والاشجار" for بالمطر او الاشجار; 162 "بتجلية" for بتجليه, "فقالت" for فقال, "مال اراك" for مالي اراك; 164 Persian "دردينا" for دردنيا, "اولانباء" for والابناء, "با ستتار" and "زاهد انرا" split; 165 "النمسة" for النسمة. No wrong honorifics in 153-165.
53:45-50 index 167 "ولشرفة" for ولشرفه, "يكن" for يكون, "لايخلوا لعوالم" for لايخلو العوالم, "وعيسى عليهما السلام" dual for three names (left as printed); 168 "موقفة" for موقوفة; 169 Persian "خشود" for خشنود, "البقر الغنم" without و, "الزرغ" for الزرع, "فها" for فيها, "اذا الجنان" for اذ الجنان, one clause garbled ("مندوحة عن اقتنائها ابتر عقيم"); 170 "الغين المعجمة والمضمومة" for بالغين المعجمة المضمومة, "الشعر العبور" for الشعرى العبور, "والزناندقة" for والزنادقة, one clause garbled ("واخفى الغمص فى العين").
53:51-58 index 172 "اهلكم" for اهلكهم; 174 Persian "درستك" for در سنگ; 177 "التفضيع" for التفظيع; 178 Persian "بستهيدن" for ستيهيدن, "الانبياء المؤمنين" without و; 180 "الحمد الله" for الحمد لله (in the Quran quote); 181 Persian "خودشك" joined; 183 "الرسول" for الرسل; 184 Persian "ناييد" for نيايد; 185 "جراحق" joined; 186 "بزر كست" split; 188 "يكروزدار وفروش" for يكروز داروفروش, "داورى" for داروى; 190 "انفس" for نفس, "لو وقت" for لو وقعت, "اوليس" joined.
53:59-62 index 196 "بالغناه" for بالغناء, "الكباء" for البكاء, "وجمود السمود" for ووجود السمود, "او فى" split for اوفى; 197 "عليه اللام" for عليه السلام, Persian "كفتنند" for كفته اند; 198 "سبها" for سببها, "من الشوائب الغيرية" without و, "تحلية" probably for تجلية.
Wrong honorifics fixed (An-Najm): 0, 1, 4 (×4), 6, 8, 19 (×4), 26, 40, 41, 43, 45, 46, 50, 54, 55 (×2), 57, 58 (×2), 59, 60, 62, 66, 71, 72 (×4), 74 (×2), 76 (×2), 102, 116 (×3), 142, 148 (×2), 170, 178, 180, 183, 192 (the Prophet, now ﷺ); 10, 19 (Dawud), 74 (Nuh), 76 (Yusuf, Idris, Musa, Ibrahim), 173 (Nuh) (now عليه السلام).

