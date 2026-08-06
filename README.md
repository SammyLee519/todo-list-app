<img src="./public/logo-full.svg" alt="do it; 로고" width="200" />

<br/>

# 간단하고 빠른 할 일 관리 앱

🔗 **배포 링크**: [https://todo-list-app-nine-black.vercel.app](https://todo-list-app-nine-black.vercel.app)

## 🚀 실행 방법

### 1. 설치

```bash
pnpm install
```

### 2. 환경변수 설정

프로젝트 루트에 \`.env.local\` 파일을 생성하고 아래 내용을 채워주세요.

```
NEXT_PUBLIC_API_BASE_URL=https://assignment-todolist-api.vercel.app/api
NEXT_PUBLIC_TENANT_ID=your-unique-id
```

### 3. 개발 서버 실행

```bash
pnpm dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 접속

## ✨ 주요 기능

- **할 일 목록**: 진행 중(TO DO) / 완료(DONE) 항목 구분 조회
- **할 일 추가**: 텍스트 입력 후 버튼 클릭 또는 엔터로 추가
- **완료 토글**: 체크박스 클릭으로 진행/완료 상태 전환
- **할 일 상세**: 항목 클릭 시 상세 페이지 이동
  - 메모 작성 및 수정
  - 이미지 첨부 (최대 1개, 5MB 이하, 파일명 영어만 허용)
  - 수정 완료 시 목록으로 이동
  - 삭제 시 목록으로 이동
- **반응형 디자인**: 모바일 / 태블릿 / PC 대응

## 🧰 기술 스택

**Framework / Language**  
![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=flat&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)

**Styling / UI**  
![Tailwind](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
![Lucide](https://img.shields.io/badge/lucide--react-F56565?style=flat&logo=lucide&logoColor=white)

**State Management**  
![Zustand](https://img.shields.io/badge/Zustand-433E38?style=flat)
![TanStack Query](https://img.shields.io/badge/TanStack_Query-FF4154?style=flat&logo=reactquery&logoColor=white)

**Data / API**  
![Zod](https://img.shields.io/badge/Zod-3E67B1?style=flat&logo=zod&logoColor=white)

**Code Quality / Dev Tools**  
![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=flat&logo=eslint&logoColor=white)
![Prettier](https://img.shields.io/badge/Prettier-F7B93E?style=flat&logo=prettier&logoColor=black)
![Husky](https://img.shields.io/badge/Husky-000000?style=flat)

**배포**  
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat&logo=vercel&logoColor=white)

## 📂 폴더 구조

```
src/
├── app/ # 라우트 (App Router)
│ ├── items/[itemId]/ # 상세 페이지
│ └── page.tsx # 홈(목록) 페이지
├── components/
│ ├── common/ # Button, Icon, Input 등 범용 컴포넌트
│ └── layout/ # Gnb, Container 등 레이아웃 컴포넌트
├── constants/ # API 경로 등 전역 상수
├── features/todo/
│ ├── api/ # API 호출 함수
│ ├── components/ # Todo 도메인 전용 컴포넌트
│ ├── hooks/ # TanStack Query 훅
│ ├── types/ # 타입 정의
│ └── utils/ # 밸리데이션 등 유틸
├── lib/, utils/ # 공통 유틸 (cn, fetcher 등)
```
