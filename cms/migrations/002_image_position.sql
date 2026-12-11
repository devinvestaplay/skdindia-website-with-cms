-- 002_image_position.sql — image focal point for company and project cards.
-- Stores the Tailwind object-position class (e.g. 'object-[50%_18%]') used by
-- the site's card images. Nullable; the site falls back to 'object-center'
-- when empty. Added for the SKD India repo (2026-12-09): the repo's
-- src/data/companies.ts and src/data/projects.ts both carry imagePosition.
ALTER TABLE companies ADD COLUMN image_position VARCHAR(120) NULL AFTER image_caption;
ALTER TABLE projects ADD COLUMN image_position VARCHAR(120) NULL AFTER image_caption;
