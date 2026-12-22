import {
  CustomTranslationStore,
  ReaderSettings,
  StudyBookmark,
  StudyHighlight,
  StudyNote,
  TranslationKey,
} from "@/types/bible";

const KEYS = {
  settings: "polyglot_bible_settings_v1",
  location: "polyglot_bible_location_v1",
  highlights: "polyglot_bible_highlights_v1",
  notes: "polyglot_bible_notes_v1",
  bookmarks: "polyglot_bible_bookmarks_v1",
  customCorpus: "polyglot_bible_custom_corpus_v1",
};

export const DEFAULT_SETTINGS: ReaderSettings = {
  viewMode: "parallel",
  theme: "paper",
  fontSize: 17,
  visibleColumns: {
    nkrv: true,
    kjv: true,
    lxx: true,
  },
  showLxxTranslit: true,
  showLxxBrenton: true,
  showGntInNt: true,
  nkrvAttributionLabel: "대한성서공회 개역개정판 (출처 표기)",
};

export const EMPTY_CUSTOM_CORPUS: CustomTranslationStore = {
  nkrv: {},
  kjv: {},
  lxx: {},
};

function safeRead<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function loadSettings(): ReaderSettings {
  const saved = safeRead<Partial<ReaderSettings>>(KEYS.settings, {});
  return {
    ...DEFAULT_SETTINGS,
    ...saved,
    visibleColumns: {
      ...DEFAULT_SETTINGS.visibleColumns,
      ...(saved.visibleColumns ?? {}),
    },
  };
}

export function saveSettings(settings: ReaderSettings): void {
  safeWrite(KEYS.settings, settings);
}

export function loadLocation(): { bookId: string; chapter: number } {
  return safeRead(KEYS.location, { bookId: "PSA", chapter: 23 });
}

export function saveLocation(bookId: string, chapter: number): void {
  safeWrite(KEYS.location, { bookId, chapter });
}

export function loadHighlights(): Record<string, StudyHighlight> {
  return safeRead(KEYS.highlights, {});
}

export function saveHighlights(data: Record<string, StudyHighlight>): void {
  safeWrite(KEYS.highlights, data);
}

export function loadNotes(): Record<string, StudyNote> {
  return safeRead(KEYS.notes, {});
}

export function saveNotes(data: Record<string, StudyNote>): void {
  safeWrite(KEYS.notes, data);
}

export function loadBookmarks(): Record<string, StudyBookmark> {
  return safeRead(KEYS.bookmarks, {});
}

export function saveBookmarks(data: Record<string, StudyBookmark>): void {
  safeWrite(KEYS.bookmarks, data);
}

export function loadCustomCorpus(): CustomTranslationStore {
  const raw = safeRead<Partial<CustomTranslationStore>>(KEYS.customCorpus, {});
  return {
    nkrv: raw.nkrv ?? {},
    kjv: raw.kjv ?? {},
    lxx: raw.lxx ?? {},
  };
}

export function saveCustomCorpus(corpus: CustomTranslationStore): boolean {
  return safeWrite(KEYS.customCorpus, corpus);
}

export function countCustomVerses(
  corpus: CustomTranslationStore
): Record<TranslationKey, number> {
  const counts: Record<TranslationKey, number> = { nkrv: 0, kjv: 0, lxx: 0 };
  for (const key of ["nkrv", "kjv", "lxx"] as TranslationKey[]) {
    const books = corpus[key] ?? {};
    for (const chapters of Object.values(books)) {
      for (const verses of Object.values(chapters)) {
        counts[key] += Object.keys(verses).length;
      }
    }
  }
  return counts;
}
