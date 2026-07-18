"""Pydantic v2 request/response models.

Plan output keeps the exact camelCase shape of the frontend ``Project``
interface (``mainImage`` etc.) by naming fields identically — no aliases
needed — so the wire contract matches the existing TypeScript type 1:1.
"""
from __future__ import annotations

from typing import Annotated

from pydantic import BaseModel, EmailStr, Field, StringConstraints


class SpecOut(BaseModel):
    label: str
    value: str


class PlanOut(BaseModel):
    id: str
    name: str
    location: str
    locationLink: str | None = None
    area: str
    type: str
    category: str
    year: str
    status: str
    mainImage: str
    images: list[str]
    description: str
    features: list[str]
    specs: list[SpecOut]


class SlotOut(BaseModel):
    slot_id: str
    start: str
    end: str
    label: str
    date_label: str
    available: bool = True


class PlansListOut(BaseModel):
    plans: list[PlanOut]


class PlanDetailOut(BaseModel):
    plan: PlanOut
    slots: list[SlotOut]


class BookingCreate(BaseModel):
    plan_id: str = Field(min_length=1, max_length=80)
    slot_id: str = Field(min_length=1, max_length=40)
    # strip_whitespace runs BEFORE min_length, so a whitespace-only name is
    # rejected with a 422 rather than persisted as an empty string.
    customer_name: Annotated[
        str, StringConstraints(strip_whitespace=True, min_length=1, max_length=120)
    ]
    customer_email: EmailStr


class BookingOut(BaseModel):
    booking_id: str
    plan_id: str
    plan_name: str
    slot_id: str
    start: str
    end: str
    label: str
    date_label: str
    customer_name: str
    customer_email: str
    created_at: str


class ErrorDetail(BaseModel):
    code: str
    message: str


class ErrorOut(BaseModel):
    detail: ErrorDetail


class ReviewCreate(BaseModel):
    customer_name: Annotated[
        str, StringConstraints(strip_whitespace=True, min_length=1, max_length=120)
    ]
    rating: int = Field(ge=1, le=5)
    comment: Annotated[
        str, StringConstraints(strip_whitespace=True, min_length=1, max_length=1000)
    ]
    project: str | None = None


class ReviewOut(BaseModel):
    review_id: str
    customer_name: str
    rating: int
    comment: str
    project: str | None = None
    status: str
    created_at: str


class ReviewStatusUpdate(BaseModel):
    status: Annotated[
        str, StringConstraints(strip_whitespace=True, min_length=1, max_length=20)
    ]


class ContactCreate(BaseModel):
    name: Annotated[
        str, StringConstraints(strip_whitespace=True, min_length=1, max_length=120)
    ]
    email: EmailStr
    phone: Annotated[
        str, StringConstraints(strip_whitespace=True, min_length=5, max_length=30)
    ]
    service: Annotated[
        str, StringConstraints(strip_whitespace=True, min_length=1, max_length=100)
    ]
    location: Annotated[
        str, StringConstraints(strip_whitespace=True, min_length=1, max_length=200)
    ]
    budget: Annotated[
        str | None, StringConstraints(strip_whitespace=True, max_length=100)
    ] = None
    message: Annotated[
        str, StringConstraints(strip_whitespace=True, min_length=1, max_length=2000)
    ]
    company: str | None = None  # honeypot field for spam prevention


class ContactOut(BaseModel):
    contact_id: str
    name: str
    email: str
    phone: str
    service: str
    location: str
    budget: str | None = None
    message: str
    status: str
    ip_address: str | None = None
    created_at: str


class ContactStatusUpdate(BaseModel):
    status: Annotated[
        str, StringConstraints(strip_whitespace=True, min_length=1, max_length=30)
    ]



