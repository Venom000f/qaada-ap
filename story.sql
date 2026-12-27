alter table public.stories add column if not exists meta jsonb not null default '{}'::jsonb;
alter table public.stories add column if not exists video boolean not null default false;
alter table public.stories add column if not exists body text;
alter table public.stories add column if not exists url text;
alter table public.stories add column if not exists path text;
alter table public.stories alter column url drop not null;
alter table public.stories alter column path drop not null;
notify pgrst, 'reload schema';
