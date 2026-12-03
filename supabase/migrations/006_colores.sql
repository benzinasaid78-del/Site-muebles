-- 006: colores por producto: [{ "name": "Roble", "hex": "#a38b70", "media": ["id de foto", ...] }]
alter table public.products
  add column if not exists colors jsonb not null default '[]'::jsonb;
