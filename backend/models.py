from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, Boolean, Float
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from database import Base


class Player(Base):
    __tablename__ = "players"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    nickname = Column(String(100), nullable=False)
    title = Column(String(200), nullable=False)
    from_city = Column(String(100), nullable=False)
    bio = Column(Text, nullable=False)
    photo_url = Column(String(500), nullable=True)
    jersey_number = Column(Integer, nullable=True)
    special_move = Column(String(200), nullable=True)
    weakness = Column(String(200), nullable=True)
    battle_cry = Column(String(300), nullable=True)
    password_hash = Column(String(500), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    scores = relationship("Score", back_populates="player")


class Event(Base):
    __tablename__ = "events"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(200), nullable=False)
    slug = Column(String(100), unique=True, nullable=False)
    description = Column(Text, nullable=True)
    sport_type = Column(String(100), nullable=False)
    scheduled_date = Column(String(100), nullable=True)
    scheduled_time = Column(String(50), nullable=True)
    venue = Column(String(200), nullable=True)
    status = Column(String(50), default="upcoming")  # upcoming, ongoing, completed
    max_points = Column(Integer, default=10)
    icon = Column(String(100), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    scores = relationship("Score", back_populates="event")


class Score(Base):
    __tablename__ = "scores"

    id = Column(Integer, primary_key=True, index=True)
    player_id = Column(Integer, ForeignKey("players.id"), nullable=False)
    event_id = Column(Integer, ForeignKey("events.id"), nullable=False)
    points = Column(Float, default=0)
    rank = Column(Integer, nullable=True)
    notes = Column(String(500), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    player = relationship("Player", back_populates="scores")
    event = relationship("Event", back_populates="scores")


class Registration(Base):
    __tablename__ = "registrations"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(200), nullable=True)
    phone = Column(String(20), nullable=True)
    message = Column(Text, nullable=True)
    favorite_event = Column(String(200), nullable=True)
    daal_preference = Column(String(100), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())


class Rule(Base):
    __tablename__ = "rules"

    id = Column(Integer, primary_key=True, index=True)
    rule_number = Column(Integer, nullable=False)
    title = Column(String(300), nullable=False)
    description = Column(Text, nullable=True)
    penalty = Column(String(300), nullable=True)
