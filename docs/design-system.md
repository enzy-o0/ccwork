# Design System

## 문서 목적

이 문서는 노트 앱의 모든 스타일 작업에서 기준으로 삼는 디자인 시스템이다.
새 컴포넌트, 레이아웃 변경, 태그 기능, 편집 화면 개선 등 UI를 수정할 때는 이 문서의 방향과 규칙을 우선 적용한다.

## Creative North Star: The Curated Archive

이 앱은 단순한 CRUD 노트 앱이 아니라 개인의 학습 기록을 정리하는 조용한 아카이브처럼 보여야 한다.
각 노트는 목록 안의 데이터 조각이 아니라, 개인 지식 저장소에 보관된 하나의 기록물처럼 다룬다.

시각 방향은 고급스럽고 차분한 **Soft Minimalism**이다.
강한 선, 과한 그림자, 장식적인 아이콘보다 표면 색상, 여백, 타이포그래피의 위계로 화면을 구성한다.
UI는 사용자의 글과 학습 내용을 방해하지 않아야 한다.

## 색상과 표면 계층

### No-Line Rule

섹션을 나누기 위한 기본 수단으로 `1px solid border`를 사용하지 않는다.
주요 영역 구분은 배경색의 미묘한 차이로 만든다.

예를 들어 사이드바는 본문과 선으로 분리하지 않고, 서로 다른 surface 색상으로 구분한다.

### Surface Tokens

프로젝트 스타일 토큰은 Tailwind CSS v4의 `@theme` 기준으로 관리한다.
색상은 아래 의미 체계를 따른다.

- `surface`: 앱의 기본 캔버스. 예: `#f8f9fa`
- `surface-container-low`: 사이드바, 내비게이션 배경. 예: `#f1f4f6`
- `surface-container`: 큰 편집 영역 뒤의 중간 표면. 예: `#eaeff1`
- `surface-container-lowest`: 활성 카드, 입력 영역, 편집 패널. 예: `#ffffff`
- `surface-container-high`: 보조 버튼, 은은한 인터랙션 배경. 예: `#e2e9ec`
- `surface-container-highest`: 선택 상태, 태그 칩. 예: `#dbe4e7`
- `on-surface`: 주요 텍스트. 예: `#2b3437`
- `on-surface-variant`: 본문, 설명, 메타 텍스트. 예: `#586064`
- `tertiary`: 주요 액션 강조색. 예: `#0053dc`
- `tertiary-container`: 주요 액션 그라디언트 보조색. 예: `#3e76fe`
- `on-tertiary`: 강조색 위의 텍스트. 예: `#faf8ff`
- `outline-variant`: 접근성 보조용 ghost border. 예: `#abb3b7`

### Ghost Border

비슷한 배경 위에서 컨테이너 경계가 반드시 필요할 때만 ghost border를 사용한다.
`outline-variant`를 15% opacity 수준으로 낮춰 선이 경계가 아니라 암시처럼 보이게 한다.

## 타이포그래피

폰트는 `Inter`를 기준으로 한다.
타이포그래피는 정보의 위계를 만드는 핵심 수단이다.

- Display: `3.5rem`, 큰 소개 화면이나 강한 선언적 문구에만 사용한다.
- Headline: `1.75rem`, 노트 제목과 주요 편집 제목에 사용한다.
- Body: `1rem`, 본문과 일반 설명에 사용한다.
- Label: `0.75rem`, 메타 정보와 섹션 라벨에 사용한다.

라벨은 항상 `uppercase`와 넓은 자간을 사용해 본문 텍스트와 구분한다.
본문은 장시간 읽어도 피로하지 않도록 `on-surface-variant`를 기본으로 사용하고, 중요한 텍스트만 `on-surface`를 사용한다.

## 레이아웃과 간격

레이아웃은 여백으로 구조를 만든다.
목록, 편집 패널, 버튼 그룹 사이의 간격은 선보다 중요하다.

- 기본 리듬은 `1.4rem` 단위로 잡는다.
- 제목과 본문 사이에는 `0.7rem` 수준의 여백을 둔다.
- 큰 섹션 사이에는 `3.5rem` 수준의 넉넉한 간격을 둔다.
- 리스트 아이템은 구분선 없이 여백으로 분리한다.
- 카드 안의 요소는 밀도보다 읽기 편한 호흡을 우선한다.

## Elevation

기본 카드에는 강한 그림자를 쓰지 않는다.
깊이는 `surface-container` 위에 `surface-container-lowest`를 올리는 방식의 tonal layering으로 만든다.

떠 있는 요소가 필요한 경우에만 아주 약한 ambient shadow를 사용한다.

- blur: `24px`에서 `40px`
- opacity: `on-surface` 기준 약 `6%`
- 색상: 가능하면 accent color가 아주 약하게 섞인 그림자

## 컴포넌트 스타일

### Layout

앱은 사이드바와 메인 편집 영역으로 나뉜다.
사이드바는 `surface-container-low`, 메인 배경은 `surface`를 사용한다.
두 영역 사이에 일반 border를 두지 않는다.

### Note List

노트 목록은 리스트 구분선을 사용하지 않는다.
각 노트 아이템 사이에는 충분한 gap을 둔다.
선택된 노트는 `surface-container-highest` 또는 더 높은 tonal surface로 표시한다.
hover 상태는 배경색을 한 단계 올리는 방식으로 표현한다.

### Note Editor

편집 영역은 가장 중요한 작업 공간이다.
`surface-container-lowest`를 사용해 종이처럼 떠 있는 느낌을 만든다.
제목 입력은 강한 타이포그래피로, 내용 입력은 읽기 편한 본문 톤으로 구성한다.

### Buttons

Primary 버튼은 중요한 저장, 생성 액션에만 사용한다.
`tertiary`에서 `tertiary-container`로 이어지는 은은한 linear gradient를 사용하고, 텍스트는 `on-tertiary`를 사용한다.

Secondary 버튼은 `surface-container-high` 배경과 `on-surface` 텍스트를 사용한다.
border는 사용하지 않는다.

Tertiary 버튼은 배경 없이 `tertiary` 텍스트를 사용한다.
hover 시 accent color를 매우 낮은 opacity로 배경에 적용한다.

### Inputs

입력 필드는 `surface-container-lowest` 배경을 사용한다.
기본 상태에서는 ghost border를 사용하고, focus 상태에서만 `tertiary` border로 전환한다.
라벨은 입력 위에 배치하고 `label` 스타일을 따른다.

### Knowledge Token

태그 칩은 Knowledge Token 스타일을 사용한다.

- 배경: `surface-container-highest`
- 텍스트: `on-surface-variant`
- 모서리: full rounded
- border: 사용하지 않음

태그 삭제 버튼은 기능이 명확한 경우에만 작게 제공한다.
삭제 버튼은 태그 텍스트보다 강하게 보이지 않아야 한다.

## Glassmorphism

모달, 드롭다운, 떠 있는 탐색 요소처럼 레이어가 겹치는 UI에는 glassmorphism을 사용할 수 있다.
기본값은 `surface` 80% opacity와 `backdrop-filter: blur(12px)`이다.
일반 카드나 리스트에는 glass 효과를 남용하지 않는다.

## 접근성과 엣지케이스

- 텍스트 대비는 항상 읽기 가능한 수준을 유지한다.
- focus 상태는 키보드 사용자도 인지할 수 있어야 한다.
- 배경색만으로 상태를 표현할 경우, 선택 상태가 충분히 구분되는지 확인한다.
- 좁은 화면에서 버튼 텍스트와 태그 텍스트가 넘치지 않도록 줄바꿈 또는 축약을 고려한다.
- accent color는 사용자의 의도를 나타내는 액션에만 제한적으로 사용한다.

## Do

- Do: 여백과 배경색 차이로 영역을 구분한다.
- Do: 사이드바와 본문 사이에는 선 대신 surface 색상 차이를 사용한다.
- Do: 선택 상태는 `surface-container-highest` 계열로 조용하게 강조한다.
- Do: 노트 제목, 본문, 메타 정보의 타이포그래피 위계를 명확히 둔다.
- Do: 태그는 Knowledge Token 스타일로 표시한다.
- Do: primary 버튼은 저장, 생성처럼 의도가 강한 액션에만 사용한다.
- Do: 필요한 경우에만 ghost border를 사용하고, 선의 존재감은 낮춘다.

## Don’t

- Don’t: 섹션 구분을 위해 일반적인 `1px solid border`를 남발하지 않는다.
- Don’t: 순수 검정 `#000000`을 본문 텍스트에 사용하지 않는다.
- Don’t: 기본 box-shadow를 카드마다 적용하지 않는다.
- Don’t: 사이드바를 border로 분리하지 않는다.
- Don’t: 의미 없는 아이콘이나 장식 요소를 추가하지 않는다.
- Don’t: accent color를 일반 텍스트, 장식, 비활성 요소에 넓게 사용하지 않는다.
- Don’t: 리스트 아이템 사이에 divider line을 넣지 않는다.
