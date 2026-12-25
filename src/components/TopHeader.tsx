"use client";

import React from "react";
import {
  BookOpenIcon,
  BookmarkIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ColumnsIcon,
  DatabaseIcon,
  RowsIcon,
  SearchIcon,
} from "@/components/Icons";
import {
  BookMeta,
  ReaderSettings,
  ThemeMode,
  TranslationKey,
} from "@/types/bible";

interface TopHeaderProps {
  currentBook: BookMeta;
  currentChapter: number;
  settings: ReaderSettings;
  studyCount: number;
  onPrevChapter: () => void;
  onNextChapter: () => void;
  canPrev: boolean;
  canNext: boolean;
  onOpenNavigator: () => void;
  onOpenSearch: () => void;
  onOpenStudyDrawer: () => void;
  onOpenDataModal: () => void;
  onOpenGreekLexicon: () => void;
  onOpenHebrewLexicon: () => void;
  onUpdateSettings: (patch: Partial<ReaderSettings>) => void;
}

const TRANSLATION_LABELS: { key: TranslationKey; label: string }[] = [
  { key: "nkrv", label: "개역한글" },
  { key: "kjv", label: "KJV" },
  { key: "lxx", label: "칠십인경 (LXX)" },
];

const THEME_LABELS: { key: ThemeMode; label: string }[] = [
  { key: "paper", label: "미색" },
  { key: "sepia", label: "세피아" },
  { key: "night", label: "야간" },
];

export default function TopHeader({
  currentBook,
  currentChapter,
  settings,
  studyCount,
  onPrevChapter,
  onNextChapter,
  canPrev,
  canNext,
  onOpenNavigator,
  onOpenSearch,
  onOpenStudyDrawer,
  onOpenDataModal,
  onOpenGreekLexicon,
  onOpenHebrewLexicon,
  onUpdateSettings,
}: TopHeaderProps) {
  const toggleColumn = (key: TranslationKey) => {
    const activeCount = Object.values(settings.visibleColumns).filter(Boolean).length;
    if (settings.visibleColumns[key] && activeCount <= 1) {
      return; // Keep at least one translation visible
    }
    onUpdateSettings({
      visibleColumns: {
        ...settings.visibleColumns,
        [key]: !settings.visibleColumns[key],
      },
    });
  };

  return (
    <>
      <header className="top-header">
        <div className="top-header-inner">
          <div className="brand-group">
            <div className="brand-mark">
              <div className="brand-emblem" aria-hidden="true">
                Οʹ
              </div>
              <div className="brand-title-wrap">
                <span className="brand-title">삼중 대조 성경</span>
                <span className="brand-subtitle">개역한글 · KJV · 칠십인경</span>
              </div>
            </div>

            <div className="nav-pill-group" role="navigation" aria-label="성경 장 이동">
              <button
                type="button"
                className="nav-arrow-btn"
                onClick={onPrevChapter}
                disabled={!canPrev}
                aria-label="이전 장"
                title="이전 장"
              >
                <ChevronLeftIcon size={16} />
              </button>

              <button
                type="button"
                id="open-book-navigator"
                className="book-picker-btn"
                onClick={onOpenNavigator}
                title="성경 책 및 장 선택"
              >
                <BookOpenIcon size={15} />
                <span>
                  {currentBook.koName} {currentChapter}장
                </span>
                <span className="book-picker-greek">{currentBook.greekName}</span>
              </button>

              <button
                type="button"
                className="nav-arrow-btn"
                onClick={onNextChapter}
                disabled={!canNext}
                aria-label="다음 장"
                title="다음 장"
              >
                <ChevronRightIcon size={16} />
              </button>
            </div>
          </div>

          <div className="toolbar-actions">
            <div className="segmented-control" role="group" aria-label="보기 방식">
              <button
                type="button"
                id="view-mode-parallel"
                className={`segmented-btn ${settings.viewMode === "parallel" ? "active" : ""}`}
                onClick={() => onUpdateSettings({ viewMode: "parallel" })}
              >
                <ColumnsIcon size={14} />
                <span>3단 병렬</span>
              </button>
              <button
                type="button"
                id="view-mode-stacked"
                className={`segmented-btn ${settings.viewMode === "stacked" ? "active" : ""}`}
                onClick={() => onUpdateSettings({ viewMode: "stacked" })}
              >
                <RowsIcon size={14} />
                <span>구절 대조</span>
              </button>
            </div>

            <div className="segmented-control" role="group" aria-label="테마 선택">
              {THEME_LABELS.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  className={`segmented-btn ${settings.theme === t.key ? "active" : ""}`}
                  onClick={() => onUpdateSettings({ theme: t.key })}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              id="open-search-modal"
              className="icon-btn"
              onClick={onOpenSearch}
              title="본문 검색 (한글 · 영어 · 헬라어)"
            >
              <SearchIcon size={15} />
              <span>검색</span>
            </button>

            <button
              type="button"
              id="open-study-drawer"
              className="icon-btn"
              onClick={onOpenStudyDrawer}
              title="북마크, 하이라이트, 묵상 노트"
            >
              <BookmarkIcon size={15} />
              <span>연구노트</span>
              {studyCount > 0 && <span className="badge-count">{studyCount}</span>}
            </button>

            <button
              type="button"
              id="open-greek-lexicon"
              className="icon-btn"
              onClick={onOpenGreekLexicon}
              title="코이네 헬라어 인간론 어휘사전"
            >
              <span>헬라어 어휘사전</span>
            </button>

            <button
              type="button"
              id="open-hebrew-lexicon"
              className="icon-btn"
              onClick={onOpenHebrewLexicon}
              title="성서 히브리어 과별 어휘사전"
            >
              <span>히브리어 어휘사전</span>
            </button>

            <button
              type="button"
              id="open-data-modal"
              className="icon-btn"
              onClick={onOpenDataModal}
              title="역본 데이터 가져오기 및 출처 안내"
            >
              <DatabaseIcon size={15} />
              <span>본문·출처</span>
            </button>
          </div>
        </div>
      </header>

      <div className="sub-toolbar">
        <div className="sub-toolbar-inner">
          <div className="pill-toggle-group" role="group" aria-label="역본 표시 선택">
            {TRANSLATION_LABELS.map((item) => {
              const active = settings.visibleColumns[item.key];
              return (
                <button
                  key={item.key}
                  type="button"
                  className={`toggle-chip ${active ? "active" : ""}`}
                  onClick={() => toggleColumn(item.key)}
                >
                  <span className="toggle-chip-dot" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="sub-right-controls">
            <button
              type="button"
              className={`toggle-chip ${settings.showLxxTranslit ? "active" : ""}`}
              onClick={() =>
                onUpdateSettings({ showLxxTranslit: !settings.showLxxTranslit })
              }
            >
              <span>헬라어 음역</span>
            </button>

            <button
              type="button"
              className={`toggle-chip ${settings.showLxxBrenton ? "active" : ""}`}
              onClick={() =>
                onUpdateSettings({ showLxxBrenton: !settings.showLxxBrenton })
              }
            >
              <span>LXX 영문(Brenton)</span>
            </button>

            {currentBook.testament === "NT" && (
              <button
                type="button"
                className={`toggle-chip ${settings.showGntInNt ? "active" : ""}`}
                onClick={() =>
                  onUpdateSettings({ showGntInNt: !settings.showGntInNt })
                }
              >
                <span>신약 헬라어(GNT)</span>
              </button>
            )}

            <div className="font-stepper" aria-label="글자 크기 조절">
              <button
                type="button"
                onClick={() =>
                  onUpdateSettings({
                    fontSize: Math.max(14, settings.fontSize - 1),
                  })
                }
                aria-label="글자 작게"
              >
                A-
              </button>
              <span>{settings.fontSize}px</span>
              <button
                type="button"
                onClick={() =>
                  onUpdateSettings({
                    fontSize: Math.min(22, settings.fontSize + 1),
                  })
                }
                aria-label="글자 크게"
              >
                A+
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
