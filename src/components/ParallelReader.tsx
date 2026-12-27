"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  BookmarkIcon,
  CopyIcon,
  NoteIcon,
  UploadIcon,
} from "@/components/Icons";
import { transliterateGreek } from "@/lib/transliterate";
import {
  BookMeta,
  ChapterData,
  HighlightColor,
  ReaderSettings,
  StudyBookmark,
  StudyHighlight,
  StudyNote,
  TranslationKey,
  VerseEntry,
} from "@/types/bible";

interface ParallelReaderProps {
  book: BookMeta;
  chapter: number;
  chapterData: ChapterData;
  settings: ReaderSettings;
  selectedVerse: number | null;
  highlights: Record<string, StudyHighlight>;
  notes: Record<string, StudyNote>;
  bookmarks: Record<string, StudyBookmark>;
  onSelectVerse: (verse: number | null) => void;
  onJumpTo: (bookId: string, chapter: number) => void;
  onToggleBookmark: (verse: number) => void;
  onSetHighlight: (verse: number, color: HighlightColor | null) => void;
  onSaveNote: (verse: number, text: string) => void;
  onCopyVerse: (entry: VerseEntry) => void;
  onOpenDataModal: () => void;
}

const OSHB_BOOK_CODES: Record<string, string> = {
  GEN:"Gen", EXO:"Exod", LEV:"Lev", NUM:"Num", DEU:"Deut", JOS:"Josh", JDG:"Judg", RUT:"Ruth",
  "1SA":"1Sam", "2SA":"2Sam", "1KI":"1Kgs", "2KI":"2Kgs", "1CH":"1Chr", "2CH":"2Chr",
  EZR:"Ezra", NEH:"Neh", EST:"Esth", JOB:"Job", PSA:"Ps", PRO:"Prov", ECC:"Eccl", SNG:"Song",
  ISA:"Isa", JER:"Jer", LAM:"Lam", EZK:"Ezek", DAN:"Dan", HOS:"Hos", JOL:"Joel", AMO:"Amos",
  OBA:"Obad", JON:"Jonah", MIC:"Mic", NAM:"Nah", HAB:"Hab", ZEP:"Zeph", HAG:"Hag", ZEC:"Zech", MAL:"Mal",
};

type OriginalWord = { text: string; lemma?: string; morph?: string };
type OriginalWordSelection = OriginalWord & { verse: number; language: "히브리어" | "헬라어" };

type GreekKoreanTerm = { korean: string; greek: string; transliteration: string; stems: string[]; verseForm?: string };

// 한국어 번역어와 같은 절 안에 실제 등장하는 헬라어 어휘를 연결한다.
// 원문에 형태소 태그가 없는 자료이므로 절 단위 문맥 연결이며, 단어 단위 직역 대응을 보장하지 않는다.
const GREEK_KOREAN_TERMS: GreekKoreanTerm[] = [
  { korean: "사람", greek: "ἄνθρωπος", transliteration: "안드로포스", stems: ["ανθρωπ"] },
  { korean: "남자", greek: "ἀνήρ", transliteration: "아네르", stems: ["ανδρ"] },
  { korean: "남편", greek: "ἀνήρ", transliteration: "아네르", stems: ["ανδρ"] },
  { korean: "여자", greek: "γυνή", transliteration: "귀네", stems: ["γυναικ", "γυν"] },
  { korean: "아내", greek: "γυνή", transliteration: "귀네", stems: ["γυναικ", "γυν"] },
  { korean: "영", greek: "πνεῦμα", transliteration: "프뉴마", stems: ["πνευματ", "πνευμα"] },
  { korean: "혼", greek: "ψυχή", transliteration: "프쉬케", stems: ["ψυχ"] },
  { korean: "영혼", greek: "ψυχή", transliteration: "프쉬케", stems: ["ψυχ"] },
  { korean: "생명", greek: "ψυχή", transliteration: "프쉬케", stems: ["ψυχ"] },
  { korean: "생명", greek: "ζωή", transliteration: "조에", stems: ["ζω"] },
  { korean: "마음", greek: "καρδία", transliteration: "카르디아", stems: ["καρδι"] },
  { korean: "생각", greek: "νοῦς", transliteration: "누스", stems: ["νου", "νοι"] },
  { korean: "양심", greek: "συνείδησις", transliteration: "쉬네이데시스", stems: ["συνειδη"] },
  { korean: "몸", greek: "σῶμα", transliteration: "소마", stems: ["σωματ", "σωμα"] },
  { korean: "육체", greek: "σάρξ", transliteration: "사륵스(사르크스)", stems: ["σαρκ"] },
  { korean: "지체", greek: "μέλος", transliteration: "멜로스", stems: ["μελ"] },
  { korean: "지혜", greek: "σοφία", transliteration: "소피아", stems: ["σοφι"] },
  { korean: "슬기", greek: "φρόνησις", transliteration: "프로네시스", stems: ["φρονησ"] },
  { korean: "분별", greek: "φρόνησις", transliteration: "프로네시스", stems: ["φρονησ"] },
  { korean: "지식", greek: "γνῶσις", transliteration: "그노시스", stems: ["γνωσ"] },
  { korean: "앎", greek: "γνῶσις", transliteration: "그노시스", stems: ["γνωσ"] },
  { korean: "깨달음", greek: "ἐπίγνωσις", transliteration: "에피그노시스", stems: ["επιγνωσ"] },
  { korean: "총명", greek: "σύνεσις", transliteration: "쉬네시스", stems: ["συνεσ"] },
  { korean: "이해", greek: "σύνεσις", transliteration: "쉬네시스", stems: ["συνεσ"] },
  { korean: "이해력", greek: "σύνεσις", transliteration: "쉬네시스", stems: ["συνεσ"] },
  { korean: "지혜", greek: "ἐπιστήμων", transliteration: "에피스테몬", stems: ["επιστημον"] },
  { korean: "믿음", greek: "πίστις", transliteration: "피스티스", stems: ["πιστ"] },
  { korean: "근원", greek: "ἀρχή", transliteration: "아르케", stems: ["αρχ"] },
  { korean: "시작", greek: "ἀρχή", transliteration: "아르케", stems: ["αρχ"] },
  { korean: "은혜", greek: "χάρις", transliteration: "카리스", stems: ["χαριτ", "χαρι"] },
  { korean: "기도", greek: "προσευχή", transliteration: "프로슈케", stems: ["προσευχ"] },
];
function normalizeGreekWord(word: string): string {
  return word.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^\u0370-\u03ff]/g, "");
}

function findGreekTermsInVerse(greekText?: string): GreekKoreanTerm[] {
  if (!greekText) return [];
  const surfaces = greekText.split(/\s+/).map((surface) => ({
    surface: surface.replace(/^[^\u0370-\u03ff]+|[^\u0370-\u03ff]+$/g, ""),
    normalized: normalizeGreekWord(surface),
  })).filter((item) => item.normalized);
  return GREEK_KOREAN_TERMS.flatMap((term) => {
    const matched = surfaces.find(({ normalized }) =>
      term.stems.some((stem) => normalized.includes(stem))
    );
    return matched ? [{ ...term, verseForm: matched.surface }] : [];
  });
}

function morphologyLabel(code?: string): string {
  if (!code) return "형태 정보 없음";
  const part = code.includes("/V") || code.startsWith("HV") ? "동사" :
    code.includes("/N") || code.startsWith("HN") ? "명사" :
    code.includes("/A") || code.startsWith("HA") ? "형용사" :
    code.includes("/P") || code.startsWith("HP") ? "대명사" : "문법 태그";
  return `${part} · ${code}`;
}

const HIGHLIGHT_COLORS: { key: HighlightColor; label: string }[] = [
  { key: "gold", label: "금색 하이라이트" },
  { key: "sage", label: "세이지 하이라이트" },
  { key: "sky", label: "하늘 하이라이트" },
  { key: "rose", label: "로즈 하이라이트" },
  { key: "orange", label: "주황색 하이라이트" },
];

export default function ParallelReader({
  book,
  chapter,
  chapterData,
  settings,
  selectedVerse,
  highlights,
  notes,
  bookmarks,
  onSelectVerse,
  onJumpTo,
  onToggleBookmark,
  onSetHighlight,
  onSaveNote,
  onCopyVerse,
  onOpenDataModal,
}: ParallelReaderProps) {
  const [editingNoteKey, setEditingNoteKey] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState<string>("");
  // Vercel production redeploy trigger
  const [originalMode, setOriginalMode] = useState<"off" | "tap" | "inline">("off");
  const [hebrewByVerse, setHebrewByVerse] = useState<Record<number, OriginalWord[]>>({});
  const [selectedOriginalWord, setSelectedOriginalWord] = useState<OriginalWordSelection | null>(null);
  const [showOriginalVerse, setShowOriginalVerse] = useState<Record<number, boolean>>({});
  const [selectedGreekAnnotation, setSelectedGreekAnnotation] = useState<{ verse: number; term: GreekKoreanTerm } | null>(null);

  // Precompute Greek annotations once per loaded chapter so the display button
  // only changes visibility and does not repeat lexical matching on every render.
  const greekTermsByVerse = useMemo(() => {
    const result = new Map<number, GreekKoreanTerm[]>();
    if (book.testament === "NT") {
      for (const entry of chapterData.verses) {
        result.set(entry.verse, findGreekTermsInVerse(entry.gnt));
      }
    }
    return result;
  }, [book.testament, chapterData.verses]);

  useEffect(() => {
    if (book.testament !== "OT") {
      setHebrewByVerse({});
      return;
    }
    const code = OSHB_BOOK_CODES[book.id];
    if (!code) return;
    const controller = new AbortController();
    fetch(`https://raw.githubusercontent.com/openscriptures/morphhb/master/wlc/${code}.xml`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("OSHB source unavailable");
        return response.text();
      })
      .then((xml) => {
        const document = new DOMParser().parseFromString(xml, "application/xml");
        const parsed: Record<number, OriginalWord[]> = {};
        const verses = Array.from(document.getElementsByTagNameNS("*", "verse"));
        for (const verseNode of verses) {
          const osisId = verseNode.getAttribute("osisID") ?? "";
          const match = osisId.match(/\.(\d+)\.(\d+)$/);
          if (!match || Number(match[1]) !== chapter) continue;
          const verseNumber = Number(match[2]);
          const words = Array.from(verseNode.getElementsByTagNameNS("*", "w")).map((node) => ({
            text: (node.textContent ?? "").trim().replace(/\//g, ""),
            lemma: node.getAttribute("lemma") ?? undefined,
            morph: node.getAttribute("morph") ?? undefined,
          })).filter((word) => word.text);
          if (words.length) parsed[verseNumber] = words;
        }
        setHebrewByVerse(parsed);
      })
      .catch((error: unknown) => {
        if (!(error instanceof Error && error.name === "AbortError")) setHebrewByVerse({});
      });
    return () => controller.abort();
  }, [book.id, book.testament, chapter]);

  const activeCols = (["nkrv", "kjv", "lxx"] as TranslationKey[]).filter(
    (k) => settings.visibleColumns[k]
  );

  const gridTemplate = `repeat(${activeCols.length}, minmax(0, 1fr))`;

  const openNoteEditor = (vKey: string) => {
    setEditingNoteKey(vKey);
    setNoteDraft(notes[vKey]?.text ?? "");
  };

  const handleSaveNote = (verseNum: number) => {
    onSaveNote(verseNum, noteDraft);
    setEditingNoteKey(null);
  };

  const renderGreekColumnContent = (entry: VerseEntry) => {
    if (book.testament === "OT") {
      if (!entry.lxx) {
        return (
          <p className="missing-verse-text">
            칠십인경(LXX) 데이터가 아직 연결되지 않았습니다. 상단 &lsquo;본문·출처&rsquo;에서 가져올 수 있습니다.
          </p>
        );
      }
      return (
        <>
          <p className="text-lxx">{entry.lxx}</p>
          {settings.showLxxTranslit && (
            <p className="lxx-translit">{transliterateGreek(entry.lxx)}</p>
          )}
          {settings.showLxxBrenton && entry.lxxBrenton && (
            <p className="lxx-brenton">{entry.lxxBrenton}</p>
          )}
          {entry.lxxNote && <span className="lxx-verse-tag">{entry.lxxNote}</span>}
        </>
      );
    }

    // New Testament handling
    if (settings.showGntInNt && entry.gnt) {
      return (
        <>
          <p className="text-lxx">{entry.gnt}</p>
          {settings.showLxxTranslit && (
            <p className="lxx-translit">{transliterateGreek(entry.gnt)}</p>
          )}
          <span className="lxx-verse-tag">신약 헬라어 원문 (GNT)</span>
        </>
      );
    }

    return (
      <p className="missing-verse-text">
        칠십인경(LXX)은 구약성경의 헬라어 역본이므로 신약 본문에는 포함되지 않습니다.
      </p>
    );
  };

  const renderKoreanWithGreekAnnotations = (text: string, terms: GreekKoreanTerm[], highlightClass: string) => {
    const pattern = new RegExp(`(${terms.map((term) => term.korean).sort((a, b) => b.length - a.length).join("|")})`, "g");
    return text.split(pattern).map((part, index) => {
      const term = terms.find((item) => item.korean === part);
      if (!term) return <span key={index} className={highlightClass}>{part}</span>;
      // Apply the highlight to Korean text only; keep the Greek annotation unhighlighted.
      return <React.Fragment key={index}>
        <span className={highlightClass}>{part}</span>{" "}
        <span className="greek-inline-original" title={term.greek}>{term.transliteration} · {term.verseForm ?? term.greek}</span>
      </React.Fragment>;
    });
  };

  const renderCellBody = (col: TranslationKey, entry: VerseEntry, highlight?: StudyHighlight) => {
    if (col === "nkrv") {
      const greekTerms = book.testament === "NT" ? (greekTermsByVerse.get(entry.verse) ?? []) : [];
      const highlightClass = highlight ? `verse-text-highlight hl-text-${highlight.color}` : "";
      return entry.nkrv ? (
        <p className="text-nkrv">
          {book.testament === "NT" && originalMode !== "off" && greekTerms.length
            ? renderKoreanWithGreekAnnotations(entry.nkrv, greekTerms, highlightClass)
            : <span className={highlightClass}>{entry.nkrv}</span>}
        </p>
      ) : (
        <p className="missing-verse-text">
          개역한글 본문이 아직 로드되지 않았습니다. &lsquo;본문·출처&rsquo;에서 JSON/텍스트를 가져오세요.
        </p>
      );
    }

    if (col === "kjv") {
      return entry.kjv ? (
        <p className="text-kjv">{entry.kjv}</p>
      ) : (
        <p className="missing-verse-text">KJV text not loaded for this verse yet.</p>
      );
    }

    return renderGreekColumnContent(entry);
  };

  const colMeta: Record<TranslationKey, { title: string; subtitle: string }> = {
    nkrv: { title: "개역한글 (KRV)", subtitle: "한국어 성경" },
    kjv: { title: "King James Version (KJV)", subtitle: "1769 Public Domain" },
    lxx:
      book.testament === "OT"
        ? { title: "칠십인경 (Septuagint · LXX)", subtitle: "Koine Greek OT" }
        : {
            title: settings.showGntInNt
              ? "헬라어 신약 (GNT 대조)"
              : "칠십인경 (LXX · 구약 전용)",
            subtitle: "New Testament",
          },
  };

  return (
    <main className="reader-container">
      <section className="chapter-header">
        <div className="chapter-title-block">
          <h1>
            {book.koName} {chapter}장
          </h1>
          <div className="chapter-subtitle-row">
            <span>
              {book.enName} {chapter}
            </span>
            <span>·</span>
            <span className="chapter-greek-title">
              {book.greekName} ({book.greekTranslit})
            </span>
            {chapterData.lxxChapterNote && (
              <span className="scholar-badge">{chapterData.lxxChapterNote}</span>
            )}
          </div>
        </div>
        <div className="original-language-toolbar" aria-label="원어 표시 설정">
          <span className="original-language-label">원어</span>
          {book.testament === "NT" ? (
            <button
              type="button"
              className={originalMode !== "off" ? "active" : ""}
              aria-pressed={originalMode !== "off"}
              onClick={() => setOriginalMode((current) => current === "off" ? "inline" : "off")}
            >
              헬라어 표시 · {originalMode !== "off" ? "ON" : "OFF"}
            </button>
          ) : (
            <>
              <button type="button" className={originalMode === "off" ? "active" : ""} onClick={() => { setOriginalMode("off"); setSelectedOriginalWord(null); }}>숨김</button>
              <button type="button" className={originalMode === "tap" ? "active" : ""} onClick={() => setOriginalMode("tap")}>원문 보기</button>
              <button type="button" className={originalMode === "inline" ? "active" : ""} onClick={() => setOriginalMode("inline")}>전체 병기</button>
            </>
          )}
        </div>
      </section>

      {chapterData.verses.length === 0 ? (
        <div className="empty-chapter-card">
          <h2>
            {book.koName} {chapter}장 본문이 아직 비어 있습니다
          </h2>
          <p>
            이 장의 본문 데이터를 찾지 못했습니다. 원본 데이터의 장·절 체계 차이 또는 네트워크 연결 상태를 확인해 주세요.
            개인적으로 보유한 본문 파일이 있다면 아래에서 추가로 가져올 수 있습니다.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "10px", flexWrap: "wrap" }}>
            <button type="button" className="primary-btn" onClick={onOpenDataModal}>
              <UploadIcon size={15} />
              <span>본문 데이터 가져오기 (JSON / 텍스트)</span>
            </button>
            <button
              type="button"
              className="secondary-btn"
              onClick={() => onJumpTo("PSA", 23)}
            >
              <span>시편 23편 샘플 보기</span>
            </button>
          </div>
        </div>
      ) : (
        <>
          {settings.viewMode === "parallel" && (
            <div
              className="parallel-grid-header"
              style={{ gridTemplateColumns: gridTemplate }}
            >
              {activeCols.map((col) => (
                <div key={col} className="col-header-cell">
                  <span className="col-header-title">{colMeta[col].title}</span>
                  <span className="col-header-meta">{colMeta[col].subtitle}</span>
                </div>
              ))}
            </div>
          )}

          <div
            className="verses-list"
            style={{ fontSize: `${settings.fontSize}px` }}
          >
            {chapterData.verses.map((entry) => {
              const vKey = `${book.id}:${chapter}:${entry.verse}`;
              const isSelected = selectedVerse === entry.verse;
              const highlight = highlights[vKey];
              const note = notes[vKey];
              const bookmark = bookmarks[vKey];

              const rowClasses = [
                "verse-row",
                isSelected ? "selected" : "",
              ]
                .filter(Boolean)
                .join(" ");

              return (
                <article
                  key={vKey}
                  id={`verse-${entry.verse}`}
                  className={rowClasses}
                  onClick={() =>
                    onSelectVerse(isSelected ? null : entry.verse)
                  }
                >
                  {settings.viewMode === "parallel" ? (
                    <div
                      className="parallel-cells"
                      style={{ gridTemplateColumns: gridTemplate }}
                    >
                      {activeCols.map((col) => (
                        <div key={col} className="verse-cell">
                          <span className="verse-num">{entry.verse}</span>
                          <div className="verse-body-wrap">
                            {renderCellBody(col, entry, highlight)}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="stacked-cells">
                      {activeCols.map((col) => (
                        <div key={col} className="verse-cell">
                          <span className="verse-num">{entry.verse}</span>
                          <div className="verse-body-wrap">
                            <span className="stacked-label">{colMeta[col].title}</span>
                            {renderCellBody(col, entry, highlight)}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {originalMode !== "off" && book.testament === "OT" && (
                    <div className="original-verse-panel" onClick={(e) => e.stopPropagation()}>
                      {book.testament === "OT" ? (
                        <>
                          {originalMode === "tap" && !showOriginalVerse[entry.verse] ? (
                            <button type="button" className="original-reveal-btn" onClick={() => setShowOriginalVerse((prev) => ({ ...prev, [entry.verse]: true }))}>히브리어 원문 보기</button>
                          ) : (
                            <>
                              <div className="original-verse-heading">히브리어 원문 · OSHB</div>
                              <div className="original-word-list" dir="rtl">
                                {(hebrewByVerse[entry.verse] ?? []).map((word, index) => (
                                  <button key={index} type="button" className={selectedOriginalWord?.verse === entry.verse && selectedOriginalWord.text === word.text ? "original-word selected" : "original-word"} onClick={() => setSelectedOriginalWord({ ...word, verse: entry.verse, language: "히브리어" })}>
                                    {word.text}
                                  </button>
                                ))}
                                {!hebrewByVerse[entry.verse]?.length && <span className="original-loading">히브리어 원문을 불러오는 중이거나 해당 절의 데이터가 없습니다.</span>}
                              </div>
                              {originalMode === "tap" && <button type="button" className="original-reveal-btn" onClick={() => setShowOriginalVerse((prev) => ({ ...prev, [entry.verse]: false }))}>원문 접기</button>}
                            </>
                          )}
                        </>
                      ) : (
                        <>
                          {originalMode === "tap" && !showOriginalVerse[entry.verse] ? (
                            <button type="button" className="original-reveal-btn" onClick={() => setShowOriginalVerse((prev) => ({ ...prev, [entry.verse]: true }))}>헬라어 원문 보기</button>
                          ) : (
                            <>
                              <div className="original-verse-heading">헬라어 원문 · Byzantine GNT</div>
                              <div className="original-word-list" dir="ltr">
                                {(entry.gnt ?? entry.lxx ?? "").split(/(\s+)/).filter(Boolean).map((token, index) => (
                                  /^\s+$/.test(token) ? token : (
                                    <button key={index} type="button" className={selectedOriginalWord?.verse === entry.verse && selectedOriginalWord.text === token ? "original-word selected" : "original-word"} onClick={() => setSelectedOriginalWord({ text: token, verse: entry.verse, language: "헬라어" })}>{token}</button>
                                  )
                                ))}
                                {!(entry.gnt ?? entry.lxx) && <span className="original-loading">이 절의 헬라어 원문 데이터가 아직 없습니다.</span>}
                              </div>
                              {originalMode === "tap" && <button type="button" className="original-reveal-btn" onClick={() => setShowOriginalVerse((prev) => ({ ...prev, [entry.verse]: false }))}>원문 접기</button>}
                            </>
                          )}
                        </>
                      )}
                      {selectedOriginalWord?.verse === entry.verse && (
                        <div className="original-word-detail">
                          <strong>{selectedOriginalWord.language} 단어 분석</strong>
                          <span className="original-detail-word">{selectedOriginalWord.text}</span>
                          {selectedOriginalWord.language === "히브리어" ? (
                            <>
                              <span>어휘 번호: {selectedOriginalWord.lemma ?? "자료 없음"}</span>
                              <span>형태: {morphologyLabel(selectedOriginalWord.morph)}</span>
                            </>
                          ) : (
                            <>
                              <span>음역: {transliterateGreek(selectedOriginalWord.text.replace(/[··,.;:·]/g, ""))}</span>
                              <span>표제어·형태소: 현재 연결된 신약 원문은 형태소 태그를 제공하지 않아 별도 확인이 필요합니다.</span>
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {(bookmark || note) && (
                    <div className="verse-meta-strip">
                      <div className="verse-badges">
                        {bookmark && (
                          <span className="mini-pill">
                            <BookmarkIcon size={12} filled />
                            <span>북마크</span>
                          </span>
                        )}
                        {note && (
                          <span className="mini-pill">
                            <NoteIcon size={12} />
                            <span>{note.text}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {isSelected && (
                    <div
                      className="verse-actions-bar"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="action-btn-group">
                        <button
                          type="button"
                          className="action-btn"
                          onClick={() => onCopyVerse(entry)}
                        >
                          <CopyIcon size={14} />
                          <span>3개 역본 복사</span>
                        </button>

                        <button
                          type="button"
                          className={`action-btn ${bookmark ? "active" : ""}`}
                          onClick={() => onToggleBookmark(entry.verse)}
                        >
                          <BookmarkIcon size={14} filled={Boolean(bookmark)} />
                          <span>{bookmark ? "북마크 해제" : "북마크"}</span>
                        </button>

                        <button
                          type="button"
                          className={`action-btn ${note ? "active" : ""}`}
                          onClick={() => openNoteEditor(vKey)}
                        >
                          <NoteIcon size={14} />
                          <span>{note ? "노트 수정" : "묵상 노트"}</span>
                        </button>
                      </div>

                      <div className="color-dots" aria-label="형광펜 색상">
                        {HIGHLIGHT_COLORS.map((c) => (
                          <button
                            key={c.key}
                            type="button"
                            className={`color-dot-btn ${c.key}`}
                            title={c.label}
                            aria-label={c.label}
                            onClick={() =>
                              onSetHighlight(
                                entry.verse,
                                highlight?.color === c.key ? null : c.key
                              )
                            }
                          />
                        ))}
                        {highlight && (
                          <button
                            type="button"
                            style={{ fontSize: "11px", color: "var(--text-muted)", marginLeft: "4px" }}
                            onClick={() => onSetHighlight(entry.verse, null)}
                          >
                            지우기
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {editingNoteKey === vKey && (
                    <div
                      className="inline-note-box"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <textarea
                        value={noteDraft}
                        onChange={(e) => setNoteDraft(e.target.value)}
                        placeholder={`${book.koName} ${chapter}:${entry.verse} 묵상이나 원어 비교 메모를 기록하세요...`}
                      />
                      <div className="inline-note-footer">
                        <button
                          type="button"
                          className="secondary-btn"
                          onClick={() => setEditingNoteKey(null)}
                        >
                          취소
                        </button>
                        <button
                          type="button"
                          className="primary-btn"
                          onClick={() => handleSaveNote(entry.verse)}
                        >
                          노트 저장
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </>
      )}

      <footer className="attribution-footer">
        <div>
          <strong>출처 및 저작권 표기:</strong> {settings.nkrvAttributionLabel} · KJV (1769 Public Domain) · Septuagint LXX & Brenton (Public Domain) · Open Scriptures Hebrew Bible Project (OSHB, CC BY 4.0)
        </div>
        <button type="button" className="secondary-btn" onClick={onOpenDataModal}>
          본문 추가 가져오기 / 출처 설정
        </button>
      </footer>
    </main>
  );
}
