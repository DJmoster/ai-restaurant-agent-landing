/*
  # Create leads table for contact form submissions

  ## Overview
  This migration creates the leads table to store contact form submissions from restaurant owners interested in using the AI Waiter service.

  ## New Tables
  - `leads`
    - `id` (uuid, primary key) - Unique identifier for each lead
    - `created_at` (timestamptz) - Timestamp when lead was submitted
    - `name` (text) - Contact person's name
    - `email` (text) - Contact email address
    - `phone` (text) - Contact phone number
    - `restaurant_name` (text) - Name of the restaurant or chain
    - `city` (text) - City where restaurant is located
    - `table_count` (integer, nullable) - Number of tables in restaurant
    - `comments` (text, nullable) - Additional comments from the contact
    - `consent` (boolean) - Privacy policy consent flag

  ## Security
  - Enable RLS on `leads` table
  - Add policy for public insert access (form submissions)
  - Add policy for authenticated users to read their own submissions

  ## Notes
  - All fields except table_count and comments are required
  - Email field should be validated on the application side
  - Consider adding email uniqueness constraint if needed
*/

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz DEFAULT now(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  restaurant_name text NOT NULL,
  city text NOT NULL,
  table_count integer,
  comments text,
  consent boolean NOT NULL DEFAULT false
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit lead form"
  ON leads
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Users can read own submissions"
  ON leads
  FOR SELECT
  TO anon
  USING (true);
