# 삼중 대조 성경 (개역개정 · KJV · 칠십인경 LXX)

**개역개정(NKRV)**, **King James Version(KJV)**, **칠십인경(Septuagint, LXX)** 을 한 화면에서 구절 단위로 동시에 비교·묵상할 수 있는 Next.js(App Router + TypeScript) 성경 연구 웹 애플리케이션입니다.

## 주요 기능

- **3단 병렬 보기 / 구절 대조 보기**: 구절 번호 기준으로 3개 역본을 나란히 또는 세로로 대조
- **칠십인경(LXX) 학술 보조**:
  - 코이네 헬라어(Polytonic Greek) 원문 및 로마자 음역 토글
  - Brenton 영문 LXX 대조 표시
  - 시편 등 칠십인경(LXX) 장 번호 차이 자동 안내 (예: 시편 23편 → `LXX Ψαλμὸς 22`)
  - 신약 성경 선택 시 구약 전용 안내 및 헬라어 신약(GNT) 대조 지원
- **개인 성경 연구 도구**: 구절 동기화 하이라이트(4색 형광펜), 북마크, 묵상 노트(Markdown 내보내기), 3개 역본 동시 복사
- **다국어 통합 검색**: 한글, 영어, 헬라어(악센트 생략 가능), 헬라어 음역 검색 (`Ctrl/Cmd + K`)
- **본문 임포트 & 외부 API 어댑터**:
  - JSON / TSV / 텍스트(`창 1:1 본문`) 파일을 브라우저 `localStorage`에 직접 불러오기 지원
  - `/api/bible` 엔드포인트에 `BIBLE_API_URL`, `BIBLE_API_KEY` 환경 변수를 연결하여 확장 가능

## 로컬 실행 방법

```bash
npm install
npm run dev
```

프로덕션 빌드 및 실행:

```bash
npm run build
npm run start
```

## 저작권 및 출처 안내

- **개역개정판(NKRV)** 의 저작권은 대한성서공회에 있으며, 기본 내장 본문은 인용 샘플 구절만 포함하고 있습니다. 전체 본문은 개인 연구용 데이터를 로컬 임포트하거나 공식 API를 연동해 사용하세요.
- **KJV (1769)** 및 **칠십인경(LXX Rahlfs/Swete · Brenton 영문)** 은 Public Domain 본문입니다.
