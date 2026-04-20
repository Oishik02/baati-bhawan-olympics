from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime


class PlayerBase(BaseModel):
    name: str
    nickname: str
    title: str
    from_city: str
    bio: str
    photo_url: Optional[str] = None
    jersey_number: Optional[int] = None
    special_move: Optional[str] = None
    weakness: Optional[str] = None
    battle_cry: Optional[str] = None


class PlayerCreate(PlayerBase):
    pass


class PlayerUpdate(BaseModel):
    name: Optional[str] = None
    nickname: Optional[str] = None
    title: Optional[str] = None
    from_city: Optional[str] = None
    bio: Optional[str] = None
    photo_url: Optional[str] = None
    jersey_number: Optional[int] = None
    special_move: Optional[str] = None
    weakness: Optional[str] = None
    battle_cry: Optional[str] = None


class PlayerOut(PlayerBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


class EventBase(BaseModel):
    name: str
    slug: str
    description: Optional[str] = None
    sport_type: str
    scheduled_date: Optional[str] = None
    scheduled_time: Optional[str] = None
    venue: Optional[str] = None
    status: str = "upcoming"
    max_points: int = 10
    icon: Optional[str] = None


class EventCreate(EventBase):
    pass


class EventOut(EventBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


class ScoreBase(BaseModel):
    player_id: int
    event_id: int
    points: float = 0
    rank: Optional[int] = None
    notes: Optional[str] = None


class ScoreCreate(ScoreBase):
    pass


class ScoreOut(ScoreBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


class LeaderboardEntry(BaseModel):
    rank: int
    player_id: int
    player_name: str
    player_nickname: str
    photo_url: Optional[str]
    total_points: float
    events_played: int
    gold: int
    silver: int
    bronze: int


class RegistrationCreate(BaseModel):
    name: str
    email: Optional[str] = None
    phone: Optional[str] = None
    message: Optional[str] = None
    favorite_event: Optional[str] = None
    daal_preference: Optional[str] = None


class RegistrationOut(RegistrationCreate):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


class RuleOut(BaseModel):
    id: int
    rule_number: int
    title: str
    description: Optional[str]
    penalty: Optional[str]

    class Config:
        from_attributes = True
