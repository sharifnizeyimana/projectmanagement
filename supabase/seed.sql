-- Replace <USER_ID> with the auth.users id for your account.
insert into public.projects (id, user_id, name, owner, stage, start, "end", progress, nextMilestone, tags, members, timeline)
values
  ('p1', '<USER_ID>', 'Rig Journey Manager', 'Sharifu', 'in_progress', '2026-01-05', '2026-02-20', 62, '2026-01-18', '{Operations,Safety}', '{S,A,T}',
   '[{"id":"m1","title":"Requirements locked","date":"2026-01-10","status":"done"},
     {"id":"m2","title":"Pipeline board live","date":"2026-01-18","status":"in_progress"},
     {"id":"m3","title":"Sharing + permissions","date":"2026-01-26","status":"todo"}]'::jsonb),
  ('p2', '<USER_ID>', 'Maintenance + Inventory Link', 'Tech Team', 'review', '2026-01-02', '2026-01-25', 84, '2026-01-14', '{Engineering}', '{T,M}',
   '[{"id":"m1","title":"DB mapping","date":"2026-01-06","status":"done"},
     {"id":"m2","title":"Checklist sync","date":"2026-01-14","status":"in_progress"},
     {"id":"m3","title":"QA + release","date":"2026-01-22","status":"todo"}]'::jsonb),
  ('p3', '<USER_ID>', 'Safety Induction VR Module', 'Creative', 'backlog', '2026-02-01', '2026-03-10', 12, '2026-02-04', '{VR,Training}', '{C,V}',
   '[{"id":"m1","title":"Storyboard draft","date":"2026-02-04","status":"todo"},
     {"id":"m2","title":"Prototype build","date":"2026-02-20","status":"todo"},
     {"id":"m3","title":"Pilot session","date":"2026-03-05","status":"todo"}]'::jsonb),
  ('p4', '<USER_ID>', 'SA/J Perfume Booth Launch', 'Sharifu', 'done', '2025-12-20', '2026-01-08', 100, '2026-01-08', '{Brand,Retail}', '{S,B}',
   '[{"id":"m1","title":"Booth design approved","date":"2025-12-26","status":"done"},
     {"id":"m2","title":"Print + packaging","date":"2026-01-03","status":"done"},
     {"id":"m3","title":"Soft launch","date":"2026-01-08","status":"done"}]'::jsonb)
on conflict (id) do nothing;
