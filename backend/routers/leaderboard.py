from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List
from database import get_db
import models
import schemas

router = APIRouter(prefix="/api/leaderboard", tags=["leaderboard"])


@router.get("/", response_model=List[schemas.LeaderboardEntry])
def get_leaderboard(db: Session = Depends(get_db)):
    players = db.query(models.Player).all()
    leaderboard = []

    for player in players:
        scores = db.query(models.Score).filter(models.Score.player_id == player.id).all()
        total_points = sum(s.points for s in scores)
        events_played = len(scores)
        gold = sum(1 for s in scores if s.rank == 1)
        silver = sum(1 for s in scores if s.rank == 2)
        bronze = sum(1 for s in scores if s.rank == 3)

        leaderboard.append({
            "rank": 0,
            "player_id": player.id,
            "player_name": player.name,
            "player_nickname": player.nickname,
            "photo_url": player.photo_url,
            "total_points": total_points,
            "events_played": events_played,
            "gold": gold,
            "silver": silver,
            "bronze": bronze,
        })

    leaderboard.sort(key=lambda x: (-x["total_points"], -x["gold"], -x["silver"], -x["bronze"]))
    for i, entry in enumerate(leaderboard, 1):
        entry["rank"] = i

    return leaderboard


@router.post("/scores", response_model=schemas.ScoreOut, status_code=201)
def add_score(score: schemas.ScoreCreate, db: Session = Depends(get_db)):
    player = db.query(models.Player).filter(models.Player.id == score.player_id).first()
    if not player:
        raise HTTPException(status_code=404, detail="Player not found")
    event = db.query(models.Event).filter(models.Event.id == score.event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    existing = db.query(models.Score).filter(
        models.Score.player_id == score.player_id,
        models.Score.event_id == score.event_id
    ).first()
    if existing:
        for key, value in score.model_dump(exclude_unset=True).items():
            setattr(existing, key, value)
        db.commit()
        db.refresh(existing)
        return existing

    db_score = models.Score(**score.model_dump())
    db.add(db_score)
    db.commit()
    db.refresh(db_score)
    return db_score


@router.get("/scores", response_model=List[schemas.ScoreOut])
def get_all_scores(db: Session = Depends(get_db)):
    return db.query(models.Score).all()
