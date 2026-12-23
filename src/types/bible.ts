export type Testament = "OT" | "NT";

export type TranslationKey = "nkrv" | "kjv" | "lxx";

export type ViewMode = "parallel" | "stacked";

export type ThemeMode = "paper" | "sepia" | "night";

export type HighlightColor = "gold" | "sage" | "sky" | "rose" | "orange";

export interface BookMeta {
  id: string; // e.g., "GEN", "PSA", "JHN"
  number: number; // 1..66
  testament: Testament;
  category: string;
  koName: string;
  koAbbr: string;
  enName: string;
  greekName: string;
  greekTranslit: string;
  chapters: number;
}

export interface VerseEntry {
  verse: number;
  nkrv?: string; // 개역개정
  kjv?: string; // King James Version
  lxx?: string; // 칠십인경 Koine Greek (or GNT in NT when toggled)
  lxxBrenton?: string; // Brenton English LXX translation
  lxxNote?: string; // Optional textual/numbering note (e.g. LXX Psalm numbering)
  gnt?: string; // Koine Greek New Testament (optional scholarly reference for NT)
}

export interface ChapterData {
  bookId: string;
  chapter: number;
  lxxChapterNote?: string;
  sourceAttribution?: string;
  verses: VerseEntry[];
}

export interface VerseRef {
  bookId: string;
  chapter: number;
  verse: number;
}

export interface StudyHighlight {
  key: string; // `${bookId}:${chapter}:${verse}`
  bookId: string;
  chapter: number;
  verse: number;
  color: HighlightColor;
  updatedAt: string;
}

export interface StudyNote {
  key: string; // `${bookId}:${chapter}:${verse}`
  bookId: string;
  chapter: number;
  verse: number;
  text: string;
  updatedAt: string;
}

export interface StudyBookmark {
  key: string;
  bookId: string;
  chapter: number;
  verse: number;
  label?: string;
  createdAt: string;
}

/**
 * Custom imported Bible text keyed by:
 * customCorpus[translation][bookId][chapter][verse] = string
 */
export type CustomTranslationStore = Record<
  TranslationKey,
  Record<string, Record<number, Record<number, string>>>
>;

export interface ReaderSettings {
  viewMode: ViewMode;
  theme: ThemeMode;
  fontSize: number; // 14..22 px
  visibleColumns: Record<TranslationKey, boolean>;
  showLxxTranslit: boolean;
  showLxxBrenton: boolean;
  showGntInNt: boolean;
  nkrvAttributionLabel: string;
}
