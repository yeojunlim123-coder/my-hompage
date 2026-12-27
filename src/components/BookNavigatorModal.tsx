"use client";

import React, { useMemo, useState } from "react";
import { CloseIcon } from "@/components/Icons";
import { BIBLE_BOOKS } from "@/data/books";
import { getBuiltinCoverageMap } from "@/data/corpus";
import { resolveChapterData } from "@/lib/bibleMerge";
import { CustomTranslationStore, Testament } from "@/types/bible";

interface BookNavigatorModalProps {
  currentBookId: string;
  currentChapter: number;
  customCorpus: CustomTranslationStore;
  onSelect: (bookId: string, chapter: number, verse?: number) => void;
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
  const [testament, setTestament] = useState<Testament>(initialBook.testament);
  const [activeBookId, setActiveBookId] = useState<string>(initialBook.id);
  const [filterText, setFilterText] = useState("");
  const [expandedChapter, setExpandedChapter] = useState<number>(currentChapter);

  const coverageMap = useMemo(() => {
    const map: Record<string, Set<number>> = {};
    const builtin = getBuiltinCoverageMap();
    for (const [bId, chapters] of Object.entries(builtin)) {
      map[bId] = new Set(chapters);
    }
    for (const tKey of ["nkrv", "kjv", "lxx"] as const) {
      for (const [bId, chapters] of Object.entries(customCorpus[tKey] ?? {})) {
        if (!map[bId]) map[bId] = new Set();
        for (const chStr of Object.keys(chapters)) {
          map[bId].add(Number(chStr));
        }
      }
    }
    return map;
  }, [customCorpus]);

  const filteredBooks = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    return BIBLE_BOOKS.filter((book) => {
      if (book.testament !== testament) return false;
      if (!q) return true;
      return (
        book.koName.toLowerCase().includes(q) ||
        book.koAbbr.toLowerCase().includes(q) ||
        book.enName.toLowerCase().includes(q) ||
        book.greekTranslit.toLowerCase().includes(q) ||
        book.id.toLowerCase().includes(q)
      );
    });
  }, [testament, filterText]);

  const activeBook =
    BIBLE_BOOKS.find((b) => b.id === activeBookId) ?? filteredBooks[0] ?? initialBook;
  const activeBookChapters = coverageMap[activeBook.id] ?? new Set<number>();

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="성경 책 및 장 선택">
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>성경 66권 · 장 이동</h2>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="닫기">
            <CloseIcon />
          </button>
        </div>

        <div className="modal-body">
          <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
            <div className="segmented-control">
              <button
                type="button"
                className={`segmented-btn ${testament === "OT" ? "active" : ""}`}
                onClick={() => setTestament("OT")}
              >
                구약 39권 (LXX 포함)
              </button>
              <button
                type="button"
                className={`segmented-btn ${testament === "NT" ? "active" : ""}`}
                onClick={() => setTestament("NT")}
              >
                신약 27권 (GNT 참고)
              </button>
            </div>

            <input
              type="text"
              className="search-input"
              style={{ flex: 1, minWidth: "200px", padding: "7px 12px" }}
              placeholder="책 이름 검색 (예: 창세기, Genesis, 시편, 요한)..."
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
            />
          </div>

          <div className="book-grid">
            {filteredBooks.map((book) => {
              const hasAny = (coverageMap[book.id]?.size ?? 0) > 0;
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
                녹색 점 표시: 본문 바로 보기 가능
              </span>
            </div>

            <div className="chapter-grid">
              {Array.from({ length: activeBook.chapters }, (_, i) => i + 1).map((ch) => {
                const isCurrent = activeBook.id === currentBookId && ch === currentChapter;
                const hasData = activeBookChapters.has(ch);
                const chapterVerses = resolveChapterData(activeBook.id, ch, customCorpus).verses;
                const isExpanded = expandedChapter === ch;
                return (
                  <div key={ch} className="chapter-picker-item">
                    <button
                      type="button"
                      className={`chapter-cell-btn ${hasData ? "has-data" : ""} ${isCurrent ? "current" : ""} ${isExpanded ? "expanded" : ""}`}
                      aria-expanded={isExpanded}
                      onClick={() => setExpandedChapter(isExpanded ? 0 : ch)}
                    >
                      {ch}
                    </button>
                    {isExpanded && (
                      <div className="verse-picker-panel">
                        <div className="verse-picker-title">{activeBook.koName} {ch}장 · 절 선택</div>
                        {chapterVerses.length > 0 ? (
                          <div className="verse-picker-grid">
                            {chapterVerses.map((entry) => (
                              <button key={entry.verse} type="button" className="verse-picker-btn" onClick={() => { onSelect(activeBook.id, ch, entry.verse); onClose(); }}>
                                {entry.verse}
                              </button>
                            ))}
                          </div>
                        ) : <p className="verse-picker-empty">이 장의 절 데이터가 아직 없습니다.</p>}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
