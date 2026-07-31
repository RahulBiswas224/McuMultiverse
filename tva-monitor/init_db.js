import sqlite3 from 'sqlite3';
import fs from 'fs';

// Initialize the database file
const db = new sqlite3.Database('./tva_records.db');

db.serialize(() => {
  // 1. DDL: Create the structured table
  db.run(`CREATE TABLE IF NOT EXISTS Timeline (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    year TEXT NOT NULL,
    event_description TEXT NOT NULL,
    status_code TEXT NOT NULL
  )`);

  // Clear old data for a fresh migration
  db.run(`DELETE FROM Timeline`);

  // 2. Read the external text file
  // Using '../' because universe.txt is one folder up in the root repository
  const timelineData = fs.readFileSync('../universe.txt', 'utf-8');
  
  // Split the text file into an array of individual lines
  const lines = timelineData.split('\n').filter(line => line.trim() !== '');

  // 3. DML: Prepare the SQL Insert statement
  const insertEvent = db.prepare("INSERT INTO Timeline (year, event_description, status_code) VALUES (?, ?, ?)");

  // 4. Parse the text file and execute dynamic inserts
  lines.forEach(line => {
    // Split each line by the colon (e.g., "1945: Steve Rogers...")
    const parts = line.split(': ');
    
    if (parts.length >= 2) {
      const rawYear = parts[0].trim();
      const description = parts.slice(1).join(': ').trim(); // Rejoin in case the description has colons
      
      // Determine the TVA status code programmatically
      let statusCode = "SECURE";
      if (rawYear.includes("ALTERNATE")) statusCode = "VARIANT";
      if (rawYear.includes("END OF TIME")) statusCode = "CRITICAL";

      // Insert the parsed data into SQLite
      insertEvent.run(rawYear, description, statusCode);
    }
  });
  
  insertEvent.finalize();

  // 5. DQL: Query the database to verify the automated data
  console.log("=== TVA DATABASE MIGRATION RESULTS ===");
  db.each("SELECT id, year, status_code, event_description FROM Timeline", (err, row) => {
    if (err) console.error(err);
    console.log(`[ID: ${row.id}] [${row.year}] [${row.status_code}] -> ${row.event_description}`);
  });
});

db.close();