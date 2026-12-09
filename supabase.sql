-- Supabase 대시보드 > SQL Editor 에 붙여넣고 Run 하세요.

-- 1) 게시글 테이블 만들기
create table if not exists posts (
  id bigint generated always as identity primary key,
  title text not null,
  content text not null,
  category text not null default '일상',
  created_at timestamptz not null default now()
);

-- 2) 로그인 없이 누구나 읽기/쓰기/수정/삭제할 수 있게 허용 (학습용)
alter table posts enable row level security;

create policy "누구나 읽기" on posts for select using (true);
create policy "누구나 등록" on posts for insert with check (true);
create policy "누구나 수정" on posts for update using (true) with check (true);
create policy "누구나 삭제" on posts for delete using (true);

grant select, insert, update, delete on table posts to anon, authenticated;

-- 3) (선택) 예시 데이터
insert into posts (title, content, category) values
  ('첫 번째 글', '안녕하세요! React 게시판입니다.', '일상'),
  ('useEffect 정리', 'useEffect는 렌더링이 끝난 뒤 실행됩니다.', '공부');
