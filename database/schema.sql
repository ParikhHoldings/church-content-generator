-- SermonSuite — Church Content Generator
-- PostgreSQL Schema — 2026-04-03

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  clerk_id VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  subscription_tier VARCHAR(20) DEFAULT 'trial' CHECK (subscription_tier IN ('trial','solo','team')),
  trial_ends_at TIMESTAMPTZ DEFAULT (NOW() + INTERVAL '14 days'),
  stripe_customer_id VARCHAR(255),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_users_clerk_id ON users(clerk_id);

-- Church profiles (the "voice" configuration)
CREATE TABLE church_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  church_name VARCHAR(255) NOT NULL,
  pastor_name VARCHAR(255),
  denomination VARCHAR(100), -- 'Baptist (SBC)', 'Anglican', 'Presbyterian (PCA)', 'Non-denominational', etc.
  theological_tradition VARCHAR(100), -- 'Reformed', 'Arminian', 'Charismatic', 'Baptist', 'Lutheran', etc.
  bible_translation VARCHAR(20) DEFAULT 'ESV', -- 'ESV', 'NIV', 'KJV', 'NASB', 'NLT', 'CSB', etc.
  tone VARCHAR(20) DEFAULT 'conversational' CHECK (tone IN ('formal','conversational','liturgical','casual')),
  service_times TEXT, -- e.g., "Sunday 9 AM & 11 AM"
  location VARCHAR(255),
  website VARCHAR(500),
  -- Style notes (trained over time)
  style_notes TEXT, -- accumulated notes from pastor corrections
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_church_profiles_user ON church_profiles(user_id);

-- Sermon series
CREATE TABLE sermon_series (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  church_profile_id UUID REFERENCES church_profiles(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  start_date DATE,
  end_date DATE,
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Individual sermon inputs
CREATE TABLE sermons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  church_profile_id UUID REFERENCES church_profiles(id) ON DELETE CASCADE,
  series_id UUID REFERENCES sermon_series(id) ON DELETE SET NULL,
  title VARCHAR(255),
  sermon_date DATE NOT NULL,
  primary_scripture VARCHAR(100) NOT NULL, -- e.g., "John 3:16-21"
  additional_scriptures TEXT[], -- other references used
  key_points TEXT[], -- 2-5 main points
  themes TEXT[], -- tags like ['grace', 'forgiveness', 'new life']
  pastor_notes TEXT, -- additional context for the AI
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_sermons_church ON sermons(church_profile_id, sermon_date);

-- Generated content packages
CREATE TABLE content_packages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  sermon_id UUID REFERENCES sermons(id) ON DELETE CASCADE,
  church_profile_id UUID REFERENCES church_profiles(id) ON DELETE CASCADE,
  -- Generated content (all stored as text for pastor to copy/paste)
  bulletin_copy TEXT,
  social_posts JSONB, -- [{platform: 'facebook', copy: '...', type: 'scripture_teaser'}, ...]
  discussion_questions TEXT[], -- 3 questions
  ministry_email_template TEXT,
  announcement_copy TEXT[],
  -- Metadata
  model_used VARCHAR(50), -- which AI model generated this
  generated_at TIMESTAMPTZ DEFAULT NOW(),
  -- Pastor feedback
  pastor_rating INTEGER CHECK (pastor_rating BETWEEN 1 AND 5),
  pastor_feedback TEXT,
  edited BOOLEAN DEFAULT FALSE -- did pastor edit before using?
);
CREATE INDEX idx_content_packages_sermon ON content_packages(sermon_id);
CREATE INDEX idx_content_packages_church ON content_packages(church_profile_id, generated_at);

-- Content library (saved/archived packages)
CREATE TABLE content_library (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  church_profile_id UUID REFERENCES church_profiles(id) ON DELETE CASCADE,
  content_package_id UUID REFERENCES content_packages(id) ON DELETE CASCADE,
  label VARCHAR(255),
  tags TEXT[],
  archived_at TIMESTAMPTZ DEFAULT NOW()
);

-- Usage tracking (for subscription limits)
CREATE TABLE usage_log (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  action VARCHAR(50) NOT NULL, -- 'content_generated', 'social_post_copied', etc.
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_usage_log_user ON usage_log(user_id, created_at);

CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  stripe_subscription_id VARCHAR(255),
  tier VARCHAR(20),
  status VARCHAR(20),
  current_period_end TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE UNIQUE INDEX idx_subscriptions_user_id ON subscriptions(user_id);
