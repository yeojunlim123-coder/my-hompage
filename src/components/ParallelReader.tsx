"use client";

import React, { useState } from "react";
import {
  BookmarkIcon,
  CopyIcon,
  NoteIcon,
  UploadIcon,
} from "@/components/Icons";
import { BUILTIN_CHAPTERS } from "@/data/corpus";
import { getBookById } from "@/data/books";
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

const HIGHLIGHT_COLORS: { key: HighlightColor; label: string }[] = [
  { key: "gold", label: "금색 하이라이트" },
  { key: "sage", label: "세이지 하이라이트" },
  { key: "sky", label: "하늘 하이라이트" },
  { key: "rose", label: "로즈 하이라이트" },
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

  const renderCellBody = (col: TranslationKey, entry: VerseEntry) => {
    if (col === "nkrv") {
      return entry.nkrv ? (
        <p className="text-nkrv">{entry.nkrv}</p>
      ) : (
        <p className="missing-verse-text">
          개역개정 본문이 아직 로드되지 않았습니다. &lsquo;본문·출처&rsquo;에서 JSON/텍스트를 가져오세요.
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
    nkrv: { title: "개역개정 (NKRV)", subtitle: "한국어 성경" },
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

        <div className="quick-jump-chips" aria-label="기본 수록 본문 바로가기">
          {BUILTIN_CHAPTERS.map((ch) => {
            const meta = getBookById(ch.bookId);
            const isCurrent = ch.bookId === book.id && ch.chapter === chapter;
            return (
              <button
                key={`${ch.bookId}-${ch.chapter}`}
                type="button"
                className={`quick-chip ${isCurrent ? "current" : ""}`}
                onClick={() => onJumpTo(ch.bookId, ch.chapter)}
              >
                {meta?.koAbbr ?? ch.bookId} {ch.chapter}장
              </button>
            );
          })}
        </div>
      </section>

      {chapterData.verses.length === 0 ? (
        <div className="empty-chapter-card">
          <h2>
            {book.koName} {chapter}장 본문이 아직 비어 있습니다
          </h2>
          <p>
            현재 앱에는 저작권 보호 준수를 위해 대표 샘플 장(창 1장, 시 1편, 시 23편, 사 7장·53장, 요 1장)이 내장되어 있습니다.
            보유하신 성경 JSON/TSV 또는 텍스트 파일을 가져오시면 {book.koName} {chapter}장을 포함한 전체 66권을 3단 병렬로 바로 보실 수 있습니다.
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
                highlight ? `hl-${highlight.color}` : "",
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
                            {renderCellBody(col, entry)}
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
                            {renderCellBody(col, entry)}
                          </div>
                        </div>
                      ))}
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
          <strong>출처 및 저작권 표기:</strong> {settings.nkrvAttributionLabel} · KJV (1769 Public Domain) · Septuagint LXX & Brenton (Public Domain)
        </div>
        <button type="button" className="secondary-btn" onClick={onOpenDataModal}>
          본문 추가 가져오기 / 출처 설정
        </button>
      </footer>
    </main>
  );
}
