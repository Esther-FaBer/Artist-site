-- Series (Rosa Mystica, Tricksters Tree, ...)
CREATE TABLE IF NOT EXISTS series (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(200) NOT NULL,
  slug        VARCHAR(200) NOT NULL UNIQUE,
  description TEXT,
  cover_image TEXT
);

-- Artworks
CREATE TABLE IF NOT EXISTS artworks (
  id            SERIAL PRIMARY KEY,
  title         VARCHAR(200) NOT NULL,
  slug          VARCHAR(200) NOT NULL UNIQUE,
  year          INTEGER,
  image_url     TEXT,
  thumbnail_url TEXT,
  dimensions    TEXT,
  medium        TEXT,   -- e.g. 'Etching & Aquatint. No bleed. Edition of 10.'
  description   TEXT,   -- optional longer text; NULL when empty
  series_id     INTEGER REFERENCES series(id) ON DELETE SET NULL,
  is_set        BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE INDEX IF NOT EXISTS idx_artworks_series_id ON artworks(series_id);

-- Tags
CREATE TABLE IF NOT EXISTS tags (
  id    SERIAL PRIMARY KEY,
  name  VARCHAR(50) NOT NULL UNIQUE,
  slug  VARCHAR(50) NOT NULL UNIQUE
);

-- Posts (News page)
CREATE TABLE IF NOT EXISTS posts (
  id           SERIAL PRIMARY KEY,
  title        VARCHAR(200) NOT NULL,
  slug         VARCHAR(200) NOT NULL UNIQUE,
  body         TEXT,
  excerpt      TEXT,
  cover_image  TEXT,
  type         VARCHAR(20) NOT NULL DEFAULT 'NEWS'
               CHECK (type IN ('NEWS','PRESS','TEXT')),
  status       VARCHAR(20) NOT NULL DEFAULT 'DRAFT'
               CHECK (status IN ('DRAFT','PUBLISHED')),
  author       VARCHAR(200),
  source_url   TEXT,
  published_at TIMESTAMP
);

-- Post <-> Tag join table
CREATE TABLE IF NOT EXISTS post_tags (
  post_id INTEGER NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  tag_id  INTEGER NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, tag_id)
);

-- Bio and CV sections (About page)
CREATE TABLE IF NOT EXISTS bio (
  id            SERIAL PRIMARY KEY,
  section_type  TEXT NOT NULL CHECK (section_type IN ('BIO', 'CV')),
  heading       TEXT,
  body          TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0
);

-- Enquiries (Contact form submissions)
CREATE TABLE IF NOT EXISTS enquiries (
  id            SERIAL PRIMARY KEY,
  name          VARCHAR(200) NOT NULL,
  email         VARCHAR(200) NOT NULL,
  enquiry_type  VARCHAR(20) NOT NULL DEFAULT 'GENERAL'
                CHECK (enquiry_type IN ('GENERAL','PURCHASE','COMMISSION','PRESS')),
  message       TEXT NOT NULL,
  is_read       BOOLEAN DEFAULT FALSE,
  created_at    TIMESTAMP DEFAULT NOW()
);