from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from database import get_db
import models
import schemas

router = APIRouter(prefix="/api/registrations", tags=["registrations"])


@router.post("/", response_model=schemas.RegistrationOut, status_code=201)
def register(reg: schemas.RegistrationCreate, db: Session = Depends(get_db)):
    db_reg = models.Registration(**reg.model_dump())
    db.add(db_reg)
    db.commit()
    db.refresh(db_reg)
    return db_reg


@router.get("/", response_model=List[schemas.RegistrationOut])
def get_registrations(db: Session = Depends(get_db)):
    return db.query(models.Registration).order_by(models.Registration.created_at.desc()).all()
