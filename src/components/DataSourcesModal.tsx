"use client";

import React, { useState } from "react";
import { CloseIcon, UploadIcon } from "@/components/Icons";
import { BIBLE_BOOKS } from "@/data/books";
import { parseImportedBibleText } from "@/lib/bibleMerge";
import { countCustomVerses } from "@/lib/storage";
import { CustomTranslationStore, TranslationKey } from "@/types/bible";

interface DataSourcesModalProps {
  currentBookId: string;
  currentChapter: number;
  attributionLabel: string;
  customCorpus: CustomTranslationStore;
  onUpdateAttribution: (label: string) => void;
  onImportVerses: (
    targetTranslation: TranslationKey,
    parsed: Record<string, Record<number, Record<number, string>>>
  ) => void;
  onClearCustomTranslation: (targetTranslation: TranslationKey) => void;
  onClose: () => void;
}

const SAMPLE_TEXT_EXAMPLE = `시편 23:1 여호와는 나의 목자시니 내게 부족함이 없으리로다
시편 23:2 그가 나를 푸른 풀밭에 누이시며 쉴 만한 물 가로 인도하시는도다`;

export default function DataSourcesModal({
  currentBookId,
  currentChapter,
  attributionLabel,
  customCorpus,
  onUpdateAttribution,
  onImportVerses,
  onClearCustomTranslation,
  onClose,
}: DataSourcesModalProps) {
  const [targetTranslation, setTargetTranslation] = useState<TranslationKey>("nkrv");
  const [defaultBookId, setDefaultBookId] = useState<string>(currentBookId);
  const [defaultChapter, setDefaultChapter] = useState<number>(currentChapter);
  const [rawInput, setRawInput] = useState<string>("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorList, setErrorList] = useState<string[]>([]);
  const [attrDraft, setAttrDraft] = useState<string>(attributionLabel);

  const customCounts = countCustomVerses(customCorpus);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    setRawInput(text);
    setStatusMessage(`파일 "${file.name}"을 불러왔습니다. 아래 '본문 반영하기' 버튼을 눌러 적용하세요.`);
    setErrorList([]);
  };

  const handleImportSubmit = () => {
    const { parsed, verseCount, errors } = parseImportedBibleText(
      rawInput,
      defaultBookId,
      defaultChapter
    );
    setErrorList(errors);
    if (verseCount > 0) {
      onImportVerses(targetTranslation, parsed);
      setStatusMessage(
        `${targetTranslation.toUpperCase()} 역본에 ${verseCount}개 구절이 로컬 저장소에 반영되었습니다.`
      );
      setRawInput("");
    } else if (errors.length === 0) {
      setStatusMessage("해석된 구절이 없습니다. 형식을 확인해 주세요.");
    }
  };

  const downloadJsonTemplate = () => {
    const template = {
      GEN: {
        "1": {
          "1": "태초에 하나님이 천지를 창조하시니라",
          "2": "땅이 혼돈하고 공허하며 흑암이 깊음 위에 있고 하나님의 영은 수면 위에 운행하시니라",
        },
      },
      PSA: {
        "23": {
          "1": "여호와는 나의 목자시니 내게 부족함이 없으리로다",
        },
      },
    };
    const blob = new Blob([JSON.stringify(template, null, 2)], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "bible-import-template.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="역본 데이터 및 저작권 출처 관리">
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>역본 데이터 가져오기 · 저작권 및 출처 안내</h2>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="닫기">
            <CloseIcon />
          </button>
        </div>

        <div className="modal-body" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div className="info-callout">
            <strong>저작권 및 출처 안내 (개역한글 · KJV · 칠십인경)</strong>
            <ul style={{ marginTop: "6px", paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "4px" }}>
              <li>
                <strong>개역한글(1961)</strong>은 crizin/bible-db가 대한성서공회 성경을 바탕으로 공개한 자료를 사용합니다. 저장소의 NOTICE에 명시된 출처와 이용 조건을 확인해 주세요.
              </li>
              <li>
                앱은 공개 데이터 원본에서 KRV·KJV·헬라어 신약 본문과 Rahlfs LXX를 자동으로 불러옵니다. 별도로 가져온 사용자 본문은 브라우저에 로컬 저장되며 공개 본문 위에 우선 적용됩니다.
              </li>
              <li>
                <strong>KJV</strong> 및 <strong>Rahlfs 1935 LXX</strong> 원문은 각 원본 저장소의 라이선스·출처 안내를 따릅니다. LXX의 일부 책에는 복수 전승이 있으므로 이 뷰어는 현재 단일 표시 좌표로 수록된 읽기를 보여줍니다.
              </li>
            </ul>
          </div>

          <section style={{ padding: "14px", borderRadius: "10px", border: "1px solid var(--border-subtle)" }}>
            <strong style={{ fontSize: "14px", display: "block", marginBottom: "8px" }}>
              하단 출처 표기 문구 설정
            </strong>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <input
                type="text"
                className="search-input"
                style={{ flex: 1, minWidth: "240px", padding: "8px 12px" }}
                value={attrDraft}
                onChange={(e) => setAttrDraft(e.target.value)}
                placeholder="예: 대한성서공회 개역한글판 사용 (개인 연구용)"
              />
              <button
                type="button"
                className="secondary-btn"
                onClick={() => {
                  onUpdateAttribution(attrDraft.trim() || "대한성서공회 개역한글판");
                  setStatusMessage("출처 표기 문구가 업데이트되었습니다.");
                }}
              >
                표기 저장
              </button>
            </div>
          </section>

          <section style={{ padding: "14px", borderRadius: "10px", border: "1px solid var(--border-subtle)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", marginBottom: "10px" }}>
              <strong style={{ fontSize: "14px" }}>로컬 본문 데이터 가져오기 (브라우저 내 저장)</strong>
              <button type="button" className="secondary-btn" onClick={downloadJsonTemplate}>
                JSON 템플릿 다운로드
              </button>
            </div>

            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "10px", alignItems: "center" }}>
              <div className="segmented-control">
                {(["nkrv", "kjv", "lxx"] as TranslationKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    className={`segmented-btn ${targetTranslation === key ? "active" : ""}`}
                    onClick={() => setTargetTranslation(key)}
                  >
                    {key === "nkrv" ? "개역한글" : key === "kjv" ? "KJV" : "칠십인경(LXX)"} ({customCounts[key]}절)
                  </button>
                ))}
              </div>

              <select
                value={defaultBookId}
                onChange={(e) => setDefaultBookId(e.target.value)}
                className="secondary-btn"
                aria-label="기본 책 선택"
              >
                {BIBLE_BOOKS.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.koName} ({b.id})
                  </option>
                ))}
              </select>

              <input
                type="number"
                min={1}
                max={150}
                value={defaultChapter}
                onChange={(e) => setDefaultChapter(Math.max(1, Number(e.target.value) || 1))}
                className="secondary-btn"
                style={{ width: "84px" }}
                aria-label="기본 장 번호"
              />
            </div>

            <div style={{ marginBottom: "10px", display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
              <label className="secondary-btn" style={{ cursor: "pointer" }}>
                <UploadIcon size={14} />
                <span>JSON / TXT / TSV 파일 선택</span>
                <input
                  type="file"
                  accept=".json,.txt,.tsv,.csv"
                  style={{ display: "none" }}
                  onChange={handleFileUpload}
                />
              </label>

              <button
                type="button"
                className="secondary-btn"
                onClick={() => setRawInput(SAMPLE_TEXT_EXAMPLE)}
              >
                텍스트 입력 예시 채우기
              </button>

              {customCounts[targetTranslation] > 0 && (
                <button
                  type="button"
                  className="secondary-btn"
                  style={{ color: "#b84747" }}
                  onClick={() => {
                    onClearCustomTranslation(targetTranslation);
                    setStatusMessage(`${targetTranslation.toUpperCase()} 로컬 데이터를 초기화했습니다.`);
                  }}
                >
                  현재 역본 초기화
                </button>
              )}
            </div>

            <textarea
              value={rawInput}
              onChange={(e) => setRawInput(e.target.value)}
              rows={6}
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: "8px",
                border: "1px solid var(--border-strong)",
                background: "var(--bg-page)",
                fontSize: "13px",
                lineHeight: 1.55,
              }}
              placeholder={`지원 형식:\n1) JSON: { "GEN": { "1": { "1": "태초에..." } } }\n2) 텍스트: 창 1:1 태초에 하나님이 천지를 창조하시니라\n3) 절 번호만: 1 여호와는 나의 목자시니... (위에서 선택한 책/장에 반영)`}
            />

            <div style={{ marginTop: "10px", display: "flex", justifyContent: "flex-end" }}>
              <button type="button" className="primary-btn" onClick={handleImportSubmit}>
                본문 반영하기
              </button>
            </div>

            {statusMessage && (
              <p style={{ marginTop: "10px", fontSize: "13px", color: "var(--accent-primary)", fontWeight: 600 }}>
                {statusMessage}
              </p>
            )}
            {errorList.length > 0 && (
              <ul style={{ marginTop: "8px", paddingLeft: "18px", fontSize: "12.5px", color: "#c24b4b" }}>
                {errorList.slice(0, 5).map((err, i) => (
                  <li key={i}>{err}</li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
