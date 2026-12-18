-- 순위표 (Supabase 프로젝트 umpire-game, 서울). SQL Editor에서 실행한 것. 다시 만들 때 그대로 실행
create table if not exists public.scores (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  board text not null check (board in ('normal','hard','real','first')),
  name text not null check (char_length(name) between 1 and 10),
  acc int not null check (acc between 0 and 100),
  ok int not null check (ok between 0 and 10),
  rt real check (rt is null or rt between 0 and 30)
);
create index if not exists scores_rank on public.scores (board, acc desc, rt asc);
alter table public.scores enable row level security;
drop policy if exists "read all" on public.scores;
drop policy if exists "insert" on public.scores;
create policy "read all" on public.scores for select to anon using (true);
create policy "insert" on public.scores for insert to anon with check (true);
grant select, insert on public.scores to anon;
-- 잘못 올라간 기록 지우기(대시보드 SQL Editor에서만): delete from public.scores where id = 번호;
