-- Superseded in part by content_update_2026_12_13.sql (projects, capabilities, fields of experience).
-- Real portfolio content. Run AFTER migrations/20261110120000_init.sql.
-- Replaces the dummy seed rows. Safe to re-run: it clears the content tables first.
-- Sources: the previous live site (ElasticRun roles, Control Tower, skills)
-- and shrikantshindep.netlify.app (education, internships, ML projects, certifications).

begin;

delete from public.posts;
delete from public.system_designs;
delete from public.skills;
delete from public.experience;
delete from public.projects;

insert into public.site_settings (
  id, name, role_line, headline, intro, location, about_md, interests,
  github_url, linkedin_url, email, resume_path, photo_path,
  seo_title, seo_description, trash_md, path_stops
) values (
  1,
  'Shrikant Shinde',
  'Associate Developer',
  'Designing, building and scaling real-world systems.',
  'Designing, building and scaling real-world systems in Supply Chain, Logistics and Platform Engineering.',
  'Pune, India',
  $about$Curious engineer and system builder. I like hard operational problems when the answer can stay simple. Right now that work is the supply chain control tower at ElasticRun: shipment visibility, alerts, and the systems around them.

I'm a motivated and versatile engineer, always eager to take on new challenges. I care about delivering high-quality results, keep a growth mindset, and enjoy learning whatever the problem needs — from backend services to machine learning.

I studied Computer Science and Engineering at MIT Academy of Engineering, Pune, graduating with a 9.26 CGPA.

## Certifications

- [IBM Full Stack Software Developer](https://www.credly.com/badges/50185da2-6652-4384-a9ec-e345b1c2587a/public_url) — Nov 2023
- [AWS Academy Graduate — Cloud Foundations](https://www.credly.com/badges/db98a809-3ff3-4e73-ab79-003293b4dd5c/public_url) — Oct 2023
- [AWS Academy Graduate — Machine Learning Foundations](https://www.credly.com/go/DNfGycBa) — Oct 2023
- [Microsoft Azure Fundamentals](https://www.credly.com/badges/168c88df-03f5-44af-aa5b-0940e36e336e/public_url) — Dec 2023
- Oracle Certified — Aug 2025$about$,
  array['Coffee', 'System Design', 'Running'],
  'https://github.com/shrikantbuilds',
  '',
  'scshinde9096@gmail.com',
  '',
  'https://shrikantshindep.netlify.app/static/media/HeroImage.b90bc212e49fd3c32ca4.png',
  'Shrikant Shinde · Associate Developer',
  'Shrikant Shinde designs, builds and scales real-world systems in supply chain, logistics and platform engineering.',
  '',
  '[
    {"label":"Web Development Intern","detail":"Jan 2025 – Jul 2025","href":"/experience"},
    {"label":"Associate Software Developer","detail":"Jul 2025 – Now","href":"/experience"},
    {"label":"About","detail":"More context","href":"/about"}
  ]'::jsonb
)
on conflict (id) do update set
  name = excluded.name,
  role_line = excluded.role_line,
  headline = excluded.headline,
  intro = excluded.intro,
  location = excluded.location,
  about_md = excluded.about_md,
  interests = excluded.interests,
  github_url = excluded.github_url,
  linkedin_url = excluded.linkedin_url,
  email = excluded.email,
  resume_path = excluded.resume_path,
  photo_path = excluded.photo_path,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  trash_md = excluded.trash_md,
  path_stops = excluded.path_stops;

insert into public.projects (
  slug, title, summary, role, year, category, stack, body_md, github_url, sort_order, published
) values
(
  'control-tower',
  'Control Tower',
  'Realtime logistics visibility for shipment tracking, alerts, and SLA monitoring.',
  'Associate Software Developer',
  '2025',
  'Platform',
  array['Python', 'Frappe', 'JavaScript', 'Grafana', 'Docker'],
  $p$Supply chain control tower built at ElasticRun.

## What it does

- Shipment visibility across the logistics network
- Alerts when shipments drift from plan
- SLA monitoring so risk is visible instead of implied

## My part

Building the control tower, the FTMS integration, and the observability systems around it.

Public detail only — internal specifics are left out.$p$,
  '',
  1,
  true
),
(
  'sign-language-detection',
  'Sign Language Detection',
  'Recognises hand gestures from a webcam and interprets them as sign language.',
  'Developer',
  '2024',
  'Machine Learning',
  array['Python', 'OpenCV', 'cvzone', 'Teachable Machine'],
  $p$Sign-Language-Detection uses OpenCV, the cvzone library, and Google's Teachable Machine to recognise hand gestures captured through a webcam and interpret them as sign language.

## Highlights

- Live hand-gesture recognition from a webcam feed
- Capture and save gesture images for training new sign symbols
- Model trained with Teachable Machine and served through OpenCV

**Timeline:** Jan 2024$p$,
  '',
  2,
  true
),
(
  'accident-detection-cnn',
  'Accident Detection using CNN',
  'Deep-learning model that detects road accidents from images to support traffic safety.',
  'Developer',
  '2023',
  'Machine Learning',
  array['Python', 'Flask', 'CNN', 'Computer Vision'],
  $p$Accident Detection CNN detects accidents using deep learning — specifically Convolutional Neural Networks — trained to classify images as accident or non-accident.

## Highlights

- CNN model trained on accident imagery
- Computer-vision pipeline for traffic-safety use cases
- Flask app to run predictions

**Timeline:** Aug 2022 – Mar 2023$p$,
  'https://github.com/shrikantbuilds/accidentdetection',
  3,
  true
);

insert into public.experience (role_title, org, start_label, end_label, summary, sort_order, published)
values
  ('Associate Software Developer', 'ElasticRun', 'Jul 2025', 'Now',
   'Building Supply Chain Control Tower, FTMS integration, and observability systems.', 1, true),
  ('Web Development Intern', 'ElasticRun', 'Jan 2025', 'Jul 2025',
   'Worked on product features, UI development, and integrations.', 2, true),
  ('AIML Intern', 'AICTE – EduSkills (AWS)', 'Sep 2023', 'Nov 2023',
   $e$- Performed feature engineering: feature selection and dimensionality reduction.
- Implemented supervised and unsupervised learning, NLP, image recognition and sentiment analysis.
- Worked across data preprocessing, visualisation, model training and evaluation on AWS.$e$, 3, true),
  ('AIML Intern', 'IBM SkillsBuild', 'May 2023', 'May 2023',
   'Implemented AI algorithms such as A* for pathfinding, optimising routes and solving graph-based problems efficiently.', 4, true),
  ('B.Tech, Computer Science and Engineering', 'MIT Academy of Engineering, Pune', '2021', '2025',
   'CGPA 9.26 / 10', 5, true),
  ('HSC (XII), PCM with Electronics', 'SGM College, Karad', '', '2021',
   'Percentage 88.89%', 6, true),
  ('SSC (X)', 'Hutatma Kisan Ahir Vidyalaya, Walwa', '', '2019',
   'Percentage 80.20%', 7, true);

insert into public.skills (name, usage, project_slugs, sort_order, published)
values
  ('Backend development', 'Services behind Control Tower shipment tracking and alerts.', array['control-tower'], 1, true),
  ('System design', 'How the control tower, its API edge, and neighbouring systems fit together.', array['control-tower'], 2, true),
  ('Observability', 'Dashboards and metrics so SLA risk is visible instead of implied.', array['control-tower'], 3, true),
  ('Machine learning', 'CNN and computer-vision models for accident detection and sign-language recognition.',
   array['accident-detection-cnn', 'sign-language-detection'], 4, true);

commit;
