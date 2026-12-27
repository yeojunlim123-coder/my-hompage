"use client";

import React, { useMemo, useState } from "react";
import { CloseIcon, SearchIcon } from "@/components/Icons";
import { BIBLE_BOOKS } from "@/data/books";
import { stripGreekDiacritics } from "@/lib/transliterate";
import { CustomTranslationStore } from "@/types/bible";

type LexiconEntry = {
  greek: string;
  transliteration: string;
  lemma: string;
  gloss: string;
  explanation: string;
  references: string;
  category: "인간 전체" | "내적·영적 구성" | "외적·육체적 구성" | "지혜와 지식" | "언어와 사유" | "신앙과 실천";
  note?: string;
};

const ENTRIES: LexiconEntry[] = [
  { greek: "λόγος", transliteration: "로고스", lemma: "logos", gloss: "말, 말씀, 언어, 이성, 논리, 설명", explanation: "말하거나 표현된 내용, 전언·메시지, 설명·논증 또는 이성과 논리를 가리킬 수 있는 다의어이다. 요한복음 1장에서는 태초부터 하나님과 함께 계셨고 하나님이신 '말씀'을 가리키며, 성육신하신 예수 그리스도와 연결된다. 따라서 λόγος를 단순히 인간의 이성이나 논리로만 한정해서는 안 된다.", references: "요 1:1–3, 14; 요 1:18; 히 4:12", category: "언어와 사유", note: "문맥에 따라 일반적인 말·발언, 복음의 메시지, 논리적 설명, 하나님의 말씀 등으로 번역된다. 특히 요 1:1의 '말씀'은 요한복음의 기독론적 맥락에서 이해해야 한다." },
  { greek: "ἄνθρωπος", transliteration: "안드로포스", lemma: "anthrōpos", gloss: "사람, 인간", explanation: "성별을 특정하지 않고 인간 또는 사람을 가리키는 일반적인 명사. 문맥에 따라 인류, 개인, 특정 사람을 뜻한다.", references: "마 4:4; 롬 5:12; 엡 2:15", category: "인간 전체" },
  { greek: "ἀνήρ", transliteration: "아네르", lemma: "anēr", gloss: "남자, 남편", explanation: "성인 남성을 가리키며 혼인 문맥에서는 남편을 뜻한다. 문맥에 따라 사람을 가리키기도 한다.", references: "마 1:16; 눅 1:27; 엡 5:25", category: "인간 전체" },
  { greek: "γυνή", transliteration: "귀네", lemma: "gynē", gloss: "여자, 아내", explanation: "여성 또는 혼인 관계에서 아내를 가리킨다.", references: "마 1:20; 요 4:7; 엡 5:22", category: "인간 전체" },
  { greek: "βροτός", transliteration: "브로토스", lemma: "brotos", gloss: "필멸의 인간", explanation: "죽을 수밖에 없는 인간을 뜻하는 시어적 표현이다.", references: "신약 정경에는 등장하지 않음", category: "인간 전체", note: "고전 헬라어·시가 문헌에서 주로 확인되는 단어로, 신약 어휘로 오해하지 않도록 구분한다." },
  { greek: "πνεῦμα", transliteration: "프뉴마", lemma: "pneuma", gloss: "영, 바람, 호흡", explanation: "하나님의 영, 인간의 영, 바람이나 호흡 등 다양한 의미를 가진다. 인간론 문맥에서는 인간의 영적 차원을 가리킬 수 있으나 모든 본문에서 독립된 인간 구성 요소를 뜻하는 것은 아니다.", references: "복음서: 마 1:18, 20; 3:16; 4:1; 12:18, 28, 31–32, 43–45; 26:41; 막 1:8, 10, 12; 3:11, 29–30; 5:2, 8, 13; 6:7; 9:20, 25; 12:36; 13:11; 14:38; 눅 1:15, 17, 35, 41, 67; 2:25–27; 3:16, 22; 4:1, 14, 18; 10:21; 11:13; 12:10, 12; 23:46; 요 1:32–33; 3:5–8, 34; 4:23–24; 6:63; 7:39; 11:33; 13:21; 14:17, 26; 15:26; 16:13; 19:30; 20:22. 서신: 롬 8:16; 고전 2:11", category: "내적·영적 구성" },
  { greek: "ψυχή", transliteration: "프쉬케", lemma: "psychē", gloss: "혼, 생명, 목숨, 자신", explanation: "생명이나 목숨, 살아 있는 존재, 자기 자신을 가리킨다. 문맥에 따라 '혼'으로 번역되지만 현대적 의미의 분리된 정신 영역으로만 한정할 수 없다.", references: "복음서: 마 2:20; 6:25; 10:28, 39; 12:18; 16:25–26; 20:28; 22:37; 26:38; 막 3:4; 8:35–37; 10:45; 12:30; 14:34; 눅 6:9; 9:24; 10:27; 12:19–23; 14:26; 17:33; 21:19; 요 10:11, 15, 17; 12:25, 27; 13:37–38; 15:13. 사도행전: 행 2:41", category: "내적·영적 구성" },
  { greek: "ζωή", transliteration: "조에", lemma: "zōē", gloss: "생명, 삶, 영생", explanation: "살아 있음 또는 생명을 뜻하며, 요한복음에서는 하나님께 속한 생명과 예수 안에서 주어지는 영원한 생명을 표현하는 핵심 어휘이다. ψυχή와 의미 영역이 겹치는 구절도 있지만 두 단어를 언제나 같은 뜻으로 볼 수는 없다. ζωή는 문맥에 따라 현재의 생명, 생명의 근원, 종말론적 영생을 가리킨다.", references: "복음서: 마 7:14; 18:8–9; 19:16–17, 29; 25:46; 막 9:43, 45; 10:17, 30; 눅 10:25; 12:15; 18:18, 30; 요 1:4; 3:15–16, 36; 4:14, 36; 5:24, 26, 29, 39–40; 6:27, 33, 35, 40, 47–48, 51, 53–54, 63, 68; 8:12; 10:10, 28; 11:25; 12:25, 50; 14:6; 17:2–3; 20:31", category: "내적·영적 구성", note: "대표 본문을 수록한 참고 목록이며 복음서 전체의 용례 목록은 아니다. 정확한 용례 대조에는 헬라어 원문에서 ζωή의 모든 굴절형(예: ζωῆς, ζωήν, ζωῇ)을 확인해야 한다." },
  { greek: "καρδία", transliteration: "카르디아", lemma: "kardia", gloss: "마음, 심장", explanation: "생각과 의지, 감정, 믿음과 결단이 자리하는 인간 내면의 중심을 가리킨다. 신체 기관인 심장을 뜻할 수도 있다.", references: "마 5:8; 막 7:21; 롬 10:10", category: "내적·영적 구성" },
  { greek: "νοῦς", transliteration: "누스", lemma: "nous", gloss: "마음, 정신, 이해력", explanation: "이해하고 판단하는 정신적 능력 또는 사고의 방향을 가리킨다. καρδία와 의미 영역이 겹칠 수 있지만 동일한 단어는 아니다.", references: "롬 12:2; 고전 2:16; 엡 4:23", category: "내적·영적 구성" },
  { greek: "συνείδησις", transliteration: "쉬네이데시스", lemma: "syneidēsis", gloss: "양심", explanation: "자신의 행위나 상태를 인식하고 판단하는 내적 증언 또는 양심을 가리킨다.", references: "롬 2:15; 고전 8:7; 딤전 1:5", category: "내적·영적 구성" },
  { greek: "σῶμα", transliteration: "소마", lemma: "sōma", gloss: "몸, 신체", explanation: "인간의 몸을 가리키며, 바울에게서는 하나님께 드리는 몸과 공동체인 그리스도의 몸을 표현하기도 한다.", references: "롬 12:1; 고전 6:19; 고전 12:27", category: "외적·육체적 구성" },
  { greek: "σάρξ", transliteration: "사륵스(사르크스)", lemma: "sarx", gloss: "살, 육체, 육신", explanation: "살 또는 육체를 뜻한다. 바울 서신에서는 문맥에 따라 인간의 연약함이나 죄의 지배 아래 놓인 존재 방식을 가리키기도 한다. 단어 자체가 언제나 죄성을 뜻하는 것은 아니다.", references: "요 1:14; 롬 8:3–8; 갈 5:16–17", category: "외적·육체적 구성" },
  { greek: "μέλος", transliteration: "멜로스", lemma: "melos", gloss: "지체, 신체의 부분", explanation: "몸을 이루는 지체나 부분을 뜻하며, 비유적으로 공동체의 구성원을 가리킨다.", references: "롬 6:13; 고전 12:12–27; 약 3:5", category: "외적·육체적 구성" },
  { greek: "σοφία", transliteration: "소피아", lemma: "sophia", gloss: "지혜", explanation: "지혜와 통찰을 뜻한다. 신약에서는 하나님의 지혜, 그리스도 안에 나타난 지혜, 삶의 실제적 지혜 등으로 사용된다.", references: "고전 1:24; 고전 2:7; 약 3:17", category: "지혜와 지식" },
  { greek: "φρόνησις", transliteration: "프로네시스", lemma: "phronēsis", gloss: "분별, 슬기, 실천적 판단", explanation: "상황에 맞게 판단하고 처신하는 분별 또는 슬기를 가리킨다.", references: "눅 1:17; 엡 1:8", category: "지혜와 지식" },
  { greek: "γνῶσις", transliteration: "그노시스", lemma: "gnōsis", gloss: "지식, 앎", explanation: "배움이나 인식을 통한 앎을 뜻한다. 문맥에 따라 유익한 지식 또는 사랑 없이 교만하게 하는 지식으로 묘사된다.", references: "고전 8:1; 고전 12:8; 빌 3:8", category: "지혜와 지식" },
  { greek: "ἐπίγνωσις", transliteration: "에피그노시스", lemma: "epignōsis", gloss: "온전한 지식, 깊은 앎", explanation: "강조된 인식 또는 깊이 있는 앎을 뜻한다. 하나님과 그리스도를 아는 지식에 사용되지만, 어원만으로 언제나 체험적·인격적 지식이라고 단정하지 않고 문맥을 함께 살펴야 한다.", references: "엡 1:17; 골 1:9–10; 벧후 1:2", category: "지혜와 지식" },
  { greek: "σύνεσις", transliteration: "쉬네시스", lemma: "synesis", gloss: "이해력, 총명, 통찰", explanation: "사실과 의미를 연결하여 이해하는 능력 또는 통찰을 가리킨다.", references: "막 12:33; 골 1:9; 딤후 2:7", category: "지혜와 지식" },
  { greek: "ἐπιστήμων", transliteration: "에피스테몬", lemma: "epistēmōn", gloss: "지식 있는, 분별력 있는", explanation: "지식이나 이해가 있는 사람을 묘사하는 형용사이다.", references: "약 3:13", category: "지혜와 지식", note: "ἐπιστήμη(에피스테메, 체계적 지식)는 신약 정경에 명사형으로 나오지 않는다. 약 3:13에는 형용사 ἐπιστήμων이 사용된다." },
  { greek: "πίστις", transliteration: "피스티스", lemma: "pistis", gloss: "믿음, 신뢰, 신실함", explanation: "누군가를 신뢰하거나 어떤 사실을 믿는 것을 뜻한다. 신약에서는 하나님과 그리스도를 향한 믿음, 복음에 대한 신뢰, 신실함 등으로 사용되며 문맥에 따라 의미의 강조점이 달라진다.", references: "롬 1:17; 갈 2:16; 히 11:1", category: "신앙과 실천" },
  { greek: "ἀρχή", transliteration: "아르케", lemma: "archē", gloss: "시작, 처음, 기원, 통치 권세", explanation: "시간이나 사건의 시작·기원을 가리키며, 복수형 또는 특정 문맥에서는 통치자나 권세를 뜻하기도 한다. 요한복음 1장에서는 태초라는 시간적 의미로 사용된다.", references: "요 1:1; 골 1:18; 엡 6:12", category: "언어와 사유" },
  { greek: "χάρις", transliteration: "카리스", lemma: "charis", gloss: "은혜, 호의, 선물", explanation: "호의나 호의로 베푸는 선물을 뜻한다. 신약에서는 하나님께서 값없이 베푸시는 은혜를 나타내는 중요한 표현이며, 문맥에 따라 감사나 호의의 의미도 가진다.", references: "요 1:14, 17; 롬 3:24; 엡 2:8", category: "신앙과 실천" },
  { greek: "προσευχή", transliteration: "프로슈케", lemma: "proseuchē", gloss: "기도", explanation: "하나님께 드리는 기도 또는 기도하는 행위를 가리키는 명사이다. 신약에서는 개인과 공동체의 기도를 모두 표현한다.", references: "마 21:13; 행 2:42; 빌 4:6", category: "신앙과 실천" },
];

const CATEGORIES = ["전체", "인간 전체", "내적·영적 구성", "외적·육체적 구성", "지혜와 지식", "언어와 사유", "신앙과 실천"] as const;


const GOSPEL_IDS = ["MAT", "MRK", "LUK", "JHN"];
const LEMMA_FORMS: Record<string, string[]> = {
  "ψυχη": ["ψυχη", "ψυχης", "ψυχη", "ψυχην", "ψυχαι", "ψυχων", "ψυχαις", "ψυχας"],
  "πνευμα": ["πνευμα", "πνευματος", "πνευματι", "πνευματα", "πνευματων", "πνευμασι", "πνευμασιν"],
  "ζωη": ["ζωη", "ζωης", "ζωη", "ζωην", "ζωαι", "ζωων", "ζωαις", "ζωας"],
};

function getGospelReferences(corpus: CustomTranslationStore, lemma: string): string {
  const forms = LEMMA_FORMS[lemma];
  if (!forms) return "";
  const refs: string[] = [];
  for (const book of BIBLE_BOOKS.filter((item) => GOSPEL_IDS.includes(item.id))) {
    const chapters = corpus.lxx?.[book.id] ?? {};
    for (const chapter of Object.keys(chapters).map(Number).sort((a, b) => a - b)) {
      const verses = chapters[chapter] ?? {};
      for (const verse of Object.keys(verses).map(Number).sort((a, b) => a - b)) {
        const tokens = (verses[verse].match(/[\p{Script=Greek}]+/gu) ?? [])
          .map((token) => stripGreekDiacritics(token.toLowerCase()).replace(/ς/g, "σ"));
        if (tokens.some((token) => forms.includes(token))) refs.push(book.koAbbr + " " + chapter + ":" + verse);
      }
    }
  }
  return refs.join("; ");
}


function getKoreanWordReferences(corpus: CustomTranslationStore, word: string): string {
  const refs: string[] = [];
  for (const book of BIBLE_BOOKS.filter((item) => GOSPEL_IDS.includes(item.id))) {
    const chapters = corpus.nkrv?.[book.id] ?? {};
    for (const chapter of Object.keys(chapters).map(Number).sort((a, b) => a - b)) {
      for (const verse of Object.keys(chapters[chapter] ?? {}).map(Number).sort((a, b) => a - b)) {
        if ((chapters[chapter][verse] ?? "").includes(word)) refs.push(book.koAbbr + " " + chapter + ":" + verse);
      }
    }
  }
  return refs.join("; ");
}

export default function GreekHumanLexicon({ onClose, corpus }: { onClose: () => void; corpus: CustomTranslationStore }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("전체");
  const dynamicReferences = useMemo(() => ({
    "ψυχή": getGospelReferences(corpus, "ψυχη"),
    "πνεῦμα": getGospelReferences(corpus, "πνευμα"),
    "ζωή": getGospelReferences(corpus, "ζωη"),
  }), [corpus]);
  const koreanLifeReferences = useMemo(() => getKoreanWordReferences(corpus, "목숨"), [corpus]);
  const filtered = useMemo(() => ENTRIES.filter((entry) => {
    const matchesCategory = category === "전체" || entry.category === category;
    const haystack = [entry.greek, entry.transliteration, entry.lemma, entry.gloss, entry.explanation].join(" ").toLowerCase();
    return matchesCategory && haystack.includes(query.trim().toLowerCase());
  }), [query, category]);

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="코이네 헬라어 인간론 어휘사전">
      <div className="modal-panel greek-lexicon-panel" onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>부록 · 코이네 헬라어 어휘사전</h2>
            <p className="greek-lexicon-subtitle">인간론 · 신앙과 실천 · 신약성경 주요 어휘</p>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="닫기"><CloseIcon /></button>
        </div>
        <div className="modal-body greek-lexicon-body">
          <div className="greek-lexicon-intro">
            <strong>읽기 안내</strong>
            <p>아래 어휘는 인간 전체와 내적·외적 구성, 지혜와 지식, 신앙과 실천에 관련된 주요 헬라어 단어를 정리한 참고 부록입니다. 각 단어의 의미는 문맥에 따라 달라지며, 이 분류가 인간을 서로 분리된 실체로 나눈다는 뜻은 아닙니다.</p>
          </div>
          <label className="greek-lexicon-search">
            <SearchIcon size={16} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="헬라어 · 음역 · 우리말로 검색" />
          </label>
          <div className="greek-lexicon-categories">
            {CATEGORIES.map((item) => <button key={item} type="button" className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
          <div className="greek-lexicon-count">{filtered.length}개 어휘</div>
          <div className="greek-lexicon-list">
            {filtered.map((entry) => (
              <article className="greek-lexicon-entry" key={entry.greek}>
                <div className="greek-lexicon-entry-head">
                  <div>
                    <h3>{entry.greek}</h3>
                    <span>{entry.transliteration} · {entry.lemma}</span>
                  </div>
                  <span className="greek-lexicon-category">{entry.category}</span>
                </div>
                <strong className="greek-lexicon-gloss">{entry.gloss}</strong>
                <p>{entry.explanation}</p>
                <div className="greek-lexicon-references">
                  {["ψυχή", "πνεῦμα", "ζωή"].includes(entry.greek)
                    ? <>복음서 전체 용례: {dynamicReferences[entry.greek as "ψυχή" | "πνεῦμα" | "ζωή"] || "현재 불러온 본문에서 일치 용례 없음"}</>
                    : <>대표 본문: {entry.references}</>}
                </div>
                {entry.greek === "ψυχή" && (
                  <div className="greek-lexicon-references">
                    개역한글에서 ‘목숨’이 포함된 복음서 구절: {koreanLifeReferences || "일치 구절 없음"}
                  </div>
                )}
                {entry.note && <div className="greek-lexicon-note">{entry.note}</div>}
                {["ψυχή", "πνεῦμα", "ζωή"].includes(entry.greek) && <div className="greek-lexicon-note">앱이 불러온 비잔틴 신약 헬라어 본문에서 명사의 주요 굴절형을 단어 단위로 대조한 결과입니다. 파생어는 포함하지 않습니다.</div>}
              </article>
            ))}
            {filtered.length === 0 && <p className="greek-lexicon-empty">검색 결과가 없습니다.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
