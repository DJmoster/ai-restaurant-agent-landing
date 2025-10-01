/*
  # Create restaurants table for connected partners

  ## Overview
  This migration creates the restaurants table to store information about restaurants using the AI Waiter service.

  ## New Tables
  - `restaurants`
    - `id` (uuid, primary key) - Unique identifier
    - `created_at` (timestamptz) - Record creation timestamp
    - `name` (text) - Restaurant name
    - `city` (text) - City location
    - `cuisine` (text) - Type of cuisine
    - `avg_bill` (integer) - Average bill amount in UAH
    - `logo_url` (text, nullable) - URL to restaurant logo
    - `hero_image_url` (text, nullable) - URL to hero image
    - `active` (boolean) - Whether restaurant is currently active

  ## Security
  - Enable RLS on `restaurants` table
  - Add policy for public read access (display on landing page)
  - Restrict write access to authenticated admin users only

  ## Notes
  - Average bill stored in UAH (integer for simplicity)
  - Image URLs should point to properly optimized assets
*/

CREATE TABLE IF NOT EXISTS restaurants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz DEFAULT now(),
  name text NOT NULL,
  city text NOT NULL,
  cuisine text NOT NULL,
  avg_bill integer NOT NULL DEFAULT 0,
  logo_url text,
  hero_image_url text,
  active boolean DEFAULT true
);

ALTER TABLE restaurants ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active restaurants"
  ON restaurants
  FOR SELECT
  TO anon
  USING (active = true);
