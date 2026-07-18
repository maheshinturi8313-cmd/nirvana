from __future__ import annotations

from datetime import datetime, timezone
from bson import ObjectId
from motor.motor_asyncio import AsyncIOMotorDatabase
from ..models import ReviewCreate

UTC = timezone.utc


async def create_review(db: AsyncIOMotorDatabase, payload: ReviewCreate) -> dict:
    created_at = datetime.now(UTC).replace(microsecond=0)
    doc = {
        "customer_name": payload.customer_name,
        "rating": payload.rating,
        "comment": payload.comment,
        "project": payload.project,
        "status": "Pending",
        "created_at": created_at,
    }
    result = await db.reviews.insert_one(doc)
    return {
        "review_id": str(result.inserted_id),
        "customer_name": doc["customer_name"],
        "rating": doc["rating"],
        "comment": doc["comment"],
        "project": doc["project"],
        "status": doc["status"],
        "created_at": created_at.isoformat(),
    }


async def get_reviews(db: AsyncIOMotorDatabase, status: str | None = None) -> list[dict]:
    query = {}
    if status:
        query["status"] = status

    reviews = []
    cursor = db.reviews.find(query).sort("created_at", -1)
    async for doc in cursor:
        reviews.append({
            "review_id": str(doc["_id"]),
            "customer_name": doc["customer_name"],
            "rating": doc["rating"],
            "comment": doc["comment"],
            "project": doc.get("project"),
            "status": doc["status"],
            "created_at": doc["created_at"].isoformat() if isinstance(doc["created_at"], datetime) else str(doc["created_at"]),
        })
    return reviews


async def update_review_status(db: AsyncIOMotorDatabase, review_id: str, status: str) -> dict | None:
    try:
        oid = ObjectId(review_id)
    except Exception:
        return None

    result = await db.reviews.find_one_and_update(
        {"_id": oid},
        {"$set": {"status": status}},
        return_document=True
    )
    if not result:
        return None

    return {
        "review_id": str(result["_id"]),
        "customer_name": result["customer_name"],
        "rating": result["rating"],
        "comment": result["comment"],
        "project": result.get("project"),
        "status": result["status"],
        "created_at": result["created_at"].isoformat() if isinstance(result["created_at"], datetime) else str(result["created_at"]),
    }
