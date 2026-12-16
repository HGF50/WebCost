-- Briefs projet envoyés depuis le formulaire WebCost
CREATE TABLE IF NOT EXISTS briefs (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL,
  project_type TEXT NOT NULL,
  sector TEXT NOT NULL,
  goal TEXT NOT NULL,
  features TEXT NOT NULL, -- JSON array
  budget TEXT NOT NULL,
  timeline TEXT NOT NULL,
  name TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  details TEXT NOT NULL DEFAULT '',
  ip TEXT NOT NULL DEFAULT '',
  user_agent TEXT NOT NULL DEFAULT ''
);

CREATE INDEX IF NOT EXISTS idx_briefs_created_at ON briefs(created_at DESC);
