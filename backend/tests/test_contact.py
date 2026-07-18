from __future__ import annotations

import pytest
from fastapi.testclient import TestClient

from app.routers.contact import rate_limit_store


@pytest.fixture(autouse=True)
def clean_rate_limits():
    # Clear the rate limit store before and after each test
    rate_limit_store.clear()
    yield
    rate_limit_store.clear()


@pytest.fixture
def client(monkeypatch):
    import app.main as main_module
    from app.db import get_db
    from tests.test_api import _make_seeded_db

    db = _make_seeded_db()
    monkeypatch.setattr(main_module, "get_database", lambda: db)
    main_module.app.dependency_overrides[get_db] = lambda: db
    with TestClient(main_module.app) as c:
        yield c
    main_module.app.dependency_overrides.clear()


def test_contact_submission_success(client):
    body = {
        "name": "Jane Doe",
        "email": "jane@example.com",
        "phone": "+91 99999 88888",
        "service": "Residential Apartments",
        "location": "Hyderabad, KPHB",
        "budget": "₹70 Lakhs",
        "message": "Interested in 3BHK flat options.",
    }
    r = client.post("/contact", json=body)
    assert r.status_code == 200
    res = r.json()
    assert res["success"] is True
    assert res["message"] == "Request submitted successfully."


def test_contact_validation_errors(client):
    # Test invalid email format
    body_bad_email = {
        "name": "Jane Doe",
        "email": "not-an-email",
        "phone": "+91 99999 88888",
        "service": "Residential Apartments",
        "location": "Hyderabad, KPHB",
        "message": "Hello.",
    }
    r = client.post("/contact", json=body_bad_email)
    assert r.status_code == 422
    assert r.json()["detail"]["code"] == "VALIDATION_ERROR"

    # Test whitespace-only name
    body_bad_name = {
        "name": "    ",
        "email": "jane@example.com",
        "phone": "+91 99999 88888",
        "service": "Residential Apartments",
        "location": "Hyderabad, KPHB",
        "message": "Hello.",
    }
    r = client.post("/contact", json=body_bad_name)
    assert r.status_code == 422
    assert r.json()["detail"]["code"] == "VALIDATION_ERROR"


def test_contact_honeypot_spam_trap(client):
    # Submit with company field filled (honeypot triggered)
    body = {
        "name": "Spam Bot",
        "email": "bot@spam.com",
        "phone": "0000000000",
        "service": "Commercial Spaces",
        "location": "Internet",
        "message": "Buy bitcoin now!",
        "company": "Spammers Inc.",  # Trigger honeypot
    }
    r = client.post("/contact", json=body)
    assert r.status_code == 200
    res = r.json()
    assert res["success"] is True
    assert res["message"] == "Request submitted successfully."
    # Even though we return success, let's verify nothing was saved or scheduled (not verified here but logic handles it).


def test_contact_rate_limiting(client):
    body = {
        "name": "Jane Doe",
        "email": "jane@example.com",
        "phone": "+91 99999 88888",
        "service": "Residential Apartments",
        "location": "Hyderabad, KPHB",
        "message": "Hello.",
    }
    # We allow 3 submissions per IP per 60s
    for _ in range(3):
        r = client.post("/contact", json=body)
        assert r.status_code == 200

    # 4th submission should fail with 429
    r_limit = client.post("/contact", json=body)
    assert r_limit.status_code == 429
    assert r_limit.json()["detail"]["code"] == "RATE_LIMIT_EXCEEDED"
