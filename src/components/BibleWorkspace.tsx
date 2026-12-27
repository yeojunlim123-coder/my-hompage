"use client";

import React, { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import BookNavigatorModal from "@/components/BookNavigatorModal";
import DataSourcesModal from "@/components/DataSourcesModal";
import GreekHumanLexicon from "@/components/GreekHumanLexicon";
import HebrewLessonLexicon from "@/components/HebrewLessonLexicon";
import ParallelReader from "@/components/ParallelReader";
import SearchModal from "@/components/SearchModal";
import StudyDrawer from "@/components/StudyDrawer";
import TopHeader from "@/components/TopHeader";
import { BIBLE_BOOKS, getBookById } from "@/data/books";
import { resolveChapterData } from "@/lib/bibleMerge";
import { loadFullPublicCorpus, mergeCorpus } from "@/lib/fullPublicCorpus";
import {
  loadBookmarks,
  loadCustomCorpus,
  loadHighlights,
  loadLocation,
  loadNotes,
  loadSettings,
  saveBookmarks,
  saveCustomCorpus,
  saveHighlights,
  saveLocation,
  saveNotes,
  saveSettings,
} from "@/lib/storage";
import {
  CustomTranslationStore,
  HighlightColor,
  ReaderSettings,
  StudyBookmark,
  StudyHighlight,
  StudyNote,
  TranslationKey,
  VerseEntry,
} from "@/types/bible";

const emptySubscribe = () => () => {};

function useIsClient(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export default function BibleWorkspace() {
  const isClient = useIsClient();
  if (!isClient) {
    return (
      <div className="app-shell">
        <div className="reader-container">
          <div className="chapter-header">
            <div className="chapter-title-block">
              <h1>삼중 대조 성경 · 개역개정 · KJV · 칠십인경</h1>
              <div className="chapter-subtitle-row">
                <span>본문을 불러오는 중입니다...</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  return <BibleWorkspaceClient />;
}

function BibleWorkspaceClient() {
  const [bookId, setBookId] = useState<string>(() => {
    const loc = loadLocation();
    return getBookById(loc.bookId)?.id ?? "PSA";
  });
  const [chapter, setChapter] = useState<number>(() => {
    const loc = loadLocation();
    const book = getBookById(loc.bookId);
    if (!book) return 23;
    return Math.min(Math.max(1, loc.chapter), book.chapters);
  });
  const [selectedVerse, setSelectedVerse] = useState<number | null>(null);
  const [settings, setSettings] = useState<ReaderSettings>(() => loadSettings());
  const [highlights, setHighlights] = useState<Record<string, StudyHighlight>>(() =>
    loadHighlights()
  );
  const [notes, setNotes] = useState<Record<string, StudyNote>>(() => loadNotes());
  const [bookmarks, setBookmarks] = useState<Record<string, StudyBookmark>>(() =>
    loadBookmarks()
  );
  const [localCustomCorpus, setCustomCorpus] = useState<CustomTranslationStore>(() =>
    loadCustomCorpus()
  );
  const [publicCorpus, setPublicCorpus] = useState<CustomTranslationStore>(() => ({ nkrv: {}, kjv: {}, lxx: {} }));
  const [corpusLoadState, setCorpusLoadState] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let active = true;
    loadFullPublicCorpus()
      .then(({ corpus, counts }) => {
        if (!active) return;
        setPublicCorpus(corpus);
        setCorpusLoadState("ready");
        console.info("Full Bible corpus loaded", counts);
      })
      .catch((error) => {
        if (!active) return;
        console.error("Full Bible corpus failed to load", error);
        setCorpusLoadState("error");
        setToast("전체 성경 본문을 불러오지 못했습니다. 네트워크 연결을 확인하거나 본문·출처에서 파일을 가져와 주세요.");
      });
    return () => { active = false; };
  }, []);

  const customCorpus = useMemo(
    () => mergeCorpus(publicCorpus, localCustomCorpus),
    [publicCorpus, localCustomCorpus]
  );

  const [isNavigatorOpen, setIsNavigatorOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isStudyOpen, setIsStudyOpen] = useState(false);
  const [isDataModalOpen, setIsDataModalOpen] = useState(false);
  const [isGreekLexiconOpen, setIsGreekLexiconOpen] = useState(false);
  const [isHebrewLexiconOpen, setIsHebrewLexiconOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Apply active theme to <html>
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", settings.theme);
  }, [settings.theme]);

  // Global keyboard shortcuts (Ctrl/Cmd+K for Search, Esc to close modals)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen(true);
      } else if (e.key === "Escape") {
        setIsNavigatorOpen(false);
        setIsSearchOpen(false);
        setIsStudyOpen(false);
        setIsDataModalOpen(false);
        setIsGreekLexiconOpen(false);
        setIsHebrewLexiconOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  }, []);

  const currentBook = useMemo(
    () => getBookById(bookId) ?? BIBLE_BOOKS[18],
    [bookId]
  );

  const chapterData = useMemo(
    () => resolveChapterData(currentBook.id, chapter, customCorpus),
    [currentBook.id, chapter, customCorpus]
  );

  const navigateTo = useCallback(
    (nextBookId: string, nextChapter: number, focusVerse?: number) => {
      const targetBook = getBookById(nextBookId);
      if (!targetBook) return;
      const clampedChapter = Math.min(Math.max(1, nextChapter), targetBook.chapters);
      setBookId(targetBook.id);
      setChapter(clampedChapter);
      setSelectedVerse(focusVerse ?? null);
      saveLocation(targetBook.id, clampedChapter);

      if (focusVerse) {
        window.setTimeout(() => {
          const el = document.getElementById(`verse-${focusVerse}`);
          el?.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 80);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    []
  );

  const bookIndex = BIBLE_BOOKS.findIndex((b) => b.id === currentBook.id);
  const canPrev = bookIndex > 0 || chapter > 1;
  const canNext =
    bookIndex < BIBLE_BOOKS.length - 1 || chapter < currentBook.chapters;

  const handlePrevChapter = () => {
    if (chapter > 1) {
      navigateTo(currentBook.id, chapter - 1);
    } else if (bookIndex > 0) {
      const prevBook = BIBLE_BOOKS[bookIndex - 1];
      navigateTo(prevBook.id, prevBook.chapters);
    }
  };

  const handleNextChapter = () => {
    if (chapter < currentBook.chapters) {
      navigateTo(currentBook.id, chapter + 1);
    } else if (bookIndex < BIBLE_BOOKS.length - 1) {
      const nextBook = BIBLE_BOOKS[bookIndex + 1];
      navigateTo(nextBook.id, 1);
    }
  };

  const handleUpdateSettings = (patch: Partial<ReaderSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      saveSettings(next);
      return next;
    });
  };

  const handleToggleBookmark = (verseNum: number) => {
    const key = `${currentBook.id}:${chapter}:${verseNum}`;
    setBookmarks((prev) => {
      const next = { ...prev };
      if (next[key]) {
        delete next[key];
        showToast("북마크를 해제했습니다.");
      } else {
        next[key] = {
          key,
          bookId: currentBook.id,
          chapter,
          verse: verseNum,
          createdAt: new Date().toISOString(),
        };
        showToast(`${currentBook.koName} ${chapter}:${verseNum} 북마크 저장`);
      }
      saveBookmarks(next);
      return next;
    });
  };

  const handleSetHighlight = (verseNum: number, color: HighlightColor | null) => {
    const key = `${currentBook.id}:${chapter}:${verseNum}`;
    setHighlights((prev) => {
      const next = { ...prev };
      if (!color) {
        delete next[key];
      } else {
        next[key] = {
          key,
          bookId: currentBook.id,
          chapter,
          verse: verseNum,
          color,
          updatedAt: new Date().toISOString(),
        };
      }
      saveHighlights(next);
      return next;
    });
  };

  const handleSaveNote = (verseNum: number, text: string) => {
    const key = `${currentBook.id}:${chapter}:${verseNum}`;
    const trimmed = text.trim();
    setNotes((prev) => {
      const next = { ...prev };
      if (!trimmed) {
        delete next[key];
        showToast("노트를 삭제했습니다.");
      } else {
        next[key] = {
          key,
          bookId: currentBook.id,
          chapter,
          verse: verseNum,
          text: trimmed,
          updatedAt: new Date().toISOString(),
        };
        showToast("묵상 노트가 저장되었습니다.");
      }
      saveNotes(next);
      return next;
    });
  };

  const handleCopyVerse = async (entry: VerseEntry) => {
    const lines = [
      `[${currentBook.koName} ${chapter}:${entry.verse} | ${currentBook.enName} ${chapter}:${entry.verse}]`,
    ];
    if (entry.nkrv) lines.push(`개역개정: ${entry.nkrv}`);
    if (entry.kjv) lines.push(`KJV: ${entry.kjv}`);
    if (entry.lxx) lines.push(`칠십인경(LXX): ${entry.lxx}`);
    else if (entry.gnt) lines.push(`헬라어 신약(GNT): ${entry.gnt}`);
    lines.push(`(${settings.nkrvAttributionLabel})`);

    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      showToast("3개 역본 구절을 클립보드에 복사했습니다.");
    } catch {
      showToast("복사 권한이 없어 텍스트를 복사하지 못했습니다.");
    }
  };

  const handleImportVerses = (
    targetTranslation: TranslationKey,
    parsed: Record<string, Record<number, Record<number, string>>>
  ) => {
    setCustomCorpus((prev) => {
      const mergedTranslation = { ...(prev[targetTranslation] ?? {}) };
      for (const [bId, chapters] of Object.entries(parsed)) {
        mergedTranslation[bId] = { ...(mergedTranslation[bId] ?? {}) };
        for (const [chNumStr, verses] of Object.entries(chapters)) {
          const chNum = Number(chNumStr);
          mergedTranslation[bId][chNum] = {
            ...(mergedTranslation[bId][chNum] ?? {}),
            ...verses,
          };
        }
      }
      const next: CustomTranslationStore = {
        ...prev,
        [targetTranslation]: mergedTranslation,
      };
      const ok = saveCustomCorpus(next);
      if (!ok) {
        showToast("브라우저 저장 공간이 부족합니다. 책 단위로 나누어 가져와 주세요.");
      } else {
        showToast(`${targetTranslation.toUpperCase()} 본문을 로컬에 저장했습니다.`);
      }
      return next;
    });
  };

  const handleClearCustomTranslation = (targetTranslation: TranslationKey) => {
    setCustomCorpus((prev) => {
      const next: CustomTranslationStore = {
        ...prev,
        [targetTranslation]: {},
      };
      saveCustomCorpus(next);
      return next;
    });
    showToast(`${targetTranslation.toUpperCase()} 로컬 데이터를 초기화했습니다.`);
  };

  const studyCount =
    Object.keys(notes).length +
    Object.keys(bookmarks).length +
    Object.keys(highlights).length;

  return (
    <div className="app-shell">
      <TopHeader
        currentBook={currentBook}
        currentChapter={chapter}
        settings={settings}
        studyCount={studyCount}
        onPrevChapter={handlePrevChapter}
        onNextChapter={handleNextChapter}
        canPrev={canPrev}
        canNext={canNext}
        onOpenNavigator={() => setIsNavigatorOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenStudyDrawer={() => setIsStudyOpen(true)}
        onOpenDataModal={() => setIsDataModalOpen(true)}
        onOpenGreekLexicon={() => setIsGreekLexiconOpen(true)}
        onOpenHebrewLexicon={() => setIsHebrewLexiconOpen(true)}
        onUpdateSettings={handleUpdateSettings}
      />

      <ParallelReader
        book={currentBook}
        chapter={chapter}
        chapterData={chapterData}
        settings={settings}
        selectedVerse={selectedVerse}
        highlights={highlights}
        notes={notes}
        bookmarks={bookmarks}
        onSelectVerse={setSelectedVerse}
        onJumpTo={(bId, ch) => navigateTo(bId, ch)}
        onToggleBookmark={handleToggleBookmark}
        onSetHighlight={handleSetHighlight}
        onSaveNote={handleSaveNote}
        onCopyVerse={handleCopyVerse}
        onOpenDataModal={() => setIsDataModalOpen(true)}
      />

      {isNavigatorOpen && (
        <BookNavigatorModal
          currentBookId={currentBook.id}
          currentChapter={chapter}
          customCorpus={customCorpus}
          onSelect={(bId, ch) => navigateTo(bId, ch)}
          onClose={() => setIsNavigatorOpen(false)}
        />
      )}

      {isSearchOpen && (
        <SearchModal
          customCorpus={customCorpus}
          onJumpToVerse={(bId, ch, v) => navigateTo(bId, ch, v)}
          onClose={() => setIsSearchOpen(false)}
        />
      )}

      {isStudyOpen && (
        <StudyDrawer
          bookmarks={bookmarks}
          highlights={highlights}
          notes={notes}
          onJumpToVerse={(bId, ch, v) => navigateTo(bId, ch, v)}
          onRemoveBookmark={(key) => {
            setBookmarks((prev) => {
              const next = { ...prev };
              delete next[key];
              saveBookmarks(next);
              return next;
            });
          }}
          onRemoveHighlight={(key) => {
            setHighlights((prev) => {
              const next = { ...prev };
              delete next[key];
              saveHighlights(next);
              return next;
            });
          }}
          onRemoveNote={(key) => {
            setNotes((prev) => {
              const next = { ...prev };
              delete next[key];
              saveNotes(next);
              return next;
            });
          }}
          onClose={() => setIsStudyOpen(false)}
        />
      )}

      {isGreekLexiconOpen && <GreekHumanLexicon onClose={() => setIsGreekLexiconOpen(false)} corpus={customCorpus} />}
      {isHebrewLexiconOpen && <HebrewLessonLexicon onClose={() => setIsHebrewLexiconOpen(false)} />}

      {isDataModalOpen && (
        <DataSourcesModal
          currentBookId={currentBook.id}
          currentChapter={chapter}
          attributionLabel={settings.nkrvAttributionLabel}
          customCorpus={customCorpus}
          onUpdateAttribution={(label) =>
            handleUpdateSettings({ nkrvAttributionLabel: label })
          }
          onImportVerses={handleImportVerses}
          onClearCustomTranslation={handleClearCustomTranslation}
          onClose={() => setIsDataModalOpen(false)}
        />
      )}

      {toast && (
        <div className="toast-banner" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
