-- In einem eigenen Supabase-Projekt im SQL Editor ausführen.
-- Keine bestehenden Daten werden gelöscht.
BEGIN;
CREATE TABLE IF NOT EXISTS public.wd_accounts(alias text PRIMARY KEY, hash text NOT NULL, failures integer NOT NULL DEFAULT 0, locked_until timestamptz);
CREATE TABLE IF NOT EXISTS public.wd_progress(alias text REFERENCES public.wd_accounts(alias), task text, item jsonb NOT NULL, PRIMARY KEY(alias,task));
CREATE TABLE IF NOT EXISTS public.wd_tasks(id text PRIMARY KEY, task jsonb NOT NULL);
CREATE TABLE IF NOT EXISTS public.wd_sessions(token text PRIMARY KEY, alias text NOT NULL, admin boolean NOT NULL, expires timestamptz NOT NULL);
CREATE TABLE IF NOT EXISTS public.wd_limits(key text PRIMARY KEY, attempts integer NOT NULL, until_at timestamptz NOT NULL);
ALTER TABLE public.wd_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wd_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wd_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wd_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wd_limits ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.wd_accounts, public.wd_progress, public.wd_tasks, public.wd_sessions, public.wd_limits FROM anon, authenticated;
COMMIT;
