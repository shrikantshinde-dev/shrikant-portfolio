-- Projects from github.com/shrikantshinde-dev (replaces the earlier shrikantbuilds set).
-- Also points the profile GitHub link and capability project links at these projects.

begin;

delete from public.projects;

insert into public.projects (
  slug, title, summary, role, year, category, stack, cover_path, body_md, github_url, live_url, sort_order, published
) values
(
  'bank-of-tsp',
  'Bank of TSP',
  'Full-stack banking product: React frontend and Spring Boot microservices for accounts, customers and transactions.',
  'Full-stack developer',
  '2024',
  'Full-stack',
  array['Java', 'Spring Boot', 'React', 'MySQL', 'Tailwind CSS', 'Docker'],
  '',
  $p$A banking application with user onboarding, accounts, deposits, withdrawals, transfers and admin views.

## Backend — Spring Boot microservices

- **API Gateway** routing requests to services
- **Service Registry** (Eureka) for service discovery
- **Account service** — accounts, balances and transactions (JPA, MySQL, Dockerfile)
- **Customer management service** — customer profiles and records
- Spring Cloud Config, JPA repositories, global exception handling

## Frontend — React + Tailwind CSS

- Registration and login
- User and admin dashboards
- Deposit, withdraw and transfer money
- Account search and management, transaction history

**Frontend repo:** [Bank-of-TSP](https://github.com/shrikantshinde-dev/Bank-of-TSP)$p$,
  'https://github.com/shrikantshinde-dev/Bank-of-TSP-Backend',
  '',
  1,
  true
),
(
  'handmade-india',
  'Handmade India',
  'Marketplace for handmade products: React storefront plus Spring Boot microservices for customers, sellers, catalog and orders.',
  'Full-stack developer',
  '2024',
  'Full-stack',
  array['React', 'Material UI', 'Java', 'Spring Boot', 'MySQL'],
  '',
  $p$An e-commerce experience for artisans and handmade products.

## Frontend — React

- Product browsing, cart and checkout flow
- Material UI components, carousels and toasts
- Maps with Leaflet and an India states map for regional crafts
- Firebase integration and an in-app chatbot widget

## Backend — Spring Boot microservices

- API Gateway and Eureka service registry
- Customer, Seller, Order, User and Product-catalog services
- JPA with MySQL$p$,
  'https://github.com/shrikantshinde-dev/HandmadeIndia',
  '',
  2,
  true
),
(
  'low-level-system-design',
  'Low-Level System Design',
  'SOLID principles explained with a runnable Document Editor in Java.',
  'Author',
  '2026',
  'System Design',
  array['Java'],
  '',
  $p$Structured notes and runnable examples for low-level system design (LLD) practice.

## What's inside

- One note per SOLID principle: Single responsibility, Open/closed, Liskov substitution, Interface segregation, Dependency inversion
- A Document Editor example in Java that applies all five
- Separation of concerns — model vs persistence vs editor
- Extending behaviour without modifying core classes

Run it with javac Main.java && java Main inside solid-properties/.$p$,
  'https://github.com/shrikantshinde-dev/low-level-system-design',
  '',
  3,
  true
),
(
  'accident-detection-cnn',
  'Accident Detection using CNN',
  'Deep-learning model that detects road accidents in images and video, served through a Flask web app.',
  'Developer',
  '2023',
  'Machine Learning',
  array['Python', 'TensorFlow', 'Flask', 'Jupyter', 'Docker'],
  'https://raw.githubusercontent.com/shrikantshinde-dev/Accident-Detection-CNN/HEAD/demo.png',
  $p$A CNN trained on a custom dataset of accident scenarios predicts whether an image or video frame contains an accident — useful for monitoring traffic cameras and CCTV.

## Highlights

- CNN model trained in a Jupyter notebook and saved as trained_model.h5
- Flask web app: upload a video and see the detection result
- Demo videos for accident and no-accident cases
- Dockerfile for running it anywhere

**Timeline:** Aug 2022 – Mar 2023$p$,
  'https://github.com/shrikantshinde-dev/Accident-Detection-CNN',
  '',
  4,
  true
),
(
  'sign-language-detection',
  'Sign Language Detection',
  'Recognises hand gestures from a webcam and turns them into sign-language words in real time.',
  'Developer',
  '2024',
  'Machine Learning',
  array['Python', 'OpenCV', 'TensorFlow', 'cvzone', 'Teachable Machine'],
  '',
  $p$Uses OpenCV, the cvzone hand-tracking library and a model trained with Google's Teachable Machine to read hand gestures from a webcam and label them as sign language.

## How it works

- datacollection.py captures cropped hand images for each sign
- Teachable Machine trains a Keras model on those images
- sign_language_detection.py runs live detection and draws the predicted word on screen

**Timeline:** Jan 2024$p$,
  'https://github.com/shrikantshinde-dev/Sign-Language-Detection',
  '',
  5,
  true
);

update public.skills set project_slugs = array['bank-of-tsp', 'handmade-india'],
  usage = 'Spring Boot microservices, REST APIs and data models — plus Python and Frappe in production.'
  where name = 'Backend development';
update public.skills set project_slugs = array['low-level-system-design', 'bank-of-tsp', 'handmade-india'],
  usage = 'Low-level design with SOLID principles, and service boundaries for microservice systems.'
  where name = 'System design';
update public.skills set project_slugs = array['accident-detection-cnn', 'sign-language-detection']
  where name = 'Machine learning & AI agents';

update public.site_settings set github_url = 'https://github.com/shrikantshinde-dev' where id = 1;

commit;

select slug, title from public.projects order by sort_order;
