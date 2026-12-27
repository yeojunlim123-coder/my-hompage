"use client";

import React, { useMemo, useState } from "react";
import { CloseIcon } from "@/components/Icons";
import { BIBLE_BOOKS } from "@/data/books";
import { getBuiltinCoverageMap } from "@/data/corpus";
import { CustomTranslationStore, Testament } from "@/types/bible";

type NavigatorTab = Testament | "AP";

interface ApocryphaBook {
  id: string;
  koName: string;
  enName: string;
  greekName: string;
  chapters: number;
}

// Brenton 1851 판본의 목차에서 확인되는 외경 및 추가 본문.
// 정경 66권의 책 목록/번호에는 섞지 않는다.
const APOCRYPHA_BOOKS: ApocryphaBook[] = [
  { id: "TOB", koName: "토빗서", enName: "Tobit", greekName: "Τωβίτ", chapters: 14 },
  { id: "JDT", koName: "유딧서", enName: "Judith", greekName: "Ἰουδίθ", chapters: 16 },
  { id: "EST-ADD", koName: "에스더 헬라어 추가 부분", enName: "Greek Additions to Esther", greekName: "Ἐσθήρ", chapters: 6 },
  { id: "WIS", koName: "솔로몬의 지혜서", enName: "Wisdom of Solomon", greekName: "Σοφία Σαλωμῶνος", chapters: 19 },
  { id: "SIR", koName: "집회서", enName: "Sirach", greekName: "Σοφία Ἰησοῦ Σειράχ", chapters: 51 },
  { id: "BAR", koName: "바룩서", enName: "Baruch", greekName: "Βαρούχ", chapters: 5 },
  { id: "EPJER", koName: "예레미야의 편지", enName: "Epistle of Jeremy", greekName: "Ἐπιστολὴ Ἱερεμίου", chapters: 1 },
  { id: "DAN-ADD", koName: "다니엘 헬라어 추가 부분", enName: "Greek Additions to Daniel", greekName: "Δανιήλ", chapters: 3 },
  { id: "SUS", koName: "수산나", enName: "Susanna", greekName: "Σωσάννα", chapters: 1 },
  { id: "BEL", koName: "벨과 용", enName: "Bel and the Dragon", greekName: "Βήλ καὶ Δράκων", chapters: 1 },
  { id: "1MA", koName: "마카베오상", enName: "1 Maccabees", greekName: "Μακκαβαίων Αʹ", chapters: 16 },
  { id: "2MA", koName: "마카베오하", enName: "2 Maccabees", greekName: "Μακκαβαίων Βʹ", chapters: 15 },
  { id: "1ES", koName: "에스드라상", enName: "1 Esdras", greekName: "Ἔσδρας Αʹ", chapters: 9 },
  { id: "MAN", koName: "므낫세의 기도", enName: "Prayer of Manasses", greekName: "Προσευχὴ Μανασσῆ", chapters: 1 },
  { id: "3MA", koName: "마카베오삼", enName: "3 Maccabees", greekName: "Μακκαβαίων Γʹ", chapters: 7 },
  { id: "4MA", koName: "마카베오사", enName: "4 Maccabees", greekName: "Μακκαβαίων Δʹ", chapters: 18 },
];

interface BookNavigatorModalProps {
  currentBookId: string;
  currentChapter: number;
  customCorpus: CustomTranslationStore;
  onSelect: (bookId: string, chapter: number) => void;
  onClose: () => void;
}

export default function BookNavigatorModal({
  currentBookId,
  currentChapter,
  customCorpus,
  onSelect,
  onClose,
}: BookNavigatorModalProps) {
  const initialBook = BIBLE_BOOKS.find((b) => b.id === currentBookId) ?? BIBLE_BOOKS[18];
  const [tab, setTab] = useState<NavigatorTab>(initialBook.testament);
  const [activeBookId, setActiveBookId] = useState<string>(initialBook.id);
  const [filterText, setFilterText] = useState("");

  const coverageMap = useMemo(() => {
    const map: Record<string, Set<number>> = {};
    const builtin = getBuiltinCoverageMap();
    for (const [bId, chapters] of Object.entries(builtin)) map[bId] = new Set(chapters);
    for (const tKey of ["nkrv", "kjv", "lxx"] as const) {
      for (const [bId, chapters] of Object.entries(customCorpus[tKey] ?? {})) {
        if (!map[bId]) map[bId] = new Set();
        for (const chStr of Object.keys(chapters)) map[bId].add(Number(chStr));
      }
    }
    return map;
  }, [customCorpus]);

  const filteredBooks = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    if (tab === "AP") {
      return APOCRYPHA_BOOKS.filter((book) =>
        !q || [book.koName, book.enName, book.id, book.greekName].some((v) => v.toLowerCase().includes(q))
      );
    }
    return BIBLE_BOOKS.filter((book) => {
      if (book.testament !== tab) return false;
      if (!q) return true;
      return [book.koName, book.koAbbr, book.enName, book.greekTranslit, book.id]
        .some((v) => v.toLowerCase().includes(q));
    });
  }, [tab, filterText]);

  const activeBook = tab === "AP"
    ? APOCRYPHA_BOOKS.find((b) => b.id === activeBookId) ?? filteredBooks[0] ?? APOCRYPHA_BOOKS[0]
    : BIBLE_BOOKS.find((b) => b.id === activeBookId && b.testament === tab) ?? filteredBooks[0] ?? initialBook;
  const activeBookChapters = coverageMap[activeBook.id] ?? new Set<number>();
  const isApocrypha = tab === "AP";

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="성경 책 및 장 선택">
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>성경 66권 · 외경 · 장 이동</h2>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="닫기">
            <CloseIcon />
          </button>
        </div>

        <div className="modal-body">
          <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
            <div className="segmented-control">
              <button type="button" className={`segmented-btn ${tab === "OT" ? "active" : ""}`} onClick={() => { setTab("OT"); setActiveBookId(BIBLE_BOOKS[0].id); }}>
                구약 39권
              </button>
              <button type="button" className={`segmented-btn ${tab === "NT" ? "active" : ""}`} onClick={() => { setTab("NT"); setActiveBookId(BIBLE_BOOKS.find((b) => b.testament === "NT")!.id); }}>
                신약 27권
              </button>
              <button type="button" className={`segmented-btn ${tab === "AP" ? "active" : ""}`} onClick={() => { setTab("AP"); setActiveBookId(APOCRYPHA_BOOKS[0].id); }}>
                외경
              </button>
            </div>

            <input
              type="text"
              className="search-input"
              style={{ flex: 1, minWidth: "200px", padding: "7px 12px" }}
              placeholder="책 이름 검색 (예: 창세기, Genesis, 지혜서)..."
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
            />
          </div>

          <div className="book-grid">
            {filteredBooks.map((book) => {
              const hasAny = !isApocrypha && (coverageMap[book.id]?.size ?? 0) > 0;
              return (
                <button
                  key={book.id}
                  type="button"
                  className={`book-card ${activeBook.id === book.id ? "selected" : ""}`}
                  onClick={() => setActiveBookId(book.id)}
                >
                  <div className="book-card-top">
                    <span className="book-card-ko">{book.koName}</span>
                    {hasAny && <span className="book-card-dot" title="본문 데이터 수록됨" />}
                  </div>
                  <div className="book-card-sub">
                    <span>{book.enName}</span>
                    <span>{book.chapters}장</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div style={{ marginTop: "22px", paddingTop: "16px", borderTop: "1px solid var(--border-subtle)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "8px" }}>
              <div>
                <strong style={{ fontSize: "15px" }}>{activeBook.koName}</strong>{" "}
                <span style={{ fontSize: "13px", color: "var(--text-muted)" }}>
                  ({activeBook.enName} · {activeBook.greekName})
                </span>
              </div>
              <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                {isApocrypha ? "외경 본문 데이터는 별도 연결이 필요합니다." : "녹색 점 표시: 본문 바로 보기 가능"}
              </span>
            </div>

            <div className="chapter-grid">
              {Array.from({ length: activeBook.chapters }, (_, i) => i + 1).map((ch) => {
                const isCurrent = activeBook.id === currentBookId && ch === currentChapter;
                const hasData = activeBookChapters.has(ch);
                return (
                  <button
                    key={ch}
                    type="button"
                    disabled={isApocrypha || !hasData}
                    className={`chapter-cell-btn ${hasData ? "has-data" : ""} ${isCurrent ? "current" : ""}`}
                    onClick={() => {
                      if (isApocrypha || !hasData) return;
                      onSelect(activeBook.id, ch);
                      onClose();
                    }}
                    title={isApocrypha ? "외경 본문 데이터 연결 후 이용할 수 있습니다." : hasData ? "본문 열기" : "본문 데이터 없음"}
                  >
                    {ch}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
