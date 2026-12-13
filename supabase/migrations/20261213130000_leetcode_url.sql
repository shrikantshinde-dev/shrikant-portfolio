-- LeetCode profile link, shown on Home, Contact and the footer.
alter table public.site_settings
  add column if not exists leetcode_url text not null default '';

update public.site_settings
set leetcode_url = 'https://leetcode.com/u/scshinde9096/',
    github_url = 'https://github.com/shrikantshinde-dev'
where id = 1;
