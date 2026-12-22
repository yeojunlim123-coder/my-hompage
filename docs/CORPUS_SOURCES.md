# Bible corpus sources and integration status

This project keeps the application UI and study tools separate from the Bible text corpus.
The internal translation key `nkrv` is retained for storage compatibility; it must not be
renamed casually because user-imported text is stored under that key in localStorage.

## Intended editions

- Korean: `성경전서 개역한글판` (Korean Revised Version, 1961; KRV).
- English: King James Version (1769).
- Old Testament Greek: Alfred Rahlfs, `Septuaginta` (1935).
- New Testament Greek: the existing GNT source, which must be identified and cited precisely
  before describing it as a particular critical edition.

## Candidate machine-readable sources

### KRV 1961

- Official copyright notice: https://www.bskorea.or.kr/bbs/content.php?co_id=subpage2_3_4_1
- Official FAQ: https://www.bskorea.or.kr/bbs/board.php?bo_table=copyright_faq&t=&wr_id=5
- Machine-readable data candidate: https://github.com/crizin/bible-db/tree/main/data/krv
- Candidate file: `krv_holybible.jsonl` (one verse per JSON line; book, name_kr, chapter,
  verse, text).
- The Korean Bible Society's current notice states that the economic copyright term for
  the 1961 KRV text expired on 2011-12-31. Attribution and integrity rights still need to
  be respected. Use the attribution: `성경전서 개역한글판 (대한성서공회, 1961)`.
- The candidate data repository's NOTICE describes the KRV text as public domain and
  identifies its source. Preserve that attribution and do not silently normalize or rewrite
  the historical spelling.

### Rahlfs 1935 LXX

- Candidate machine-readable text: https://github.com/deuterotheodore/LXX
- Text file: `LXX.tsv` (reference plus Greek text).
- The source README says the Greek text is Rahlfs (1935), compared with TLG/CATSS and
  manually checked against the printed edition.
- Its LICENCE file identifies the Greek text as Rahlfs (1935) and states the source
  maintainer's public-domain assessment. Keep that source attribution with imported data.
- This dataset also contains non-canonical/deuterocanonical books and encodes some textual
  traditions separately. It is not a one-to-one 39-book Protestant OT dataset.

## Important versification and mapping constraints

Do not assume that matching chapter and verse numbers mean the same text unit in KRV/KJV/LXX.

- LXX Psalms use a different numbering system in many places and include Psalm 151.
- LXX Kingdoms corresponds to Samuel/Kings: 1–2 Kingdoms = 1–2 Samuel; 3–4 Kingdoms =
  1–2 Kings.
- Paralipomenon corresponds to Chronicles.
- Rahlfs encodes variant/parallel traditions separately in Joshua, Judges, Tobit and Daniel.
  The app's current single-string-per-verse schema cannot faithfully represent all of these.
- Ezra/Nehemiah and Esther have different chapter structures in the LXX; Greek additions to
  Esther and Daniel must not be silently discarded or forced into the Protestant numbering.
- Any import adapter must retain the original LXX reference alongside a mapped KJV/KRV
  reference, or mark the verse as unmapped. Never fabricate a verse alignment.

## Current application status

The built-in corpus in `src/data/corpus.ts` is only a small sample. The current `nkrv`
field contains legacy Korean sample text and must be replaced with verified KRV text before
the UI is relabeled as KRV. The current import UI supports JSON and line-based text, but the
entire KRV/LXX corpus has not yet been imported. Browser localStorage may also be too small
for all three full corpora; a bulk import should use IndexedDB or another suitable storage
layer rather than assuming the current localStorage quota is sufficient.

## Required completion checks

1. Verify all 66 KRV books, 1,189 chapters and verse counts against the source metadata.
2. Verify all 39 Protestant OT books against Rahlfs, while preserving LXX-only books and
   textual traditions as separate/unmapped data instead of silently dropping them.
3. Add an explicit versification map and display source references for non-aligned LXX verses.
4. Store large corpora in IndexedDB; keep bookmarks, notes, highlights and settings intact.
5. Run a production build and spot-check representative passages (Genesis 1, Psalms,
   Samuel/Kingdoms, Isaiah 7 and 53, Daniel, the Twelve, and John 1).
