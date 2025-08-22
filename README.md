# 🗳️ ChainPoll Lite

> **블록체인 기반의 투명하고 안전한 투표·설문 플랫폼**

## ✨ 주요 기능
- 🔐 **카카오 소셜 로그인** - 간편한 사용자 인증
- 🗳️ **실시간 투표 시스템** - 즉시 결과 확인
- 🔗 **블록체인 컨셉** - 투명성과 보안성 강조
- 🌍 **다국어 지원** - 한국어/영어 지원
- 📱 **반응형 디자인** - 모든 디바이스에서 최적화

## 🛠️ 기술 스택

### Frontend
- **Next.js 15.5.0** - React 기반 풀스택 프레임워크
- **React 19.1.0** - 최신 React 기능 활용
- **TypeScript 5** - 타입 안전성 보장
- **Tailwind CSS v4** - 유틸리티 퍼스트 CSS 프레임워크

### Authentication & API
- **Kakao JavaScript SDK** - 소셜 로그인
- **i18next** - 국제화 지원

### Development Tools
- **ESLint** - 코드 품질 관리
- **Turbopack** - 빠른 번들링

## 🚀 시작하기

### 필수 요구사항
- Node.js 18.17.0 이상
- npm 9.0.0 이상

### 설치 및 실행

```bash
# 저장소 클론
git clone https://github.com/yourusername/chainpoll-lite.git
cd chainpoll-lite

# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## 📁 프로젝트 구조

```
chainpoll-lite/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── globals.css     # 전역 스타일
│   │   ├── layout.tsx      # 루트 레이아웃
│   │   └── page.tsx        # 메인 페이지
│   ├── components/          # React 컴포넌트
│   │   ├── CreatePollModal.tsx  # 투표 생성 모달
│   │   ├── I18nProvider.tsx     # 국제화 프로바이더
│   │   ├── LanguageToggle.tsx   # 언어 전환
│   │   ├── LoginButton.tsx      # 로그인 버튼
│   │   ├── PollCard.tsx         # 투표 카드
│   │   └── PollList.tsx         # 투표 목록
│   ├── lib/                # 유틸리티 함수
│   │   └── mockData.ts     # 샘플 데이터
│   └── types/              # TypeScript 타입 정의
│       └── index.ts        # 인터페이스 정의
├── public/                 # 정적 파일
├── tailwind.config.ts      # Tailwind 설정
└── package.json            # 프로젝트 설정
```