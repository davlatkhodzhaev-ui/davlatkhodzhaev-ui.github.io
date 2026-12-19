-- Test notes from the guest page while the sample is tried on real phones (temporary).
-- Each note says what happened — the page opened, NFC reading started or why not, what a sticker held, a picture that
-- did not load — with the phone's browser line. No names, phone numbers or orders. Only the newest 2000 are kept,
-- at most 120 a minute. Nobody can read them through the site; only the owner of the database project.
create table if not exists public.kafe_diag(
  id bigserial primary key,
  at timestamptz not null default now(),
  slug text,
  ev text not null,
  info jsonb
);
alter table public.kafe_diag enable row level security;
revoke all on public.kafe_diag from anon, authenticated;
revoke all on sequence public.kafe_diag_id_seq from anon, authenticated;

create or replace function public.k_diag(p_slug text, p_ev text, p_info jsonb default '{}'::jsonb) returns void
language plpgsql security definer set search_path = public as $$
begin
  if p_ev is null or length(p_ev) > 40 or pg_column_size(p_info) > 2000 then return; end if;
  if (select count(*) from public.kafe_diag where at > now() - interval '1 minute') >= 120 then return; end if;
  insert into public.kafe_diag(slug, ev, info) values (left(p_slug, 40), p_ev, coalesce(p_info, '{}'::jsonb));
  delete from public.kafe_diag where id <= (select max(id) - 2000 from public.kafe_diag);
end $$;
revoke execute on function public.k_diag(text, text, jsonb) from public, authenticated;
grant execute on function public.k_diag(text, text, jsonb) to anon;
