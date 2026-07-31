# 민트아레나

한국어 기반 종합 커뮤니티 포털 샘플입니다. 스포츠 라이브스코어, 스포츠 분석글, 미니게임 분석, 바카라 패턴 분석, 슬롯 무료체험 목록, 유머/이슈 커뮤니티, 이미지/GIF 게시판, 내부 포인트 리워드, 관리자 기본 화면을 Next.js App Router로 구성했습니다.

## 주요 기능

- 다크 테마 기본 반응형 UI
- 고정 헤더, 메인 콘텐츠, 우측 사이드바, 푸터
- 홈 화면: 공지, 라이브스코어, 스포츠 분석, 슬롯 무료체험, 바카라 빅로드, 커뮤니티, 포인트 CTA
- 주요 페이지: `/score`, `/sport`, `/baccarat`, `/minigame-analysis`, `/slots`, `/humor`, `/gif`, `/warning`, `/safety`, `/notice`, `/point-rules`, `/mypage`, `/admin`
- Mock API: `/api/me`, `/api/score`, `/api/baccarat/state`, `/api/minigame/widget`, `/api/points/live`
- POST API: `/api/track`, `/api/auth/login`, `/api/auth/signup`, `/api/posts`, `/api/comments`, `/api/predictions`
- RSS/Atom: `/rss.xml`, `/atom.xml`
- 이미지 프록시: `/api/image-proxy?url=...`
- PostgreSQL 스키마: `db/schema.sql`
- Redis 캐시 연결 지점: `lib/storage.ts`
- 실시간 스트림: `/api/realtime/stream`

## 중요한 운영 정책

- 실제 현금 베팅, 환전, 입출금 기능은 포함하지 않습니다.
- 슬롯과 미니게임은 무료 체험 및 분석 콘텐츠 안내용입니다.
- 포인트는 사이트 내부 리워드 용도로만 사용합니다.
- 이미지 게시판은 청소년보호정책, 신고 관리, 외부 이미지 프록시 allowlist를 전제로 설계했습니다.

## 설치

```bash
pnpm install
```

또는 npm을 사용할 경우:

```bash
npm install
```

## 실행

```bash
pnpm dev
```

브라우저에서 `http://localhost:3000`을 엽니다.

## 빌드

```bash
pnpm build
```

## 환경 변수

`.env.example`을 참고해 `.env`를 만듭니다.

```bash
DATABASE_URL=postgres://user:password@localhost:5432/mintarena
REDIS_URL=redis://localhost:6379
NEXT_PUBLIC_SITE_URL=http://localhost:3000
IMAGE_PROXY_ALLOWED_HOSTS=images.unsplash.com,cdn.pixabay.com,media.giphy.com
EXTERNAL_API_TOKEN=
SPORTS_SCORE_API_URL=
BACCARAT_STATE_API_URL=
MINIGAME_WIDGET_API_URL=
POINTS_LIVE_API_URL=
```

현재 API는 실제 연동 우선순위와 더미 fallback을 함께 갖습니다.

1. Redis에 캐시가 있으면 캐시를 반환합니다.
2. 외부 API URL이 설정되어 있으면 해당 API를 호출합니다.
3. PostgreSQL 연결이 있으면 DB를 조회합니다.
4. 모두 없거나 실패하면 더미 데이터를 반환합니다.

외부 API 응답은 아래 형태를 권장합니다.

```json
{ "matches": [] }
{ "tables": [] }
{ "games": [] }
{ "feed": [] }
```

실시간 화면은 `/api/realtime/stream`의 Server-Sent Events를 먼저 사용하고, 연결이 실패하면 기존 REST API polling으로 자동 전환됩니다.

## 배포

Next.js 빌드를 지원하는 플랫폼에 배포할 수 있습니다. Cloudflare 배포를 고려해 `.openai/hosting.json`에 빌드 명령과 업로드 스토리지 목적을 남겼습니다. 실제 Cloudflare Pages/Workers 환경에서는 PostgreSQL 접근 방식, Redis 제공자, 이미지 업로드 저장소를 배포 환경에 맞게 연결하세요.

### Cloudflare Workers & Pages 등록

Cloudflare dashboard에서 Workers & Pages → 애플리케이션 생성 → Import a repository를 선택한 뒤 GitHub 저장소 `grampus0809-svg/26.07.31`을 연결합니다.

설정값:

```text
Project name: mintarena-portal
Production branch: main
Build command: npm run build:worker
Deploy command: npx wrangler deploy
Root directory: /
```

배포 설정은 `wrangler.toml`에 들어 있습니다. 실제 운영 데이터 연동이 필요하면 Cloudflare 프로젝트 환경변수에 `DATABASE_URL`, `REDIS_URL`, `SPORTS_SCORE_API_URL`, `BACCARAT_STATE_API_URL`, `MINIGAME_WIDGET_API_URL`, `POINTS_LIVE_API_URL`, `EXTERNAL_API_TOKEN`을 등록하세요.
