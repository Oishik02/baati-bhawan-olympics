import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from dotenv import load_dotenv
from database import engine, Base
from routers import players, events, leaderboard, registrations, rules, auth

load_dotenv()

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Baati Bhawan Olympics API",
    description="The most prestigious sporting event Rajasthan has never officially hosted.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(players.router)
app.include_router(events.router)
app.include_router(leaderboard.router)
app.include_router(registrations.router)
app.include_router(rules.router)


@app.get("/health")
def health():
    return {"status": "alive", "ghee_level": "maximum"}


# Serve React frontend static files
DIST_DIR = os.path.join(os.path.dirname(__file__), "..", "frontend", "dist")

if os.path.exists(DIST_DIR):
    app.mount("/assets", StaticFiles(directory=os.path.join(DIST_DIR, "assets")), name="assets")

    @app.get("/{full_path:path}")
    def serve_frontend(full_path: str):
        return FileResponse(os.path.join(DIST_DIR, "index.html"))
