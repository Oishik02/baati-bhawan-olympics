# 🏅 Baati Bhawan Olympics (BBO)

> Where Glory Meets Ghee. Citius. Altius. Zyada Khana.

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS + Framer Motion
- **Backend**: FastAPI (Python)
- **Database**: PostgreSQL

## Project Structure

```
BBO/
├── backend/          # FastAPI server
│   ├── main.py
│   ├── models.py
│   ├── schemas.py
│   ├── database.py
│   ├── seed.py       # Run once to populate DB
│   ├── routers/
│   └── .env          # ← Add your DB credentials here
└── frontend/         # React app
    └── src/
        ├── pages/
        └── components/
```

## Setup

### 1. Database — Add Your Credentials

Edit `backend/.env`:

```
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DATABASE_NAME
FRONTEND_URL=http://localhost:5173
```

### 2. Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python seed.py            # Seed DB (run once)
uvicorn main:app --reload
```

Backend runs at: http://localhost:8000
API docs: http://localhost:8000/docs

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: http://localhost:5173

## Features

- **Hero** — Grand entrance with flame particles and parallax
- **Players** — 10 athlete profiles with stats, special moves, and battle cries
- **Events (Arena)** — All 10 sports with filters and status tracking
- **Leaderboard** — Live standings with podium and medal tally
- **Royal Decree** — 10 sacred Niyams with expandable details
- **Timeline** — Event schedule with animated vertical timeline
- **Registration** — Funny form for BBO registration

## Admin: Adding Scores

```bash
# POST /api/leaderboard/scores
curl -X POST http://localhost:8000/api/leaderboard/scores \
  -H "Content-Type: application/json" \
  -d '{"player_id": 1, "event_id": 1, "points": 10, "rank": 1}'
```

## Admin: Updating Player Photos

```bash
# PUT /api/players/{id}
curl -X PUT http://localhost:8000/api/players/1 \
  -H "Content-Type: application/json" \
  -d '{"photo_url": "https://your-photo-url.jpg"}'
```

---

*Jai Baati Bhawan! 🔥*
