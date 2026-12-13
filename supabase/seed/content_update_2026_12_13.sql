-- NOTE: the projects section here is superseded by projects_shrikantshinde_dev.sql (run that after this file).
-- Content update (Dec 2026). Run after migrations/20261213120000_domains.sql.
-- Projects become personal work from github.com/shrikantbuilds (Control Tower removed),
-- capabilities are narrowed to three, and fields of experience are added.

begin;

-- Projects: personal work only ------------------------------------------------
delete from public.projects;

insert into public.projects (
  slug, title, summary, role, year, category, stack, body_md, github_url, live_url, sort_order, published
) values
(
  'portfolio-platform',
  'Portfolio Platform',
  'This site: a Next.js portfolio with a Supabase backend and an in-page admin editor.',
  'Solo developer',
  '2026',
  'Web App',
  array['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL'],
  $p$The portfolio you're reading. Every word on it comes from a database I can edit in place.

## Highlights

- Next.js App Router with server-rendered pages and short caching
- Supabase Postgres with row-level security: visitors read, only the admin writes
- Email-link admin login and inline Edit / Add buttons on every page
- Dark and light themes, mobile dock navigation, ⌘K search$p$,
  'https://github.com/shrikantbuilds/shrikant-portfolio',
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
  '',
  2,
  true
),
(
  'ai-fitness-chatbot',
  'AI Fitness Coach Chatbot',
  'Flask web app where you chat with a GPT-powered fitness coach.',
  'Developer',
  '2023',
  'AI',
  array['Python', 'Flask', 'OpenAI', 'HTML'],
  $p$A chat app that answers fitness questions in the voice of a coach.

## How it works

- Flask serves the chat UI and a /chatbot endpoint
- Each message is sent to an OpenAI GPT model with a fitness-coach prompt
- The reply comes back as JSON and is shown in the conversation$p$,
  'https://github.com/shrikantbuilds/chat-with-any-one',
  '',
  3,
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
  '',
  4,
  true
),
(
  'portfolio-v1-react',
  'Portfolio v1 (React)',
  'My earlier portfolio — skills, certifications, experience and projects — built with React and deployed on Netlify.',
  'Solo developer',
  '2023',
  'Web App',
  array['React', 'JavaScript', 'CSS'],
  $p$The first version of my portfolio, with sections for skills, certifications, experience, projects and education.$p$,
  'https://github.com/shrikantbuilds/myportfolio',
  'https://shrikantshindep.netlify.app/',
  5,
  true
),
(
  'day-planner',
  'Day Planner',
  'A single-page day planner built with HTML, CSS and JavaScript.',
  'Developer',
  '2023',
  'Web App',
  array['HTML', 'CSS', 'JavaScript'],
  $p$A lightweight planner page for organising the day, built without frameworks.$p$,
  'https://github.com/shrikantbuilds/dayplanner',
  '',
  6,
  true
),
(
  'person-search',
  'Person Search',
  'Static web page for searching people and browsing a photo gallery.',
  'Developer',
  '2023',
  'Web App',
  array['HTML', 'CSS', 'JavaScript'],
  $p$A small static site with a person search and a photo gallery.$p$,
  'https://github.com/shrikantbuilds/myfamily',
  '',
  7,
  true
),
(
  'java-desktop-apps',
  'Java Desktop Apps',
  'Consumer Loan Assistant and Home Inventory Manager — two Java applications.',
  'Developer',
  '2022',
  'Java',
  array['Java'],
  $p$Two Java applications from my early programming work:

- **Consumer Loan Assistant** — works out loan payments
- **Home Inventory Manager** — keeps track of household items$p$,
  'https://github.com/shrikantbuilds/java-project',
  '',
  8,
  true
);

-- Core capabilities ------------------------------------------------------------
delete from public.skills;

insert into public.skills (name, usage, project_slugs, sort_order, published) values
  ('Backend development',
   'APIs, data models and integrations with Python, Frappe and Spring.',
   array['portfolio-platform', 'ai-fitness-chatbot'], 1, true),
  ('System design',
   'Designing how services, data and integrations fit together on logistics platforms.',
   array['portfolio-platform'], 2, true),
  ('Machine learning & AI agents',
   'Computer-vision models, LLM chatbots and AI agents, built with modern AI tooling.',
   array['accident-detection-cnn', 'sign-language-detection', 'ai-fitness-chatbot'], 3, true);

-- Fields of experience -----------------------------------------------------------
delete from public.domains;

insert into public.domains (title, summary, highlights, sort_order, published) values
  ('Logistics platforms',
   'Hands-on knowledge of logistics platforms across the whole shipment journey.',
   array['First mile', 'Middle mile', 'Last mile'], 1, true),
  ('Onboarding platforms',
   'Onboarding platforms that take users and partners from sign-up to active.',
   array['Sign-up and verification flows', 'Document collection and approvals', 'Status tracking until go-live'], 2, true),
  ('Attendance & LMS systems',
   'Experience with attendance tracking and learning-management systems.',
   array['Attendance capture and reporting', 'Courses, enrolments and progress tracking'], 3, true);

commit;

select (select count(*) from public.projects) as projects,
       (select count(*) from public.skills) as capabilities,
       (select count(*) from public.domains) as fields;
