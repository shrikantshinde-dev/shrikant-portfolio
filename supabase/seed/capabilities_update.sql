-- Core capabilities: System design covers both LLD and HLD; DevOps added after ML & AI.

begin;

update public.skills
set usage = 'Both levels: LLD — SOLID principles, design patterns and clean class design; HLD — service boundaries, APIs, data flow and scaling for microservice systems.',
    project_slugs = array['low-level-system-design', 'bank-of-tsp', 'handmade-india'],
    sort_order = 2,
    name = 'System design (LLD & HLD)'
where name in ('System design', 'System design (LLD & HLD)');

update public.skills set sort_order = 1 where name = 'Backend development';
update public.skills set sort_order = 3 where name = 'Machine learning & AI agents';

delete from public.skills where name = 'DevOps';
insert into public.skills (name, usage, project_slugs, sort_order, published) values
  ('DevOps',
   'Docker and Kubernetes on Linux to package and ship services, Git/GitHub/GitLab workflows, and monitoring with Prometheus and Grafana.',
   array['bank-of-tsp', 'accident-detection-cnn'], 4, true);

commit;

select name, sort_order from public.skills order by sort_order;
