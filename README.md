# 📝 React 게시판 (React + Supabase)

게시글을 **등록 / 조회 / 수정 / 삭제(CRUD)** 할 수 있는 간단한 게시판입니다.
React의 컴포넌트·상태·이벤트·비동기 렌더링을 익히는 것이 목표입니다.

- 배포 URL: https://gn1-2.netlify.app/

![메인홈](images/mainpage.png)

## 기술 스택

| 구분 | 사용 기술 |
| --- | --- |
| 프론트엔드 | React 18, Vite, JavaScript |
| 라우팅 | React Router v6 |
| 백엔드 | Supabase (PostgreSQL) |
| 스타일 | 순수 CSS |
| 배포 | Vercel (또는 Netlify) |

## 벡엔드 선정

| 기준 | Supabase | Firebase (Firestore) |
| --- | --- | --- |
| 데이터 구조 | PostgreSQL 테이블 (행/열) | 문서(JSON) 컬렉션 |
| 쿼리 방식 | SQL과 비슷한 체이닝 (`select`, `eq`, `order`) | 컬렉션/문서 참조 방식 |
| 인증 | Supabase Auth 기본 제공 | Firebase Auth 기본 제공 |
 
- **데이터가 표 형태로 정해져 있음**: 게시글은 제목, 내용, 분류, 작성일처럼 항목이 정해진 데이터라서 SQL 테이블로 다루는 편이 직관적이었습니다.
- **코드가 읽기 쉬움**: `supabase.from('posts').select('*').eq('id', id)`처럼 SQL과 비슷하게 읽혀서 백엔드보다 **React 데이터 흐름 학습**에 집중할 수 있었습니다.
- **인증까지 한 번에**: 보너스 과제인 로그인 기능을 같은 서비스(Supabase Auth)로 붙일 수 있었습니다.
- **무료 플랜**으로 과제 범위를 충분히 감당할 수 있었습니다.
 
## 연동 에러 사례
 
### 1. SQL 재실행 시 정책 중복 에러
 
- **문제**: 테이블 생성 SQL을 다시 실행하자 아래 에러가 발생했습니다.
  ```
  ERROR: 42710: policy "누구나 읽기" for table "posts" already exists
  ```
- **원인**: 처음 실행할 때 이미 만들어진 정책을 같은 이름으로 또 만들려고 했기 때문입니다.
- **해결**: 필요한 `grant` 한 줄만 따로 실행했습니다. SQL 파일에는 `drop policy if exists`를 추가해 여러 번 실행해도 에러가 나지 않도록 바꿨습니다.
 
### 2. 배포 환경에서 환경변수 누락
 
- **문제**: 로컬에서는 `.env` 덕분에 잘 동작하지만, `.env`는 `.gitignore`에 있어서 GitHub에 올라가지 않으므로 Vercel에서는 값이 비어 있게 됩니다.
- **해결**: Vercel의 **Settings → Environment Variables**에 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`를 등록하고 다시 배포했습니다. 값이 없을 때 앱이 그냥 멈추지 않고 "환경변수가 설정되지 않았습니다"라는 에러 화면이 나오도록 처리해서 원인을 바로 알 수 있게 했습니다.
 
### 3. 배포 후 상세 페이지에서 새로고침하면 404
 
- **문제**: `/posts/3`에서 새로고침하면 Vercel이 해당 경로의 파일을 찾다가 404를 냈습니다.
- **원인**: 이 주소는 React Router가 브라우저 안에서만 처리하는 경로이고, 서버에는 그런 파일이 없습니다.
- **해결**: `vercel.json`에 모든 경로를 `index.html`로 보내는 rewrite 설정을 추가했습니다.
  ```json
  { "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
  ```

## 로컬 실행 방법

```bash
# 1. 패키지 설치
npm install

# 2. 환경변수 파일 만들기 (.env.example 복사 후 값 채우기)
cp .env.example .env

# 3. 개발 서버 실행 → http://localhost:5173
npm run dev

# (참고) 배포용 빌드
npm run build
```

`.env` 내용:

```
VITE_SUPABASE_URL=https://xxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=내_anon_key
```

## Supabase 준비

1. [supabase.com](https://supabase.com)에서 새 프로젝트 생성
2. 왼쪽 메뉴 **SQL Editor** → `supabase.sql` 파일 내용 붙여넣고 **Run**
3. **Project Settings → API**에서 `Project URL`과 `anon`(또는 publishable) key를 복사해 `.env`에 입력
4. (인증) **Authentication → Sign In / Providers → Email**이 켜져 있는지 확인. 테스트할 때 메일 인증 없이 바로 가입하려면 **Confirm email**을 끄면 됩니다.

## 배포 (Vercel)

1. GitHub에 푸시 (`.env`는 `.gitignore`에 있어서 올라가지 않음)
2. Vercel에서 GitHub 레포지토리 Import
3. **Settings → Environment Variables**에 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` 등록
4. Deploy (환경변수를 나중에 넣었다면 **Redeploy** 필수)

`vercel.json`(Netlify는 `public/_redirects`)이 있어서 `/posts/3` 같은 주소에서 새로고침해도 404가 나지 않습니다.

## 페이지(라우트)

| 주소 | 페이지 | 설명 |
| --- | --- | --- |
| `/` | HomePage | 소개 |
| `/posts` | PostListPage | 목록 + 분류 필터 |
| `/posts/new` | PostNewPage | 새 글 등록 🔒 |
| `/posts/:id` | PostDetailPage | 상세 + 삭제(로그인 시) |
| `/posts/:id/edit` | PostEditPage | 수정 🔒 |
| `/login` | LoginPage | 로그인 / 회원가입 |
| `*` | NotFoundPage | 잘못된 주소 |

## 폴더 구조

```
src/
├─ main.jsx            # 시작점 (Router, 전역 Toast 감싸기)
├─ App.jsx             # 라우트 목록
├─ pages/              # 라우트 단위 화면 (데이터를 불러오고 컴포넌트를 조합)
├─ components/         # 재사용 UI 컴포넌트 (props만 받아서 그림)
├─ hooks/              # 커스텀 훅 (usePosts, usePost)
├─ lib/                # Supabase 연결, CRUD 함수, 유틸
└─ context/            # 전역 상태 (Toast 알림)
```

### 재사용 컴포넌트 (12개)

| 컴포넌트 | 주요 props | 역할 |
| --- | --- | --- |
| Button | `variant`, `disabled`, `onClick` | 색/비활성 상태가 바뀌는 버튼 |
| Input | `label`, `value`, `error` | 한 줄 입력 + 에러 표시 |
| TextArea | `label`, `value`, `error` | 여러 줄 입력 + 에러 표시 |
| Select | `options`, `value` | 선택 상자 |
| Loading | `message` | 로딩 스피너 |
| ErrorState | `message`, `onRetry` | 에러 + 다시 시도 |
| EmptyState | `message`, `children` | 빈 데이터 안내 |
| PostCard | `post` | 게시글 카드 |
| PostList | `posts` | 카드 목록 |
| CategoryFilter | `categories`, `value`, `onChange` | 분류 필터 |
| PostForm | `initialValues`, `onSubmit` | 등록/수정 공용 폼 |
| Toast | `message` | 알림 |

## 요구사항 체크

- [x] 5개 이상 라우트 + 목록/상세 + Not Found + 네비게이션
- [x] Supabase 원격 데이터 기준 CRUD
- [x] 폼: 필수값 검증, 필드 옆 에러, 제출 중 버튼 비활성화(“저장 중...”), 요청 실패 메시지
- [x] 로딩/에러/빈 상태를 `Loading` / `ErrorState` / `EmptyState`로 통일
- [x] 커스텀 훅 `usePosts()`, `usePost(id)`
- [x] 상태 → 렌더링 변화 3곳 이상
  1. 분류 필터 클릭 → 목록 변경
  2. 입력값 변경 → 미리보기·글자 수 변경
  3. 저장/삭제 성공 → 토스트 알림 표시
- [x] 보너스: 전역 상태(Toast Context, Auth Context), 메모이제이션(`useMemo`, `useCallback`)
- [x] 보너스: Supabase Auth 이메일 로그인 + 보호 라우트 (🔒 표시 페이지는 로그인하지 않으면 `/login`으로 이동, 로그인 후 원래 페이지로 복귀)

### 인증 흐름

1. `AuthContext`가 앱 시작 시 `getSession()`으로 로그인 여부 확인, `onAuthStateChange`로 로그인/로그아웃을 계속 감지해 `user` 상태 갱신
2. `ProtectedRoute`가 `user`가 없으면 `<Navigate to="/login">`, 있으면 `<Outlet />`(안쪽 페이지) 렌더링
3. `Header`와 상세 페이지는 `user` 유무에 따라 로그인/로그아웃 버튼, 수정/삭제 버튼을 다르게 표시

## 이렇게 설명할 수 있어요 (과제 목표 정리)

**컴포넌트를 나눈 기준**
- `pages/`는 “어떤 데이터를 불러와서 무엇을 보여줄지” 결정하고, `components/`는 “받은 props를 어떻게 그릴지”만 담당합니다.
- 여러 화면에서 반복되는 모양(버튼, 입력칸, 로딩/에러/빈 상태)은 하나로 만들어 재사용했습니다.
- 등록과 수정은 같은 `PostForm`을 쓰고, 처음 값(`initialValues`)과 저장 동작(`onSubmit`)만 페이지가 다르게 넘깁니다.

**props와 state, 상태를 어디에 두었나**
- state는 컴포넌트가 직접 가지고 바꾸는 값, props는 부모가 내려준 읽기 전용 값입니다.
- 필터 값(`category`)은 `PostListPage`가 가지고 → `CategoryFilter`에 `value`로 내려주고(하향), 클릭 시 `onChange`로 부모에게 알립니다(상향).
- 폼 입력값은 폼 안에서만 쓰므로 `PostForm`이 가집니다. 알림은 모든 페이지가 쓰므로 Context(전역)에 두었습니다.

**useEffect와 데이터 요청**
- `useEffect`는 화면이 그려진 **뒤에** 실행됩니다.
- `usePosts`는 처음 한 번만, `usePost(id)`는 `id`가 바뀔 때마다 Supabase에 요청합니다(의존성 배열).

**비동기 상태 표현**
- 요청 시작 → `loading=true` → 스피너
- 실패 → `error`에 메시지 → `ErrorState`(다시 시도 버튼)
- 성공했지만 데이터 0개 → `EmptyState`
- 성공 → 목록/상세 렌더링

**기능 하나가 연결되는 흐름 (예: 글 등록)**
1. 라우팅: `/posts/new` → `PostNewPage`
2. 컴포넌트: 페이지가 `PostForm`을 그림
3. 상태: 입력할 때마다 `values` 변경 (미리보기도 바뀜)
4. 이벤트: 제출 → 검증 → `submitting=true` → `createPost()` 호출
5. 렌더링: 성공 시 토스트 + `/posts/:id`로 이동, 실패 시 폼 위에 에러 표시
