-- Trip feedback from the /feedback page.
-- Apply with: npx wrangler d1 execute nownow-tours-db --remote --file=./database/migrations/002_trip_feedback.sql
-- (The feedback function also creates this table automatically on first use.)
CREATE TABLE IF NOT EXISTS trip_feedback (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  trip TEXT NOT NULL,
  name TEXT,
  contact TEXT,
  overall INTEGER,
  value_for_money INTEGER,
  recommend INTEGER,
  best_moment TEXT,
  improve TEXT,
  testimonial_consent TEXT,
  answers TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_trip_feedback_trip ON trip_feedback (trip);
