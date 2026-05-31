# 태그 기능 구현 메모

## 상태

태그 기능은 노트 내부의 `tags: string[]` 필드로 구현한다.
별도 `tags` 컬렉션은 사용하지 않는다.

## 기준 문서

- 확정 스펙: `features/tag/spec-fixed.md`
- 원본 스펙: `features/tag/spec-original.md`

## 핵심 동작

- 태그 추가와 삭제는 `NoteEditor`의 로컬 상태에 먼저 반영한다.
- 노트 저장 버튼을 누를 때 제목, 내용, 태그를 함께 서버에 반영한다.
- 취소하면 저장하지 않은 태그 변경은 버려진다.
- 기존 데이터에 `tags`가 없으면 UI에서는 빈 배열처럼 처리한다.

## 중복 규칙

- 입력값은 앞뒤 공백을 제거한다.
- 빈 문자열이나 공백만 있는 값은 추가하지 않는다.
- 중복 판정은 `trim().toLowerCase()` 기준이다.
- 저장 표기는 사용자가 처음 입력한 값을 유지한다.

## 관련 파일

- `src/types/note.ts`
- `src/context/NotesContext.tsx`
- `src/components/NoteEditor.tsx`

## 제외 범위

- 사이드바 노트 목록의 태그 표시
- 태그별 필터링
- 태그 자동완성
- 태그 색상 관리
- 전역 태그 관리 화면
