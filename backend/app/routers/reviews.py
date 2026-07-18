from __future__ import annotations

from fastapi import APIRouter, Depends, Header, Query, status

from ..config import get_settings
from ..db import get_db
from ..errors import ReviewNotFound, UnauthorizedAdmin
from ..models import ReviewCreate, ReviewOut, ReviewStatusUpdate
from ..services import reviews as reviews_service

router = APIRouter(tags=["reviews"])


def _verify_passcode(passcode: str | None) -> None:
    s = get_settings()
    if not passcode or passcode != s.admin_passcode:
        raise UnauthorizedAdmin()


@router.post("/reviews", response_model=ReviewOut, status_code=201)
async def submit_review(payload: ReviewCreate, db=Depends(get_db)):
    # Customers submit reviews, status is set to Pending inside the service.
    return await reviews_service.create_review(db, payload)


@router.get("/reviews/public", response_model=list[ReviewOut])
async def get_approved_reviews(db=Depends(get_db)):
    # Public route: only approved reviews visible to visitors.
    return await reviews_service.get_reviews(db, status="Approved")


@router.get("/reviews", response_model=list[ReviewOut])
async def get_admin_reviews(
    status: str | None = None,
    passcode: str | None = Query(None, alias="passcode"),
    x_admin_passcode: str | None = Header(None, alias="X-Admin-Passcode"),
    db=Depends(get_db),
):
    # Verify passcode either via Query parameter or Custom Header
    _verify_passcode(passcode or x_admin_passcode)
    return await reviews_service.get_reviews(db, status=status)


@router.patch("/reviews/{review_id}", response_model=ReviewOut)
async def update_review(
    review_id: str,
    payload: ReviewStatusUpdate,
    passcode: str | None = Query(None, alias="passcode"),
    x_admin_passcode: str | None = Header(None, alias="X-Admin-Passcode"),
    db=Depends(get_db),
):
    # Verify passcode either via Query parameter or Custom Header
    _verify_passcode(passcode or x_admin_passcode)

    if payload.status not in ["Approved", "Rejected", "Pending"]:
        raise ValueError("Invalid status. Must be 'Approved', 'Rejected', or 'Pending'.")

    review = await reviews_service.update_review_status(db, review_id, payload.status)
    if not review:
        raise ReviewNotFound(f"No review found with id '{review_id}'")

    return review
