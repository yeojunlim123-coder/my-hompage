"use client";

import { BIBLE_BOOKS } from "@/data/books";
import { CustomTranslationStore } from "@/types/bible";

const SOURCES = {
  nkrv: "https://raw.githubusercontent.com/crizin/bible-db/main/data/krv/krv_holybible.jsonl",
  kjv: "https://raw.githubusercontent.com/crizin/bible-db/main/data/kjv/kjv.jsonl",
  lxx: "https://raw.githubusercontent.com/deuterotheodore/LXX/main/LXX.tsv",
};

const DB_NAME = "polyglot-bible-corpus";
const DB_VERSION = 1;
const STORE_NAME = "corpora";
const CACHE_KEY = "complete-corpus-v1";

type Row = { code?: string; book?: number; chapter: number; verse: number; text: string };

function emptyCorpus(): CustomTranslationStore {
  return { nkrv: {}, kjv: {}, lxx: {} };
}

function addVerse(
  target: Record<string, Record<number, Record<number, string>>>,
  bookId: string,
  chapter: number,
  verse: number,
  text: string
) {
  if (!bookId || chapter < 1 || verse < 1 || !text) return;
  target[bookId] ??= {};
  target[bookId][chapter] ??= {};
  target[bookId][chapter][verse] = text;
}

function parseJsonLines(raw: string): Row[] {
  const rows: Row[] = [];
  for (const line of raw.split(/\r?\n/)) {
    if (!line.trim()) continue;
    try {
      const row = JSON.parse(line) as Row;
      if (row && Number.isFinite(row.chapter) && Number.isFinite(row.verse) && row.text) rows.push(row);
    } catch {
      // Ignore malformed source lines; validation below reports the resulting coverage.
    }
  }
  return rows;
}

const LXX_PREFIXES: Record<string, string> = {
  Gen: "GEN", Exo: "EXO", Lev: "LEV", Num: "NUM", Deu: "DEU",
  JoB: "JOS", JoA: "JOS", JuB: "JDG", JuA: "JDG", Rut: "RUT",
  "1Sa": "1SA", "2Sa": "2SA", "1Ki": "1KI", "2Ki": "2KI",
  "1Ch": "1CH", "2Ch": "2CH", "2Es": "EZR", Est: "EST",
  Job: "JOB", Psa: "PSA", Pro: "PRO", Ecc: "ECC", Sng: "SNG",
  Isa: "ISA", Jer: "JER", Lam: "LAM", Ezk: "EZK",
  DaQ: "DAN", DaO: "DAN", Hos: "HOS", Jol: "JOL", Amo: "AMO",
  Oba: "OBA", Jon: "JON", Mic: "MIC", Nah: "NAM", Hab: "HAB",
  Zep: "ZEP", Hag: "HAG", Zec: "ZEC", Mal: "MAL",
};

function parseLxx(raw: string, corpus: CustomTranslationStore) {
  const variants = new Map<string, string[]>();
  const prefixes = Object.keys(LXX_PREFIXES).sort((a, b) => b.length - a.length);
  for (const line of raw.split(/\r?\n/)) {
    const tab = line.indexOf("\t");
    if (tab < 0) continue;
    const ref = line.slice(0, tab).trim();
    const text = line.slice(tab + 1).trim();
    if (!text) continue;
    const prefix = prefixes.find((candidate) => ref.startsWith(candidate));
    if (!prefix) continue;
    const rest = ref.slice(prefix.length);
    const match = rest.match(/^(\d+):(\d+)(?:[a-z])?$/i);
    if (!match) continue;
    const sourceChapter = Number(match[1]);
    const verse = Number(match[2]);
    const bookId = LXX_PREFIXES[prefix];
    let chapter = sourceChapter;

    // 2 Esdras is Ezra-Nehemiah in one continuous Greek book (Neh 1 = 2Es 11).
    if (prefix === "2Es") {
      if (sourceChapter > 10) {
        // Ezra/Nehemiah chapter division is retained; the source's combined book is split at 10.
        // Chapters that cannot be mapped confidently are not forced into the Protestant scheme.
        if (sourceChapter <= 23) {
          addVerse(corpus.lxx, "NEH", sourceChapter - 10, verse, text);
        }
        continue;
      }
      bookId === "EZR" && addVerse(corpus.lxx, "EZR", sourceChapter, verse, text);
      continue;
    }

    // LXX Psalms have merged/split psalms and different verse boundaries.
    // Keep them out of the Protestant-numbered reader until a verse-level map is applied.
    if (prefix === "Psa") continue;

    // The Rahlfs file stores parallel recensions separately. Keep both readings visible.
    const isVariant = ["JoB", "JoA", "JuB", "JuA", "DaQ", "DaO"].includes(prefix);
    if (isVariant) {
      const key = `${bookId}:${chapter}:${verse}`;
      const label = prefix === "JoB" || prefix === "JuB" ? "B" :
        prefix === "JoA" || prefix === "JuA" ? "A" :
        prefix === "DaQ" ? "Theodotion" : "Old Greek";
      const values = variants.get(key) ?? [];
      values.push(`${label}: ${text}`);
      variants.set(key, values);
      continue;
    }
    addVerse(corpus.lxx, bookId, chapter, verse, text);
  }

  for (const [key, values] of variants) {
    const [bookId, chapterText, verseText] = key.split(":");
    addVerse(corpus.lxx, bookId, Number(chapterText), Number(verseText), values.join("\n"));
  }
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(STORE_NAME)) {
        request.result.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function readCache(): Promise<CustomTranslationStore | null> {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const request = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).get(CACHE_KEY);
      request.onsuccess = () => resolve((request.result as CustomTranslationStore) ?? null);
      request.onerror = () => reject(request.error);
    });
  } catch {
    return null;
  }
}

async function writeCache(corpus: CustomTranslationStore): Promise<void> {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).put(corpus, CACHE_KEY);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}

function validateCoverage(corpus: CustomTranslationStore) {
  const bookIds = BIBLE_BOOKS.map((book) => book.id);
  const counts = { nkrv: 0, kjv: 0, lxx: 0 };
  for (const key of ["nkrv", "kjv", "lxx"] as const) {
    for (const chapters of Object.values(corpus[key])) {
      for (const verses of Object.values(chapters)) counts[key] += Object.keys(verses).length;
    }
  }
  const missingKrv = bookIds.filter((id) => !corpus.nkrv[id] || Object.keys(corpus.nkrv[id]).length === 0);
  const missingKjv = bookIds.filter((id) => !corpus.kjv[id] || Object.keys(corpus.kjv[id]).length === 0);
  if (missingKrv.length || missingKjv.length) {
    throw new Error(`Corpus incomplete. KRV missing: ${missingKrv.join(", ")}; KJV missing: ${missingKjv.join(", ")}`);
  }
  return counts;
}

export async function loadCompleteCorpus(
  onStatus?: (message: string) => void
): Promise<CustomTranslationStore> {
  const cached = await readCache();
  if (cached) {
    onStatus?.("저장된 전체 본문을 불러왔습니다.");
    return cached;
  }

  onStatus?.("개역한글·KJV·Rahlfs LXX 전체 본문을 내려받는 중입니다…");
  const [krvResponse, kjvResponse, lxxResponse] = await Promise.all([
    fetch(SOURCES.nkrv),
    fetch(SOURCES.kjv),
    fetch(SOURCES.lxx),
  ]);
  if (!krvResponse.ok || !kjvResponse.ok || !lxxResponse.ok) {
    throw new Error("본문 원문 서버에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요.");
  }
  const [krvText, kjvText, lxxText] = await Promise.all([
    krvResponse.text(), kjvResponse.text(), lxxResponse.text(),
  ]);

  const corpus = emptyCorpus();
  for (const row of parseJsonLines(krvText)) {
    if (row.code) addVerse(corpus.nkrv, row.code, row.chapter, row.verse, row.text);
  }
  for (const row of parseJsonLines(kjvText)) {
    if (row.code) addVerse(corpus.kjv, row.code, row.chapter, row.verse, row.text);
  }
  parseLxx(lxxText, corpus);
  const counts = validateCoverage(corpus);
  onStatus?.(`본문 적재 완료: 개역한글 ${counts.nkrv.toLocaleString()}절 · KJV ${counts.kjv.toLocaleString()}절 · LXX ${counts.lxx.toLocaleString()}절`);
  await writeCache(corpus);
  return corpus;
}
