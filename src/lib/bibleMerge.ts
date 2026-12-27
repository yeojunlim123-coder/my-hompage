import { getBookById, getLxxPsalmNote, resolveBookToken } from "@/data/books";
import { BUILTIN_CHAPTERS, getBuiltinChapter } from "@/data/corpus";
import { stripGreekDiacritics, transliterateGreek } from "@/lib/transliterate";
import {
  ChapterData,
  CustomTranslationStore,
  TranslationKey,
  VerseEntry,
} from "@/types/bible";

/**
 * Merges built-in chapter data with any user-imported custom translations.
 */
export function resolveChapterData(
  bookId: string,
  chapter: number,
  customCorpus: CustomTranslationStore
): ChapterData {
  const builtin = getBuiltinChapter(bookId, chapter);
  const customNkrv = customCorpus.nkrv?.[bookId]?.[chapter] ?? {};
  const customKjv = customCorpus.kjv?.[bookId]?.[chapter] ?? {};
  const customLxx = customCorpus.lxx?.[bookId]?.[chapter] ?? {};
  const book = getBookById(bookId);

  const verseNumbers = new Set<number>();
  if (builtin) {
    for (const v of builtin.verses) verseNumbers.add(v.verse);
  }
  for (const vNum of Object.keys(customNkrv)) verseNumbers.add(Number(vNum));
  for (const vNum of Object.keys(customKjv)) verseNumbers.add(Number(vNum));
  for (const vNum of Object.keys(customLxx)) verseNumbers.add(Number(vNum));

  const sortedVerses = Array.from(verseNumbers)
    .filter((n) => Number.isFinite(n) && n > 0)
    .sort((a, b) => a - b);

  const builtinMap = new Map<number, VerseEntry>();
  if (builtin) {
    for (const v of builtin.verses) builtinMap.set(v.verse, v);
  }

  const mergedVerses: VerseEntry[] = sortedVerses.map((vNum) => {
    const base = builtinMap.get(vNum);
    return {
      verse: vNum,
      nkrv: customNkrv[vNum] ?? base?.nkrv,
      kjv: customKjv[vNum] ?? base?.kjv,
      lxx: customLxx[vNum] ?? base?.lxx,
      lxxBrenton: base?.lxxBrenton,
      lxxNote: base?.lxxNote,
      gnt: book?.testament === "NT" ? (customLxx[vNum] ?? base?.gnt) : base?.gnt,
    };
  });

  const defaultNote =
    book?.testament === "OT"
      ? getLxxPsalmNote(bookId, chapter)
      : "신약 성경 — 칠십인경(LXX)은 구약성경 헬라어 역본이므로, 신약에서는 헬라어 원문(GNT) 참고 모드를 선택할 수 있습니다.";

  return {
    bookId,
    chapter,
    lxxChapterNote: builtin?.lxxChapterNote ?? defaultNote,
    sourceAttribution:
      builtin?.sourceAttribution ??
      "사용자 로컬 임포트 데이터 · 출처 표기를 준수해 주세요.",
    verses: mergedVerses,
  };
}

const GREEK_LEMMA_FORMS: Record<string, string[]> = {
  "ψυχη": ["ψυχη", "ψυχης", "ψυχη", "ψυχην", "ψυχαι", "ψυχων", "ψυχαις", "ψυχας"],
  "πνευμα": ["πνευμα", "πνευματος", "πνευματι", "πνευματα", "πνευματων", "πνευμασι", "πνευμασιν"],
  "ζωη": ["ζωη", "ζωης", "ζωη", "ζωην", "ζωαι", "ζωων", "ζωαις", "ζωας"],
};

function normalizeGreekToken(value: string): string {
  return stripGreekDiacritics(value.toLowerCase()).replace(/ς/g, "σ");
}

function matchesGreekLemma(text: string, query: string): boolean {
  const forms = GREEK_LEMMA_FORMS[normalizeGreekToken(query)];
  if (!forms) return false;
  const tokens = text.match(/[\p{Script=Greek}]+/gu) ?? [];
  return tokens.some((token) => forms.includes(normalizeGreekToken(token)));
}

export interface SearchHit {
  bookId: string;
  chapter: number;
  verse: number;
  matchedIn: TranslationKey[];
  entry: VerseEntry;
}

/**
 * Searches across built-in corpus and custom imported verses (Korean, English, Greek & transliteration).
 */
export function searchVerses(
  query: string,
  customCorpus: CustomTranslationStore,
  limit = 60
): SearchHit[] {
  const q = query.trim();
  if (!q) return [];

  const qLower = q.toLowerCase();
  const qGreekClean = stripGreekDiacritics(qLower);

  // Collect all book/chapter pairs that have any data
  const pairSet = new Set<string>();
  for (const ch of BUILTIN_CHAPTERS) {
    pairSet.add(`${ch.bookId}:${ch.chapter}`);
  }
  for (const tKey of ["nkrv", "kjv", "lxx"] as TranslationKey[]) {
    const books = customCorpus[tKey] ?? {};
    for (const [bId, chapters] of Object.entries(books)) {
      for (const chNum of Object.keys(chapters)) {
        pairSet.add(`${bId}:${chNum}`);
      }
    }
  }

  const hits: SearchHit[] = [];

  for (const pair of pairSet) {
    const [bookId, chStr] = pair.split(":");
    const chapter = Number(chStr);
    const resolved = resolveChapterData(bookId, chapter, customCorpus);

    for (const entry of resolved.verses) {
      const matchedIn: TranslationKey[] = [];

      if (entry.nkrv && entry.nkrv.toLowerCase().includes(qLower)) {
        matchedIn.push("nkrv");
      }
      if (entry.kjv && entry.kjv.toLowerCase().includes(qLower)) {
        matchedIn.push("kjv");
      }
      const greekSource = entry.lxx ?? entry.gnt ?? "";
      const brentonSource = entry.lxxBrenton ?? "";
      if (greekSource || brentonSource) {
        const cleanGreek = stripGreekDiacritics(greekSource.toLowerCase());
        const translit = stripGreekDiacritics(
          transliterateGreek(greekSource).toLowerCase()
        );
        if (
          cleanGreek.includes(qGreekClean) ||
          translit.includes(qLower) ||
          brentonSource.toLowerCase().includes(qLower) ||
          matchesGreekLemma(greekSource, q)
        ) {
          matchedIn.push("lxx");
        }
      }

      if (matchedIn.length > 0) {
        hits.push({ bookId, chapter, verse: entry.verse, matchedIn, entry });
        if (hits.length >= limit) return hits;
      }
    }
  }

  return hits;
}

/**
 * Parses flexible JSON or line-based text ("창 1:1 본문" / "GEN 1:1 text" / TSV) into chapter/verse records.
 */
export function parseImportedBibleText(
  rawText: string,
  defaultBookId = "GEN",
  defaultChapter = 1
): {
  parsed: Record<string, Record<number, Record<number, string>>>;
  verseCount: number;
  errors: string[];
} {
  const trimmed = rawText.trim();
  const parsed: Record<string, Record<number, Record<number, string>>> = {};
  const errors: string[] = [];
  let verseCount = 0;

  const addVerse = (bookId: string, chapter: number, verse: number, text: string) => {
    const clean = text.trim();
    if (!clean || !Number.isFinite(chapter) || !Number.isFinite(verse)) return;
    if (!parsed[bookId]) parsed[bookId] = {};
    if (!parsed[bookId][chapter]) parsed[bookId][chapter] = {};
    parsed[bookId][chapter][verse] = clean;
    verseCount++;
  };

  if (!trimmed) {
    return { parsed, verseCount: 0, errors: ["입력된 데이터가 비어 있습니다."] };
  }

  // 1. Try JSON parsing
  if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
    try {
      const json = JSON.parse(trimmed);
      if (Array.isArray(json)) {
        for (const item of json) {
          if (item && typeof item === "object") {
            const bToken = String(item.bookId ?? item.book ?? defaultBookId);
            const bId = resolveBookToken(bToken) ?? defaultBookId;
            const ch = Number(item.chapter ?? defaultChapter);
            const v = Number(item.verse);
            const text = String(item.text ?? item.content ?? "");
            if (bId && ch > 0 && v > 0 && text) {
              addVerse(bId, ch, v, text);
            }
          }
        }
        return { parsed, verseCount, errors };
      } else if (json && typeof json === "object") {
        // Check nested { GEN: { "1": { "1": "..." } } } or { "1": { "1": "..." } }
        for (const [topKey, topVal] of Object.entries(json)) {
          const maybeBook = resolveBookToken(topKey);
          if (maybeBook && topVal && typeof topVal === "object") {
            for (const [chKey, chVal] of Object.entries(topVal as Record<string, unknown>)) {
              const ch = Number(chKey);
              if (chVal && typeof chVal === "object") {
                for (const [vKey, vVal] of Object.entries(chVal as Record<string, unknown>)) {
                  if (typeof vVal === "string") addVerse(maybeBook, ch, Number(vKey), vVal);
                }
              }
            }
          } else if (/^\d+$/.test(topKey) && topVal && typeof topVal === "object") {
            const ch = Number(topKey);
            for (const [vKey, vVal] of Object.entries(topVal as Record<string, unknown>)) {
              if (typeof vVal === "string") addVerse(defaultBookId, ch, Number(vKey), vVal);
            }
          } else if (/^\d+$/.test(topKey) && typeof topVal === "string") {
            addVerse(defaultBookId, defaultChapter, Number(topKey), topVal);
          }
        }
        return { parsed, verseCount, errors };
      }
    } catch {
      errors.push("JSON 형식을 해석하는 중 오류가 발생했습니다. 문법을 확인해 주세요.");
      return { parsed, verseCount: 0, errors };
    }
  }

  // 2. Line-by-line parser:
  // Supports:
  //   "창 1:1 태초에 하나님이..."
  //   "창세기 1:1 태초에..."
  //   "GEN\t1\t1\tIn the beginning..."
  //   "1:1 태초에..."
  //   "1 태초에..." (uses defaultBookId & defaultChapter)
  const lines = trimmed.split(/\r?\n/);
  for (let idx = 0; idx < lines.length; idx++) {
    const line = lines[idx].trim();
    if (!line || line.startsWith("#")) continue;

    // TSV: BOOK\tCH\tV\tTEXT
    const tsvMatch = line.match(/^([^\t]+)\t(\d+)\t(\d+)\t(.+)$/);
    if (tsvMatch) {
      const bId = resolveBookToken(tsvMatch[1]);
      if (bId) {
        addVerse(bId, Number(tsvMatch[2]), Number(tsvMatch[3]), tsvMatch[4]);
        continue;
      }
    }

    // Book Chapter:Verse Text -> e.g. "창 1:1 본문" or "시편 23:1 본문"
    const fullRefMatch = line.match(/^([^\d\s:]+(?:\s+\d+)?|\d\s*[가-힣a-zA-Z]+)\s+(\d+)[:.](\d+)\s+(.+)$/);
    if (fullRefMatch) {
      const bId = resolveBookToken(fullRefMatch[1]);
      if (bId) {
        addVerse(bId, Number(fullRefMatch[2]), Number(fullRefMatch[3]), fullRefMatch[4]);
        continue;
      }
    }

    // Chapter:Verse Text -> e.g. "1:1 본문"
    const chVMatch = line.match(/^(\d+)[:.](\d+)\s+(.+)$/);
    if (chVMatch) {
      addVerse(defaultBookId, Number(chVMatch[1]), Number(chVMatch[2]), chVMatch[3]);
      continue;
    }

    // Verse Text -> e.g. "1 본문" or "1. 본문"
    const vOnlyMatch = line.match(/^(\d+)[.)]?\s+(.+)$/);
    if (vOnlyMatch) {
      addVerse(defaultBookId, defaultChapter, Number(vOnlyMatch[1]), vOnlyMatch[2]);
      continue;
    }

    errors.push(`${idx + 1}번째 줄을 인식할 수 없습니다: "${line.slice(0, 32)}..."`);
  }

  return { parsed, verseCount, errors };
}
