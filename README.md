# TVA Temporal Monitor (MCU Multiverse Project)

A full-stack, MCU-inspired Time Variance Authority (TVA) monitor application. This project simulates a vintage CRT terminal interface used to track sacred and fractured timelines, powered by a React frontend, an Express backend API, and an SQLite database.

---

## 🚀 Tech Stack

- **Frontend:** React, Vite, CSS (CRT scanlines, custom typography, and prop-replica design)
- **Backend:** Node.js, Express.js, CORS
- **Database:** SQLite (`sqlite3`) for relational event and variance tracking
- **Version Control:** Git (branching workflows simulating alternate multiversal timelines)

---

## 📂 Project Structure

```text
mcu-multiverse/
│
├── universe.txt         # Flat text record of baseline/alternate events
└── tva-monitor/         # Full-stack React & Express application
    ├── server.js        # Express API server connecting to SQLite
    ├── init_db.js       # Automated DB migration script (scrapes universe.txt)
    ├── tva_records.db   # SQLite database file
    └── src/
        ├── App.jsx      # Main React component with async API fetch & state handling
        └── App.css      # CRT monitor styling, animations, and responsive layout
```

---

## ⚙️ Installation & Setup

Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### 1. Clone the Repository & Navigate to the App

```bash
git clone https://github.com/your-username/mcu-multiverse.git
cd mcu-multiverse/tva-monitor
```

### 2. Install Dependencies

Install the required packages for the application:

```bash
npm install
npm install sqlite3 express cors
```

### 3. Initialize the SQLite Database

Run the automated migration script to parse `universe.txt` and seed the database tables:

```bash
node init_db.js
```

---

## 🖥️ Running the Application

To run the full-stack application, you need to start both the backend API and the frontend development server simultaneously.

**Terminal 1: Start the Backend API**

```bash
node server.js
```

The mainframe API will broadcast on `http://localhost:3001`.

**Terminal 2: Start the Frontend UI**

Open a second terminal window, navigate to the `tva-monitor` directory, and run:

```bash
npm run dev
```

Open your browser and navigate to the local Vite URL (typically `http://localhost:5173`) to view the live TVA Temporal Monitor interface.

---

## 🌿 Git Multiverse Workflow

This repository utilizes Git branching to manage alternate timelines:

- `main` — The Sacred Timeline, containing secure historical logs.
- `nexus-event-collapse` — An alternate branch capturing multiversal fractures and variant payloads.

To switch between realities:

```bash
git checkout main
git checkout nexus-event-collapse
```

---

## 📜 License

Add your license of choice here (e.g., MIT).
