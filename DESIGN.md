# Design

## Visual Theme

에너지와 자연을 연상시키는 **생동감 있는 그린** 기반 팔레트. 밝고 청명한 느낌에 활기찬 포인트 컬러(amber, blue)를 조합한다. 카드 기반의 라운드한 레이아웃, 넉넉한 여백, 선명한 계층 구조.

## Color Palette

| Token | Value | Usage |
|---|---|---|
| `--primary` | `#27ae60` | 주 버튼, 강조, 활성 상태 |
| `--primary-dark` | `#1e8449` | 호버, 짙은 강조 |
| `--primary-light` | `#a9dfbf` | 배경 틴트, 선택 영역 |
| `--accent` | `#f39c12` | 퀴즈 정답, 강조 포인트 |
| `--accent-dark` | `#d68910` | amber 호버 |
| `--blue` | `#2980b9` | 정보 배지, 수력/물 관련 |
| `--red` | `#e74c3c` | 오답, 경고 |
| `--purple` | `#8e44ad` | 원자력 / 특수 배지 |
| `--teal` | `#16a085` | 신재생 에너지 관련 |
| `--bg` | `#f0fff4` | 페이지 배경 |
| `--surface` | `#ffffff` | 카드 배경 |
| `--text` | `#1a2e1a` | 기본 텍스트 |
| `--text-light` | `#5d6d5d` | 보조 텍스트 |
| `--border` | `#b2dfdb` | 카드 테두리 |

## Typography

- **Font family**: `'Pretendard', 'Noto Sans KR', -apple-system, sans-serif`
- **Base size**: 16px
- **Line height**: 1.6 (본문), 1.3 (제목)
- **Weight scale**: 400 (본문), 600 (보조 강조), 700 (소제목), 800 (제목/버튼), 900 (섹션 번호)
- **Heading sizing**: `clamp(17px, 3vw, 26px)` 반응형 적용
- **Letter spacing**: `-0.02em` (모든 제목)

## Components

### Card
- `border-radius: 24px`
- `padding: 28px`
- `border: 2px solid var(--border)`
- `box-shadow: var(--shadow)` — `0 8px 32px rgba(39,174,96,0.12)`
- 호버: `translateY(-6px)` + `var(--shadow-lg)`

### Button
- Pill shape: `border-radius: 999px`
- Padding: `14px 28px`
- Font: `800` weight, 16px
- States: hover(`translateY(-2px)` + stronger shadow), active(translateY(0)), disabled(opacity 0.5)
- Variants: `.btn-secondary` (white/green outline), `.btn-accent` (amber), `.btn-blue`, `.btn-red`

### Badge
- `border-radius: 999px`, `padding: 4px 12px`, 13px 700 weight
- Colors: default green, `.amber`, `.blue`, `.purple`, `.red`, `.teal`

### Activity Card (홈 허브 카드)
- `border: 3px solid var(--border)`, 24px radius
- Hover: `translateY(-6px)`, green border, shimmer overlay `::before`
- 아이콘: 52px emoji, h3 22px

### Section Header
- 원형 번호 배지: `42×42px`, primary fill, 18px 900-weight
- h2: `26px`, `var(--primary-dark)`

### Objective Box
- Gradient background: `#d5f5e3 → #a9dfbf`
- Left border: `8px solid var(--primary)`
- List items with 🎯 prefix

### Toast
- Fixed top-center, pill shape
- `.success` (primary-dark bg), `.error` (red bg)
- Slide in/out: `translateY(-100px)` → `translateY(0)`

## Layout

- Max container width: `1280px`
- Container padding: `32px 24px 80px`
- Activity grid: `repeat(auto-fit, minmax(280px, 1fr))`, gap `24px`
- Header: flex, space-between, wrap, gap 12px

## Motion

| Name | Usage |
|---|---|
| `pop` | 요소 등장 (scale 0.7→1.1→1) |
| `flash` | 정답 하이라이트 (배경 펄스) |
| `shake` | 오답 피드백 (X축 흔들기) |
| `float` | 아이콘 부유 (Y축 ±8px) |
| `spin` | 터빈/기어 회전 (360°) |
| `pulse` | 대기 상태 (opacity 1→0.5→1) |
| `flow` | SVG stroke-dashoffset 흐름 |
| `blade1` | 풍력 블레이드 회전 |
| `waterDrop` | 수력 물방울 낙하 |
| `turbineSpin` | 수력 터빈 회전 |
| `flameDance` | 화력 불꽃 흔들림 |
| `smokeRise` | 화력 연기 상승 |
| `rayPulse` | 태양광 광선 깜빡임 |
| `powerFlow` | 전력선 SVG 흐름 |

Motion energy: **medium-high** — 학생 주의를 끄는 적극적 애니메이션이지만 수업 집중을 방해하지 않는 수준.
`prefers-reduced-motion: reduce` 시 루프 애니메이션 비활성화 적용.
