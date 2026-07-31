import express from 'express';
import sqlite3 from 'sqlite3';
import cors from 'cors';

const app = express();
// Allow the React frontend to communicate with this backend
app.use(cors()); 

// Connect to your new database
const db = new sqlite3.Database('./tva_records.db');

// Create the secure API endpoint
app.get('/api/events', (req, res) => {
  db.all("SELECT * FROM Timeline", [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Boot up the server on port 3001
app.listen(3001, () => {
  console.log("TVA Mainframe API securely broadcasting on http://localhost:3001");
});