-- 이용 통계 (Supabase 프로젝트 umpire-game). SQL Editor에 통째로 붙여 넣고 Run. 여러 번 실행해도 됨
-- plays: 기기 번호(휴대폰에 저장한 임의 번호), 시작/끝, 판(normal, hard, real, first), 끝났을 때 맞힌 비율
create table if not exists public.plays (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  dev text not null check (char_length(dev) between 8 and 40),
  ev text not null check (ev in ('start','end')),
  mode text not null check (mode in ('normal','hard','real','first')),
  acc int check (acc is null or acc between 0 and 100)
);
create index if not exists plays_time on public.plays (created_at);

-- 게임은 올리기만 할 수 있고 읽지 못함(기기 번호가 밖으로 안 나감)
alter table public.plays enable row level security;
drop policy if exists "insert" on public.plays;
create policy "insert" on public.plays for insert to anon with check (true);
revoke all on public.plays from anon;
grant insert on public.plays to anon;

-- 통계 페이지가 부르는 합계 함수: 숫자만 돌려줌. 날짜는 한국 시간 기준
create or replace function public.play_stats() returns json
language sql stable security definer set search_path = public as $$
  with p as (select dev, ev, mode, (created_at at time zone 'Asia/Seoul')::date d from plays),
       t as (select (now() at time zone 'Asia/Seoul')::date today)
  select json_build_object(
    'today_users', (select count(distinct dev) from p, t where d = t.today),
    'week_users',  (select count(distinct dev) from p, t where d > t.today - 7),
    'total_users', (select count(distinct dev) from p),
    'today_plays', (select count(*) from p, t where d = t.today and ev = 'start'),
    'total_plays', (select count(*) from p where ev = 'start'),
    'total_ends',  (select count(*) from p where ev = 'end'),
    'modes', (select coalesce(json_object_agg(mode, n), '{}'::json) from (select mode, count(*) n from p where ev = 'start' group by mode) m),
    'daily', (select json_agg(json_build_object(
                'd', g::date,
                'users', (select count(distinct dev) from p where p.d = g::date),
                'plays', (select count(*) from p where p.d = g::date and ev = 'start')) order by g)
              from t, generate_series(t.today - 13, t.today, interval '1 day') g)
  );
$$;
revoke all on function public.play_stats() from public;
grant execute on function public.play_stats() to anon;
