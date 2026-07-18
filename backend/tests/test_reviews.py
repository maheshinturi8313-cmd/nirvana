from __future__ import annotations

import asyncio
import pytest
from fastapi.testclient import TestClient


def _make_seeded_db():
    from mongomock_motor import AsyncMongoMockClient
    from app.db import ensure_indexes

    db = AsyncMongoMockClient()["nirvana_reviews_test"]

    async def setup():
        await ensure_indexes(db)

    asyncio.run(setup())
    return db


@pytest.fixture
def client(monkeypatch):
    import app.main as main_module
    from app.db import get_db

    db = _make_seeded_db()
    monkeypatch.setattr(main_module, "get_database", lambda: db)
    main_module.app.dependency_overrides[get_db] = lambda: db
    with TestClient(main_module.app) as c:
        yield c
    main_module.app.dependency_overrides.clear()


def test_submit_review(client):
    # Submit review
    payload = {
        "customer_name": "Test Client",
        "rating": 5,
        "comment": "Outstanding build quality and on time!",
        "project": "Nirvana’s Fortune Park"
    }
    r = client.post("/reviews", json=payload)
    assert r.status_code == 201
    res = r.json()
    assert res["customer_name"] == "Test Client"
    assert res["rating"] == 5
    assert res["comment"] == "Outstanding build quality and on time!"
    assert res["project"] == "Nirvana’s Fortune Park"
    assert res["status"] == "Pending"
    assert "review_id" in res
    assert "created_at" in res


def test_public_reviews_only_approved(client):
    # 1. Create a review (starts as Pending)
    client.post("/reviews", json={
        "customer_name": "Pending Guy",
        "rating": 4,
        "comment": "Nice work",
        "project": "Nirvana’s Dwarakamai"
    })

    # 2. Public endpoint should be empty
    r = client.get("/reviews/public")
    assert r.status_code == 200
    assert len(r.json()) == 0

    # 3. Fetch admin reviews to approve it
    r_admin = client.get("/reviews", headers={"X-Admin-Passcode": "NirvanaAdmin2026"})
    assert r_admin.status_code == 200
    reviews = r_admin.json()
    assert len(reviews) == 1
    review_id = reviews[0]["review_id"]

    # 4. Approve review
    r_patch = client.patch(
        f"/reviews/{review_id}",
        json={"status": "Approved"},
        headers={"X-Admin-Passcode": "NirvanaAdmin2026"}
    )
    assert r_patch.status_code == 200
    assert r_patch.json()["status"] == "Approved"

    # 5. Public endpoint should now return it
    r_pub = client.get("/reviews/public")
    assert r_pub.status_code == 200
    res_pub = r_pub.json()
    assert len(res_pub) == 1
    assert res_pub[0]["customer_name"] == "Pending Guy"


def test_admin_passcode_protection(client):
    # Submit review first
    client.post("/reviews", json={
        "customer_name": "Some Client",
        "rating": 3,
        "comment": "Average construction speed",
        "project": "Nirvana’s Manohara"
    })

    # Try accessing without passcode
    r = client.get("/reviews")
    assert r.status_code == 401

    # Try accessing with wrong passcode
    r = client.get("/reviews", headers={"X-Admin-Passcode": "wrong_passcode"})
    assert r.status_code == 401

    # Access with correct passcode in headers
    r = client.get("/reviews", headers={"X-Admin-Passcode": "NirvanaAdmin2026"})
    assert r.status_code == 200
    assert len(r.json()) == 1

    # Access with correct passcode in query param
    r = client.get("/reviews?passcode=NirvanaAdmin2026")
    assert r.status_code == 200
    assert len(r.json()) == 1


def test_reject_review(client):
    # 1. Submit review
    r_sub = client.post("/reviews", json={
        "customer_name": "Disgruntled Client",
        "rating": 1,
        "comment": "Terrible service!",
        "project": "Nirvana’s Fortune Leaf"
    })
    review_id = r_sub.json()["review_id"]

    # 2. Reject it
    r_patch = client.patch(
        f"/reviews/{review_id}",
        json={"status": "Rejected"},
        headers={"X-Admin-Passcode": "NirvanaAdmin2026"}
    )
    assert r_patch.status_code == 200
    assert r_patch.json()["status"] == "Rejected"

    # 3. Verify it is not in public reviews
    r_pub = client.get("/reviews/public")
    assert len(r_pub.json()) == 0

    # 4. Verify it can be filtered by admin (Rejected)
    r_filter = client.get(
        "/reviews?status=Rejected",
        headers={"X-Admin-Passcode": "NirvanaAdmin2026"}
    )
    assert r_filter.status_code == 200
    assert len(r_filter.json()) == 1
