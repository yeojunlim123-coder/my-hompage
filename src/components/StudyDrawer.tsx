"use client";

import React, { useState } from "react";
import { CloseIcon } from "@/components/Icons";
import { getBookById } from "@/data/books";
import { StudyBookmark, StudyHighlight, StudyNote } from "@/types/bible";

interface StudyDrawerProps {
  bookmarks: Record<string, StudyBookmark>;
  highlights: Record<string, StudyHighlight>;
  notes: Record<string, StudyNote>;
  onJumpToVerse: (bookId: string, chapter: number, verse: number) => void;
  onRemoveBookmark: (key: string) => void;
  onRemoveHighlight: (key: string) => void;
  onRemoveNote: (key: string) => void;
  onClose: () => void;
}

export default function StudyDrawer({
  bookmarks,
  highlights,
  notes,
  onJumpToVerse,
  onRemoveBookmark,
  onRemoveHighlight,
  onRemoveNote,
  onClose,
}: StudyDrawerProps) {
  const [tab, setTab] = useState<"notes" | "bookmarks" | "highlights">("notes");

  const noteList = Object.values(notes).sort((a, b) =>
    b.updatedAt.localeCompare(a.updatedAt)
  );
  const bookmarkList = Object.values(bookmarks).sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
  const highlightList = Object.values(highlights).sort((a, b) =>
    b.updatedAt.localeCompare(a.updatedAt)
  );

  const exportMarkdown = () => {
    const lines: string[] = ["# 성경 묵상 노트 & 북마크", ""];
    if (noteList.length > 0) {
      lines.push("## 묵상 노트");
      for (const n of noteList) {
        const b = getBookById(n.bookId);
        lines.push(`- **${b?.koName ?? n.bookId} ${n.chapter}:${n.verse}**: ${n.text}`);
      }
      lines.push("");
    }
    if (bookmarkList.length > 0) {
      lines.push("## 북마크");
      for (const bm of bookmarkList) {
        const b = getBookById(bm.bookId);
        lines.push(`- ${b?.koName ?? bm.bookId} ${bm.chapter}:${bm.verse}`);
      }
      lines.push("");
    }
    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "bible-study-notes.md";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="drawer-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="연구 노트 및 북마크">
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>내 연구노트 · 북마크</h2>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="닫기">
            <CloseIcon />
          </button>
        </div>

        <div className="modal-body">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "14px" }}>
            <div className="segmented-control">
              <button
                type="button"
                className={`segmented-btn ${tab === "notes" ? "active" : ""}`}
                onClick={() => setTab("notes")}
              >
                노트 ({noteList.length})
              </button>
              <button
                type="button"
                className={`segmented-btn ${tab === "bookmarks" ? "active" : ""}`}
                onClick={() => setTab("bookmarks")}
              >
                북마크 ({bookmarkList.length})
              </button>
              <button
                type="button"
                className={`segmented-btn ${tab === "highlights" ? "active" : ""}`}
                onClick={() => setTab("highlights")}
              >
                형광펜 ({highlightList.length})
              </button>
            </div>

            {(noteList.length > 0 || bookmarkList.length > 0) && (
              <button type="button" className="secondary-btn" onClick={exportMarkdown}>
                MD 내보내기
              </button>
            )}
          </div>

          {tab === "notes" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {noteList.length === 0 ? (
                <div className="info-callout">
                  아직 저장된 묵상 노트가 없습니다. 본문 구절을 클릭한 뒤 &lsquo;묵상 노트&rsquo;를 눌러 원어 비교 메모를 남겨 보세요.
                </div>
              ) : (
                noteList.map((n) => {
                  const b = getBookById(n.bookId);
                  return (
                    <div key={n.key} className="book-card" style={{ width: "100%" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                        <button
                          type="button"
                          style={{ fontWeight: 700, fontSize: "13.5px", color: "var(--accent-primary)" }}
                          onClick={() => {
                            onJumpToVerse(n.bookId, n.chapter, n.verse);
                            onClose();
                          }}
                        >
                          {b?.koName ?? n.bookId} {n.chapter}:{n.verse} 이동 →
                        </button>
                        <button
                          type="button"
                          style={{ fontSize: "11.5px", color: "var(--text-muted)" }}
                          onClick={() => onRemoveNote(n.key)}
                        >
                          삭제
                        </button>
                      </div>
                      <p style={{ fontSize: "13.5px", lineHeight: 1.6, whiteSpace: "pre-wrap" }}>{n.text}</p>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {tab === "bookmarks" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {bookmarkList.length === 0 ? (
                <div className="info-callout">저장된 북마크가 없습니다.</div>
              ) : (
                bookmarkList.map((bm) => {
                  const b = getBookById(bm.bookId);
                  return (
                    <div key={bm.key} className="book-card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <button
                        type="button"
                        style={{ fontWeight: 600, fontSize: "14px", color: "var(--accent-primary)" }}
                        onClick={() => {
                          onJumpToVerse(bm.bookId, bm.chapter, bm.verse);
                          onClose();
                        }}
                      >
                        {b?.koName ?? bm.bookId} {bm.chapter}:{bm.verse} ({b?.enName})
                      </button>
                      <button
                        type="button"
                        style={{ fontSize: "12px", color: "var(--text-muted)" }}
                        onClick={() => onRemoveBookmark(bm.key)}
                      >
                        해제
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {tab === "highlights" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {highlightList.length === 0 ? (
                <div className="info-callout">표시한 형광펜 구절이 없습니다.</div>
              ) : (
                highlightList.map((hl) => {
                  const b = getBookById(hl.bookId);
                  return (
                    <div
                      key={hl.key}
                      className={`book-card hl-${hl.color}`}
                      style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
                    >
                      <button
                        type="button"
                        style={{ fontWeight: 600, fontSize: "14px" }}
                        onClick={() => {
                          onJumpToVerse(hl.bookId, hl.chapter, hl.verse);
                          onClose();
                        }}
                      >
                        {b?.koName ?? hl.bookId} {hl.chapter}:{hl.verse}
                      </button>
                      <button
                        type="button"
                        style={{ fontSize: "12px", color: "var(--text-muted)" }}
                        onClick={() => onRemoveHighlight(hl.key)}
                      >
                        지우기
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
