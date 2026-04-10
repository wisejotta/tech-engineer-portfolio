-- Seed script for initial portfolio content
-- Run with psql after applying migration.sql

INSERT INTO "Project" ("id", "title", "description", "image", "tags", "link", "github", "featured", "sortOrder", "isPublished")
VALUES
  ('proj_audazes', 'Audazes Security Platform', 'End-to-end security operations and asset management platform for enterprise clients.', '/projects/audazes-screenshot.jpg', ARRAY['React','Node.js','PostgreSQL','WebSockets','AWS'], 'https://audazes.vip', NULL, true, 0, true),
  ('proj_goodmove', 'GoodMove Transport Platform', 'Comprehensive transport logistics solution for South Africa operators.', '/projects/goodmove-screenshot.jpg', ARRAY['Next.js','TypeScript','PostgreSQL','Google Maps API','Stripe'], 'https://goodmove.co.za', NULL, true, 1, true);

INSERT INTO "Capability" ("id", "slug", "title", "description", "color", "technologies", "sortOrder", "isPublished")
VALUES
  ('cap_frontend', 'frontend', 'Frontend Systems', 'Building responsive, performant user interfaces with modern frameworks.', 'var(--primary)', '[{"name":"React","level":95},{"name":"Next.js","level":90},{"name":"TypeScript","level":92}]'::jsonb, 0, true),
  ('cap_backend', 'backend', 'Backend Logic', 'Architecting scalable APIs and services with robust error handling.', 'var(--accent)', '[{"name":"Node.js","level":92},{"name":"Express","level":88},{"name":"REST APIs","level":95}]'::jsonb, 1, true);

INSERT INTO "Experience" ("id", "role", "company", "location", "period", "description", "achievements", "technologies", "link", "sortOrder", "isPublished")
VALUES
  ('exp_audazes', 'Founder & Lead Developer', 'Audazes Security', 'South Africa / Remote', '2023 - Present', 'Founded and built a comprehensive security operations and asset management platform.', ARRAY['Architected real-time security monitoring with WebSocket-based alerts','Built GPS-integrated asset tracking serving multiple client sites'], ARRAY['React','Node.js','PostgreSQL','WebSockets','AWS'], 'https://audazes.vip', 0, true);

INSERT INTO "Education" ("id", "degree", "major", "university", "period", "highlights", "sortOrder", "isPublished")
VALUES
  ('edu_cput', 'Diploma in Information Technology', 'Software Engineering', 'Cape Peninsula University of Technology', '2018 - 2020', ARRAY['Built full-stack coursework projects with relational databases and REST APIs','Focused on software architecture, OOP, and systems analysis'], 0, true);

INSERT INTO "ContactLink" ("id", "label", "value", "href", "copyable", "sortOrder", "isPublished")
VALUES
  ('contact_email', 'Email', 'jetro@dacosta.dev', 'mailto:jetro@dacosta.dev', true, 0, true),
  ('contact_github', 'GitHub', '@jetrodacosta', 'https://github.com/jetrodacosta', false, 1, true);
