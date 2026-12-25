-- Q99 follow-up (25 Dec 2026): the mental-health FAQ and disclaimer also
-- carried the old iCall number; same Tele-MANAS 14416 line as 0038.
update public.disease_pages
set faqs = replace(faqs::text, 'call iCall at 9152987821', 'call Tele-MANAS on 14416 (free, 24×7)')::jsonb,
    disclaimer = replace(disclaimer, 'call iCall: 9152987821', 'call Tele-MANAS on 14416 (free, 24×7)')
where slug = 'mental-health' and (faqs::text like '%iCall at 9152987821%' or disclaimer like '%iCall: 9152987821%');
