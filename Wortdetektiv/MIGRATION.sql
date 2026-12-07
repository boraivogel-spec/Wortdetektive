-- Vor Veröffentlichung einmal im Supabase SQL Editor (bestehendes Projekt) ausführen.
BEGIN;
CREATE TABLE IF NOT EXISTS public.wd_assignments (
  alias text NOT NULL REFERENCES public.wd_accounts(alias),
  task text NOT NULL,
  PRIMARY KEY(alias,task)
);
ALTER TABLE public.wd_assignments ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.wd_assignments FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT ON public.wd_assignments TO wortdetektive_app;
COMMIT;
