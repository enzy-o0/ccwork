# AGENTS.md

## 프로젝트 목적
- React 19, TypeScript, Vite 기반의 노트 앱 실습 프로젝트입니다.
- JSON Server를 로컬 API로 사용해 노트 목록 조회, 생성, 수정, 삭제를 연습합니다.
- UI는 사이드바 노트 목록과 메인 편집 영역으로 나뉘는 단순한 CRUD 앱입니다.

## 실행 환경
- 패키지 매니저: npm
- 프론트 개발 서버: Vite, 기본 `http://localhost:5173`
- 로컬 API 서버: JSON Server, 기본 `http://localhost:3001/notes`
- 주요 명령:
  - `npm install`: 의존성 설치
  - `npm run dev`: Vite와 JSON Server 동시 실행
  - `npm run server`: JSON Server만 실행
  - `npm run build`: TypeScript 검사 후 프로덕션 빌드
  - `npm run lint`: ESLint 검사 및 자동 수정
  - `npm run format`: Prettier 포맷
  - `npm test`: Vitest 단발 실행

## 현재 구조
- `src/main.tsx`: React StrictMode 진입점, 전역 CSS 로드
- `src/App.tsx`: 선택된 노트 ID와 새 노트 작성 모드 상태를 관리
- `src/api/notes.ts`: JSON Server `/notes` API 호출 함수 모음
- `src/context/NotesContext.tsx`: 노트 전역 상태와 CRUD 액션 제공
- `src/components/Layout.tsx`: 헤더, 사이드바, 메인 레이아웃
- `src/components/NoteList.tsx`: 로딩/오류/빈 목록/목록 렌더링
- `src/components/NoteItem.tsx`: 개별 노트 카드와 삭제 버튼
- `src/components/NoteEditor.tsx`: 노트 생성/수정 폼과 저장 처리
- `src/types/note.ts`: `Note` 타입 정의
- `src/index.css`: Tailwind CSS v4 import와 테마 토큰
- `db.json`: JSON Server용 샘플 데이터
- `vite.config.ts`: React, Tailwind, Vitest 설정
- `eslint.config.js`: TypeScript ESLint, React Hooks, React Refresh 설정

## 데이터 모델
- `Note`는 `id`, `title`, `content`, `createdAt`, `updatedAt` 필드를 가집니다.
- `tags` 필드는 아직 없으며, 타입 파일에 추후 강의에서 추가할 예정이라고 명시되어 있습니다.
- 생성 시 `createdAt`과 `updatedAt`은 클라이언트에서 ISO 문자열로 채웁니다.
- 수정 시 `updatedAt`은 API 레이어에서 현재 시각으로 갱신합니다.

## 구현 패턴
- 서버 통신은 `src/api/notes.ts`에 모아두고 컴포넌트에서 직접 `fetch`하지 않습니다.
- 앱 전역 노트 상태는 `NotesProvider`와 `useNotes()` 훅으로 접근합니다.
- `NotesContext`는 초기 마운트에서 목록을 불러오고, 성공한 CRUD 결과만 로컬 상태에 반영합니다.
- 선택 상태와 작성 모드는 `App.tsx`의 로컬 상태로 유지합니다.
- `Layout`은 구체적인 데이터 로직을 모르고 `sidebar`, `main` 슬롯을 받습니다.
- 목록 아이템 삭제 버튼은 `stopPropagation()`으로 카드 선택 이벤트와 충돌하지 않게 합니다.
- 편집 폼은 선택 노트 변경 또는 새 작성 모드 진입 시 내부 입력 상태를 동기화합니다.
- 에러 처리는 사용자 `alert` 없이 `console.error`로만 처리합니다.

## 컴포넌트 구현 규칙
- 컴포넌트 파일은 `src/components` 아래에 두고 파일명과 컴포넌트명은 PascalCase로 맞춥니다.
- 컴포넌트는 기본 export보다 named export를 사용합니다.
- Props 타입은 같은 파일 상단에 `컴포넌트명Props` 인터페이스로 둡니다.
- 이벤트 콜백 props는 `onSelect`, `onDelete`, `onNewNote`, `onDone`처럼 `on` 접두사를 씁니다.
- 이벤트 핸들러 내부 함수는 `handleSelectNote`, `handleNewNote`, `handleSave`처럼 `handle` 접두사를 씁니다.
- 단순 분기 UI는 컴포넌트 안에서 early return으로 처리합니다.
- 레이아웃 컴포넌트는 `ReactNode` 슬롯을 받아 구체적인 데이터 로직과 분리합니다.
- 입력 폼은 로컬 `useState`로 제어하고, 저장 시 Context 액션을 호출합니다.

## 상태관리 규칙
- 서버에서 온 노트 목록과 로딩 상태는 `NotesContext`가 소유합니다.
- 화면 선택 상태처럼 UI에 가까운 상태는 `App.tsx` 로컬 상태로 둡니다.
- Context 값은 `notes`, `loading`, `createNote`, `updateNote`, `deleteNote` 형태로 제공합니다.
- Context를 쓰는 컴포넌트는 `useNotes()` 훅만 사용하고 `NotesContext`에 직접 접근하지 않습니다.
- CRUD 액션은 API 성공 이후 `setNotes` 함수형 업데이트로 로컬 상태를 갱신합니다.
- 새 노트 작성 모드는 `selectedNoteId: null`과 `isCreating: true` 조합으로 표현합니다.

## API 호출 규칙
- API 함수는 `src/api/notes.ts`에 모으고 함수명은 동작 중심 동사로 시작합니다.
- 조회/생성/수정/삭제 함수명은 현재 `fetchNotes`, `createNote`, `updateNote`, `deleteNote`입니다.
- Context의 변경 액션명도 API와 동일하게 `createNote`, `updateNote`, `deleteNote`로 통일합니다.
- API 기준 URL은 파일 상단 `API_URL` 상수로 관리합니다.
- `fetch` 응답은 `res.ok`를 검사하고 실패 시 명시적인 `Error`를 던집니다.
- 생성과 수정 시각 필드는 API 레이어에서 ISO 문자열로 채웁니다.
- 생성은 `POST /notes`, 수정은 `PATCH /notes/:id`, 삭제는 `DELETE /notes/:id`를 사용합니다.
- API 레이어는 `Note` 타입과 `Partial<Note>`, `Omit<Note, ...>`로 요청/응답 타입을 제한합니다.

## 네이밍 규칙
- 타입과 컴포넌트는 PascalCase를 사용합니다. 예: `Note`, `NoteEditor`, `NotesProvider`.
- 함수, 변수, 상태값은 camelCase를 사용합니다. 예: `selectedNoteId`, `isCreating`, `deleteNote`.
- 상태 setter는 React 관례대로 `set` 접두사를 씁니다. 예: `setNotes`, `setSaving`.
- boolean 상태는 `is` 접두사를 선호합니다. 예: `isCreating`, `isSelected`.
- Context 타입은 `NotesContextType`, Props 타입은 `NoteItemProps`처럼 대상명 뒤에 역할명을 붙입니다.
- 상수는 대문자 snake case를 사용합니다. 예: `API_URL`.
- 파일명은 컴포넌트 파일 PascalCase, 비컴포넌트 모듈 camelCase 또는 소문자 단수명을 사용합니다.

## 발견된 패턴 불일치
- 파일명은 `AGENTS.md`가 맞지만 기존 문서 제목이 `AGENT.md`였으므로 `AGENTS.md`로 수정했습니다.
- UI의 둥근 정도가 `rounded-xl`, `rounded-2xl`, `rounded-3xl`로 섞여 있어 토큰의 `--radius`와 완전히 일치하지 않습니다.
- `NoteEditor`의 `useEffect`는 의존성 경고를 주석으로 비활성화하고 있어 일반적인 Hooks 규칙 적용과 다릅니다.
- `Layout`의 높이 계산은 Tailwind 클래스가 아니라 인라인 스타일 `calc(100vh - 65px)`을 사용합니다.
- 삭제 액션에는 사용자 확인 UI가 없습니다.

## 스타일 패턴
- Tailwind CSS v4를 사용하며 `src/index.css`의 `@theme` 토큰을 기준으로 색상/폰트를 씁니다.
- 핵심 토큰: `background`, `card`, `foreground`, `muted`, `muted-foreground`, `border`, `destructive`.
- 컴포넌트는 별도 CSS 모듈 없이 Tailwind 유틸리티 클래스로 스타일링합니다.
- 현재 UI 톤은 밝은 회색 배경, 흰 카드, 둥근 모서리, 얕은 그림자 중심입니다.
- 텍스트는 한국어 UI 문구가 기본입니다.

## 테스트와 품질
- Vitest + jsdom + Testing Library 설정이 준비되어 있습니다.
- 현재 실제 테스트 파일은 없고 `src/test-setup.ts`만 존재합니다.
- TypeScript는 `strict`, `noUnusedLocals`, `noUnusedParameters`가 켜져 있습니다.
- `npm run build`는 `tsc && vite build`라 타입 오류와 번들 오류를 함께 확인합니다.
- `npm run lint`는 `--fix`를 포함하므로 실행 시 파일이 수정될 수 있습니다.

## 작업 시 주의
- API 기준 URL은 현재 `http://localhost:3001`로 하드코딩되어 있습니다.
- JSON Server beta 버전을 사용하므로 라우팅/ID 생성 동작은 해당 버전에 맞춥니다.
- 노트 CRUD 변경은 API 레이어, Context 상태 갱신, UI 상태 흐름을 함께 확인합니다.
- 새 필드를 추가할 때는 `Note` 타입, `db.json`, 생성/수정 API, UI 표시/입력 흐름을 같이 갱신합니다.
- 기존 한국어 문구와 단순한 컴포넌트 분리 방식을 유지합니다.
- 불필요한 대형 상태 관리 라이브러리나 라우터를 추가하지 않습니다.
