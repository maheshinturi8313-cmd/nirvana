from __future__ import annotations

import html
import logging
import time
from collections import defaultdict
from datetime import datetime, timezone, timedelta
from bson import ObjectId

from fastapi import APIRouter, BackgroundTasks, Depends, Request, status, Query, Header
from motor.motor_asyncio import AsyncIOMotorDatabase

from ..config import get_settings
from ..db import get_db
from ..errors import RateLimitExceeded, DatabaseError, UnauthorizedAdmin, AppError
from ..models import ContactCreate, ContactOut, ContactStatusUpdate
from ..services.email import send_contact_notifications

logger = logging.getLogger("nirvana.contact")
router = APIRouter(tags=["contact"])

# In-memory IP rate limiter tracking. Max 3 requests per IP per 60 seconds.
rate_limit_store: dict[str, list[float]] = defaultdict(list)
RATE_LIMIT_WINDOW = 60.0
RATE_LIMIT_MAX = 3


def _verify_passcode(passcode: str | None) -> None:
    s = get_settings()
    if not passcode or passcode != s.admin_passcode:
        raise UnauthorizedAdmin()


@router.post("/contact", status_code=status.HTTP_200_OK)
async def submit_contact(
    payload: ContactCreate,
    request: Request,
    background_tasks: BackgroundTasks,
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    # 1. Honeypot check for spam prevention
    if payload.company:
        logger.warning(
            "Spam detected: honeypot field 'company' was filled by bot. IP: %s",
            request.client.host if request.client else "unknown"
        )
        # Return generic success response without saving or mailing, to satisfy the bot
        return {"success": True, "message": "Request submitted successfully."}

    # 2. Rate Limiting Check
    now = time.time()
    ip = request.client.host if request.client else "unknown"
    
    # Prune old timestamps
    rate_limit_store[ip] = [t for t in rate_limit_store[ip] if now - t < RATE_LIMIT_WINDOW]
    
    if len(rate_limit_store[ip]) >= RATE_LIMIT_MAX:
        logger.warning("Rate limit exceeded for IP: %s", ip)
        raise RateLimitExceeded()
        
    rate_limit_store[ip].append(now)

    # 3. Input Sanitization
    name = html.escape(payload.name)
    email = html.escape(payload.email)
    phone = html.escape(payload.phone)
    service = html.escape(payload.service)
    location = html.escape(payload.location)
    budget = html.escape(payload.budget) if payload.budget else None
    message = html.escape(payload.message)

    created_at = datetime.now(timezone.utc).replace(microsecond=0)

    # 4. Save to Database (contacts collection)
    doc = {
        "name": name,
        "email": email,
        "phone": phone,
        "service": service,
        "location": location,
        "budget": budget,
        "message": message,
        "ip_address": ip,
        "created_at": created_at,
        "status": "New",
        "email_sent_to_admin": False,
        "email_sent_to_client": False,
    }

    try:
        result = await db.contacts.insert_one(doc)
        doc["_id"] = result.inserted_id
        logger.info("Successfully saved contact request from %s (ID: %s)", name, result.inserted_id)
    except Exception as exc:
        logger.error("Failed to insert contact request into MongoDB: %s", exc)
        raise DatabaseError()

    # 5. Send Email Notifications in Background
    # Convert created_at to ISO string for formatting function
    doc_for_email = {**doc, "created_at": created_at.isoformat()}
    background_tasks.add_task(send_contact_notifications, db, doc_for_email)

    return {"success": True, "message": "Request submitted successfully."}


@router.get("/contacts", response_model=list[ContactOut])
async def get_admin_contacts(
    passcode: str | None = Query(None, alias="passcode"),
    x_admin_passcode: str | None = Header(None, alias="X-Admin-Passcode"),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    _verify_passcode(passcode or x_admin_passcode)
    
    contacts = []
    cursor = db.contacts.find({}).sort("created_at", -1)
    async for doc in cursor:
        contacts.append({
            "contact_id": str(doc["_id"]),
            "name": doc["name"],
            "email": doc["email"],
            "phone": doc["phone"],
            "service": doc["service"],
            "location": doc["location"],
            "budget": doc.get("budget"),
            "message": doc["message"],
            "status": doc.get("status", "New"),
            "ip_address": doc.get("ip_address"),
            "created_at": doc["created_at"].isoformat() if isinstance(doc["created_at"], datetime) else str(doc["created_at"]),
        })
    return contacts


@router.patch("/contacts/{contact_id}", response_model=ContactOut)
async def update_contact_status(
    contact_id: str,
    payload: ContactStatusUpdate,
    passcode: str | None = Query(None, alias="passcode"),
    x_admin_passcode: str | None = Header(None, alias="X-Admin-Passcode"),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    _verify_passcode(passcode or x_admin_passcode)
    
    try:
        oid = ObjectId(contact_id)
    except Exception:
        raise AppError("Invalid contact ID format.")
        
    if payload.status not in ["New", "Contacted", "In Progress", "Closed"]:
        raise AppError("Invalid status value. Must be one of New, Contacted, In Progress, Closed.")
        
    result = await db.contacts.find_one_and_update(
        {"_id": oid},
        {"$set": {"status": payload.status}},
        return_document=True
    )
    if not result:
        raise AppError("Contact request not found.")
        
    return {
        "contact_id": str(result["_id"]),
        "name": result["name"],
        "email": result["email"],
        "phone": result["phone"],
        "service": result["service"],
        "location": result["location"],
        "budget": result.get("budget"),
        "message": result["message"],
        "status": result.get("status", "New"),
        "ip_address": result.get("ip_address"),
        "created_at": result["created_at"].isoformat() if isinstance(result["created_at"], datetime) else str(result["created_at"]),
    }


@router.delete("/contacts/{contact_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_contact(
    contact_id: str,
    passcode: str | None = Query(None, alias="passcode"),
    x_admin_passcode: str | None = Header(None, alias="X-Admin-Passcode"),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    _verify_passcode(passcode or x_admin_passcode)
    
    try:
        oid = ObjectId(contact_id)
    except Exception:
        raise AppError("Invalid contact ID format.")
        
    result = await db.contacts.delete_one({"_id": oid})
    if result.deleted_count == 0:
        raise AppError("Contact request not found.")


@router.get("/contacts/stats")
async def get_contact_stats(
    passcode: str | None = Query(None, alias="passcode"),
    x_admin_passcode: str | None = Header(None, alias="X-Admin-Passcode"),
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    _verify_passcode(passcode or x_admin_passcode)
    
    now = datetime.now(timezone.utc)
    today_start = datetime(now.year, now.month, now.day, tzinfo=timezone.utc)
    weekly_start = now - timedelta(days=7)
    monthly_start = now - timedelta(days=30)
    
    total = await db.contacts.count_documents({})
    today = await db.contacts.count_documents({"created_at": {"$gte": today_start}})
    weekly = await db.contacts.count_documents({"created_at": {"$gte": weekly_start}})
    monthly = await db.contacts.count_documents({"created_at": {"$gte": monthly_start}})
    
    return {
        "total": total,
        "today": today,
        "weekly": weekly,
        "monthly": monthly
    }

