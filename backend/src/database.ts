import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(__dirname, '../../database/biodiversity.db');
let db: Database.Database;

export function initDatabase() {
  db = new Database(dbPath);
  
  // Create tables
  db.exec(`
    CREATE TABLE IF NOT EXISTS datasets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      filename TEXT NOT NULL,
      uploaded_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      row_count INTEGER,
      status TEXT DEFAULT 'processing'
    );

    CREATE TABLE IF NOT EXISTS biodiversity_data (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      dataset_id INTEGER,
      species_name TEXT,
      location TEXT,
      latitude REAL,
      longitude REAL,
      population INTEGER,
      threat_level TEXT,
      habitat_type TEXT,
      observed_date TEXT,
      FOREIGN KEY (dataset_id) REFERENCES datasets(id)
    );

    CREATE TABLE IF NOT EXISTS analysis_results (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      dataset_id INTEGER,
      analysis_type TEXT,
      results TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (dataset_id) REFERENCES datasets(id)
    );

    CREATE TABLE IF NOT EXISTS suggestions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      dataset_id INTEGER,
      region TEXT,
      priority_level TEXT,
      suggestion_text TEXT,
      category TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (dataset_id) REFERENCES datasets(id)
    );
  `);

  console.log('Database initialized successfully');
}

export function getDatabase() {
  return db;
}