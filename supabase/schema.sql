-- ============================================
-- Student Learning Dashboard - Supabase Schema
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create courses table
CREATE TABLE IF NOT EXISTS courses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  progress INTEGER NOT NULL DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  icon_name TEXT NOT NULL DEFAULT 'BookOpen',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public read access
CREATE POLICY "Allow public read access" ON courses
  FOR SELECT
  USING (true);

-- Seed sample data
INSERT INTO courses (title, progress, icon_name) VALUES
  ('Advanced React Patterns', 72, 'Atom'),
  ('Node.js Mastery', 45, 'Server'),
  ('MongoDB Essentials', 89, 'Database'),
  ('TypeScript Fundamentals', 63, 'FileCode');
