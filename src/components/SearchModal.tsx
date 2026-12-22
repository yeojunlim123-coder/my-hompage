"use client";

import React, { useMemo, useState } from "react";
import { CloseIcon } from "@/components/Icons";
import { getBookById } from "@/data/books";
import { searchVerses } from "@/lib/bibleMerge";
import { CustomTranslationStore } from "@/types/bible";

interface SearchModalProps {
  customCorpus: CustomTranslationStore;
  onJumpToVerse: (bookId: string, chapter: number, verse: number) => void;
  onClose: () => void;
}

const SUGGESTED_QUERIES = ["목자", "빛", "shepherd", "logos", "θεὸς", "παρθένος"];

export default function SearchModal({
  customCorpus,
  onJumpToVerse,
  onClose,
}: SearchModalProps) {
  const [query, setQuery] = useState("");

  const results = useMemo(
    () => searchVerses(query, customCorpus, 50),
    [query, customCorpus]
  );

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="성경 본문 검색">
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>다국어 성경 통합 검색 (개역개정 · KJV · 헬라어/음역)</h2>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="닫기">
            <CloseIcon />
          </button>
        </div>

        <div className="modal-body">
          <input
            type="text"
            className="search-input"
            autoFocus
            placeholder="검색어를 입력하세요 (예: 목자, shepherd, θεος, logos, παρθένος)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <div style={{ marginTop: "10px", display: "flex", gap: "6px", flexWrap: "wrap", alignItems: "center" }}>
            <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>추천 검색어:</span>
            {SUGGESTED_QUERIES.map((q) => (
              <button
                key={q}
                type="button"
                className="quick-chip"
                onClick={() => setQuery(q)}
              >
                {q}
              </button>
            ))}
          </div>

          <div style={{ marginTop: "18px", display: "flex", flexDirection: "column", gap: "10px" }}>
            {!query.trim() ? (
              <div className="info-callout">
                한글(개역개정), 영어(KJV / Brenton LXX), 헬라어 원문(악센트 생략 검색 가능), 또는 헬라어 로마자 음역(예: <code>logos</code>, <code>poimainei</code>)으로 검색할 수 있습니다.
              </div>
            ) : results.length === 0 ? (
              <div className="info-callout">
                &ldquo;{query}&rdquo;에 해당하는 구절을 현재 로드된 본문에서 찾지 못했습니다.
              </div>
            ) : (
              results.map((hit) => {
                const book = getBookById(hit.bookId);
                return (
                  <button
                    key={`${hit.bookId}:${hit.chapter}:${hit.verse}`}
                    type="button"
                    className="book-card"
                    style={{ width: "100%" }}
                    onClick={() => {
                      onJumpToVerse(hit.bookId, hit.chapter, hit.verse);
                      onClose();
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                      <strong style={{ fontSize: "14px", color: "var(--accent-primary)" }}>
                        {book?.koName ?? hit.bookId} {hit.chapter}:{hit.verse} ({book?.enName})
                      </strong>
                      <span style={{ fontSize: "11.5px", color: "var(--text-muted)" }}>
                        일치: {hit.matchedIn.map((m) => m.toUpperCase()).join(", ")}
                      </span>
                    </div>
                    {hit.entry.nkrv && (
                      <p style={{ fontSize: "13.5px", lineHeight: 1.55, marginBottom: "4px" }}>
                        {hit.entry.nkrv}
                      </p>
                    )}
                    {hit.entry.kjv && (
                      <p style={{ fontSize: "12.5px", color: "var(--text-secondary)", fontFamily: "var(--en-scripture)" }}>
                        {hit.entry.kjv}
                      </p>
                    )}
                    {(hit.entry.lxx || hit.entry.gnt) && (
                      <p style={{ fontSize: "12.5px", color: "var(--accent-warm)", fontFamily: "var(--grk-scripture)", marginTop: "3px" }}>
                        {hit.entry.lxx ?? hit.entry.gnt}
                      </p>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
