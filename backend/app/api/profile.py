from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import text

from app.database.connection import get_db

router = APIRouter(
    prefix="/api/profile",
    tags=["Profile"]
)


@router.get("/name")
def get_profile_name(db: Session = Depends(get_db)):

    query = text("""
        SELECT name
        FROM personal_information
        ORDER BY insert_time DESC
        LIMIT 1
    """)

    result = db.execute(query).mappings().first()

    if result is None:
        raise HTTPException(
            status_code=404,
            detail="Profile not found"
        )

    return {"name": result["name"]}