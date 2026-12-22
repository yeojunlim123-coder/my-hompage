"use client";

import { BIBLE_BOOKS } from "@/data/books";
import { CustomTranslationStore } from "@/types/bible";

const SOURCES = {
  krv: "https://raw.githubusercontent.com/crizin/bible-db/main/data/krv/krv_holybible.jsonl",
  kjv: "https://raw.githubusercontent.com/crizin/bible-db/main/data/kjv/kjv.jsonl",
  byz: "https://raw.githubusercontent.com/crizin/bible-db/main/data/greek/byz.jsonl",
  lxx: "https://raw.githubusercontent.com/deuterotheodore/LXX/main/LXX.tsv",
};

type VerseRecord = { code: string; chapter: number; verse: number; text: string };

const LXX_BOOK_MAP: Record<string, string> = {
  Gen:"GEN", Exo:"EXO", Lev:"LEV", Num:"NUM", Deu:"DEU",
  JoB:"JOS", JoA:"JOS", Jos:"JOS", JuB:"JDG", JuA:"JDG", Jdg:"JDG",
  Rut:"RUT", "1Sa":"1SA", "2Sa":"2SA", "1Ki":"1KI", "2Ki":"2KI",
  "1Ch":"1CH", "2Ch":"2CH", "2Es":"EZR", Est:"EST",
  Job:"JOB", Psa:"PSA", Pro:"PRO", Ecc:"ECC", Sng:"SNG",
  Isa:"ISA", Jer:"JER", Lam:"LAM", Ezk:"EZK", DaQ:"DAN", DaO:"DAN", Dan:"DAN",
  Hos:"HOS", Jol:"JOL", Amo:"AMO", Oba:"OBA", Jon:"JON", Mic:"MIC",
  Nah:"NAM", Hab:"HAB", Zep:"ZEP", Hag:"HAG", Zec:"ZEC", Mal:"MAL",
};

function blankStore(): CustomTranslationStore {
  return { nkrv: {}, kjv: {}, lxx: {} };
}

function put(store: CustomTranslationStore, key: "nkrv"|"kjv"|"lxx", book: string, chapter: number, verse: number, value: string) {
  if (!store[key][book]) store[key][book] = {};
  if (!store[key][book][chapter]) store[key][book][chapter] = {};
  store[key][book][chapter][verse] = value;
}

async function getText(url: string): Promise<string> {
  const response = await fetch(url, { cache: "force-cache" });
  if (!response.ok) throw new Error(`본문 서버 응답 오류 (${response.status}): ${url}`);
  return response.text();
}

function parseJsonl(raw: string, key: "nkrv"|"kjv", source: string, target: CustomTranslationStore) {
  let count = 0;
  for (const line of raw.split(/\r?\n/)) {
    if (!line.trim()) continue;
    try {
      const row = JSON.parse(line);
      const book = String(row.code ?? "");
      const chapter = Number(row.chapter), verse = Number(row.verse);
      if (row.source !== source || !BIBLE_BOOKS.some(b => b.id === book) || chapter < 1 || verse < 1 || typeof row.text !== "string") continue;
      put(target, key, book, chapter, verse, row.text);
      count++;
    } catch { /* Ignore malformed source lines; counts below expose incomplete loads. */ }
  }
  return count;
}

function parseLxx(raw: string, target: CustomTranslationStore) {
  let count = 0;
  for (const line of raw.split(/\r?\n/)) {
    const tab = line.indexOf("\t");
    if (tab < 0) continue;
    const ref = line.slice(0, tab).trim();
    const match = ref.match(/^(.*?)(\d+):(\d+)(?:[a-z])?$/i);
    if (!match) continue;
    const book = LXX_BOOK_MAP[match[1]];
    const chapter = Number(match[2]), verse = Number(match[3]);
    const text = line.slice(tab + 1).trim();
    if (!book || !text || chapter < 1 || verse < 1) continue;
    // The Rahlfs file encodes some parallel traditions separately. Preserve the first
    // source reading at the shared coordinate instead of silently overwriting it.
    if (target.lxx[book]?.[chapter]?.[verse]) continue;
    put(target, "lxx", book, chapter, verse, text);
    count++;
  }
  return count;
}

export interface FullCorpusResult {
  corpus: CustomTranslationStore;
  counts: { nkrv: number; kjv: number; lxx: number; gnt: number };
}

export async function loadFullPublicCorpus(): Promise<FullCorpusResult> {
  const [krv, kjv, byz, lxx] = await Promise.all([
    getText(SOURCES.krv), getText(SOURCES.kjv), getText(SOURCES.byz), getText(SOURCES.lxx),
  ]);
  const corpus = blankStore();
  const nkrv = parseJsonl(krv, "nkrv", "krv", corpus);
  const kjvCount = parseJsonl(kjv, "kjv", "kjv", corpus);
  const gnt = parseJsonl(byz, "kjv", "byz", corpus);
  // Keep Greek NT in the LXX translation slot because the reader switches that
  // column to GNT in the New Testament. It is not an LXX reading.
  for (const [book, chapters] of Object.entries(corpus.kjv)) {
    if (BIBLE_BOOKS.find(b => b.id === book)?.testament !== "NT") continue;
    for (const [ch, verses] of Object.entries(chapters)) {
      for (const [v, value] of Object.entries(verses)) put(corpus, "lxx", book, Number(ch), Number(v), value);
    }
  }
  // KJV and Greek are kept in separate counts; the NT Greek rows replace no English KJV rows.
  const lxxCount = parseLxx(lxx, corpus);
  return { corpus, counts: { nkrv, kjv: kjvCount, lxx: lxxCount, gnt } };
}

export function mergeCorpus(base: CustomTranslationStore, extra: CustomTranslationStore): CustomTranslationStore {
  const merged = { nkrv: { ...base.nkrv }, kjv: { ...base.kjv }, lxx: { ...base.lxx } } as CustomTranslationStore;
  for (const key of ["nkrv", "kjv", "lxx"] as const) {
    for (const [book, chapters] of Object.entries(extra[key])) {
      merged[key][book] = { ...(merged[key][book] ?? {}) };
      for (const [chapter, verses] of Object.entries(chapters)) {
        merged[key][book][Number(chapter)] = { ...(merged[key][book][Number(chapter)] ?? {}), ...verses };
      }
    }
  }
  return merged;
}
