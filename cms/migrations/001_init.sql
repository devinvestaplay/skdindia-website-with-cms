-- 001_init.sql — SKD India CMS, initial schema.
-- MySQL 8 / MariaDB 10.6+. All tables utf8mb4.
-- Convention: `published` (draft/published) + `verified` gate what the
-- public API returns. `status` on projects is ongoing/upcoming/delivered;
-- a delivered development must live in delivered_projects, never as a
-- featured project with status=delivered.

CREATE TABLE IF NOT EXISTS schema_migrations (
  filename VARCHAR(255) PRIMARY KEY,
  applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS admins (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(120) NOT NULL DEFAULT 'SKD Admin',
  role ENUM('admin', 'editor') NOT NULL DEFAULT 'admin',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS companies (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  slug VARCHAR(150) NOT NULL UNIQUE,
  legal_name VARCHAR(250) NULL,
  `type` ENUM('development', 'advisory', 'other') NOT NULL DEFAULT 'other',
  tagline VARCHAR(120) NULL,
  description TEXT NULL,
  focus_json JSON NULL,
  website_url VARCHAR(500) NULL,
  website_label VARCHAR(200) NULL,
  website_verified TINYINT(1) NOT NULL DEFAULT 0,
  logo_url VARCHAR(500) NULL,
  image_url VARCHAR(500) NULL,
  image_caption VARCHAR(500) NULL,
  cta VARCHAR(120) NULL,
  status ENUM('draft', 'published') NOT NULL DEFAULT 'draft',
  verified TINYINT(1) NOT NULL DEFAULT 0,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS projects (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(250) NOT NULL,
  slug VARCHAR(150) NOT NULL UNIQUE,
  company_id INT UNSIGNED NULL,
  location VARCHAR(250) NULL,
  status ENUM('ongoing', 'upcoming', 'delivered') NOT NULL DEFAULT 'ongoing',
  status_label VARCHAR(120) NULL,
  description TEXT NULL,
  image_url VARCHAR(500) NULL,
  image_caption VARCHAR(500) NULL,
  external_url VARCHAR(500) NULL,
  internal_href VARCHAR(250) NULL,
  external_link TINYINT(1) NOT NULL DEFAULT 0,
  facts_json JSON NULL,
  approvals VARCHAR(500) NULL,
  amenities_json JSON NULL,
  featured TINYINT(1) NOT NULL DEFAULT 0,
  featured_order INT NOT NULL DEFAULT 0,
  is_demo TINYINT(1) NOT NULL DEFAULT 0,
  demo_note VARCHAR(500) NULL,
  published TINYINT(1) NOT NULL DEFAULT 0,
  verified TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_projects_company FOREIGN KEY (company_id) REFERENCES companies (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS delivered_projects (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(250) NOT NULL,
  slug VARCHAR(150) NOT NULL UNIQUE,
  company_id INT UNSIGNED NULL,
  location VARCHAR(250) NULL,
  delivery_year INT NULL,
  delivery_date DATE NULL,
  description TEXT NULL,
  image_url VARCHAR(500) NULL,
  image_caption VARCHAR(500) NULL,
  gallery_json JSON NULL,
  completion_details TEXT NULL,
  published TINYINT(1) NOT NULL DEFAULT 0,
  verified TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_delivered_company FOREIGN KEY (company_id) REFERENCES companies (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS testimonials (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  kind ENUM('written', 'video') NOT NULL DEFAULT 'written',
  title VARCHAR(250) NULL,
  customer_name VARCHAR(200) NOT NULL,
  quote TEXT NULL,
  project_id INT UNSIGNED NULL,
  company_id INT UNSIGNED NULL,
  image_url VARCHAR(500) NULL,
  youtube_url VARCHAR(500) NULL,
  permission TINYINT(1) NOT NULL DEFAULT 0,
  published TINYINT(1) NOT NULL DEFAULT 0,
  verified TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_testimonials_project FOREIGN KEY (project_id) REFERENCES projects (id) ON DELETE SET NULL,
  CONSTRAINT fk_testimonials_company FOREIGN KEY (company_id) REFERENCES companies (id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS collaborations (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  org_name VARCHAR(200) NOT NULL,
  slug VARCHAR(150) NOT NULL UNIQUE,
  logo_url VARCHAR(500) NULL,
  wordmark TINYINT(1) NOT NULL DEFAULT 1,
  relationship VARCHAR(200) NULL,
  note VARCHAR(500) NULL,
  verified TINYINT(1) NOT NULL DEFAULT 0,
  approved TINYINT(1) NOT NULL DEFAULT 0,
  sort_order INT NOT NULL DEFAULT 0,
  published TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS leaders (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  slug VARCHAR(150) NOT NULL UNIQUE,
  role ENUM('chairman', 'director') NOT NULL DEFAULT 'director',
  designation VARCHAR(250) NULL,
  photo_url VARCHAR(500) NULL,
  message TEXT NULL,
  bio TEXT NULL,
  quote_note VARCHAR(500) NULL,
  areas_json JSON NULL,
  sort_order INT NOT NULL DEFAULT 0,
  published TINYINT(1) NOT NULL DEFAULT 0,
  verified TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
