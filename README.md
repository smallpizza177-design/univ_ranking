# univ-ranking

한국 주요 대학 30개교의 핵심 지표를 탐색하고 1:1로 비교하는 웹 대시보드입니다.

## 기술 스택

- **Framework**: Next.js (App Router, TypeScript)
- **Styling**: Tailwind CSS v4
- **Charts**: Recharts
- **Icons**: Lucide React

## 주요 기능

1. **메인 대시보드 (`/`)**
   - 30개교 요약 KPI (분석 대상, 평균 취업률, 연 평균 등록금, 평균 연구실적 지수)
   - 인터랙티브 산점도: X/Y축 지표 자유 선택, 축 전환, 평균선·대학명 라벨 토글, 점 클릭 시 상세 이동
   - 필터/검색/정렬 가능한 요약 테이블 (지역, 설립 유형, 검색어, 컬럼 정렬)
   - 테이블에서 2개 대학 체크 시 바로 1:1 비교 페이지 이동
2. **대학 상세 (`/univ/[slug]`)**
   - 30개교 정적 생성 (`generateStaticParams`) + 대학별 메타태그
   - 핵심 지표 카드 그리드 (30개교 평균 대비 증감 및 백분위 표시)
   - 30개교 평균 대비 레이더 차트 & 정규화 점수 차이 막대 차트
   - `👍` / `👎` 투표 위젯 (`/api/votes` 인메모리 API + `localStorage` 폴백)
3. **1:1 비교 (`/compare/[pair]`)**
   - URL 형식: `/compare/snu-vs-yonsei` (`slugA-vs-slugB`)
   - 주요 조합 정적 생성 및 임의의 30개교 조합 동적 지원
   - 대학 변경 드롭다운, 6대 영역 오버레이 레이더/막대 차트, 항목별 우위 강조 비교표
4. **SEO**
   - `SITE_URL` 환경변수 기반 `/sitemap.xml` 및 `/robots.txt` 자동 생성

## 환경 변수

`.env.example`을 복사해 `.env.local`을 생성하고 배포 도메인을 설정하세요.

```bash
cp .env.example .env.local
```

```env
SITE_URL=https://your-domain.com
```

## 실행 방법

```bash
npm install
npm run dev
npm run build
```

> **참고**: 본 프로젝트에 포함된 30개교 지표는 대학별 특성을 반영한 참고용 정적 샘플 데이터입니다.
