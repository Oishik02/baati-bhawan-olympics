from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from database import get_db
import models
import schemas

router = APIRouter(prefix="/api/rules", tags=["rules"])


@router.get("/", response_model=List[schemas.RuleOut])
def get_rules(db: Session = Depends(get_db)):
    return db.query(models.Rule).order_by(models.Rule.rule_number).all()
