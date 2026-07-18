// Typed client for the FastAPI backend (site-visit booking).
//
// Base URL comes from NEXT_PUBLIC_API_URL (see .env.local.example); falls back
// to the local dev backend. The backend is the authoritative source of slots and
// returns preformatted IST `label`/`date_label` strings that we render verbatim.

import type { Project } from '@/data/projects';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000';

export interface SlotDTO {
  slot_id: string;     // canonical UTC instant, e.g. "2026-06-15T04:30:00Z"
  start: string;       // === slot_id
  end: string;         // UTC instant of the slot end
  label: string;       // preformatted IST time, e.g. "10:00 AM" — render verbatim
  date_label: string;  // preformatted IST day, e.g. "Mon, 15 Jun" — render verbatim
  available: boolean;
}

export interface PlanDetailDTO {
  plan: Project;
  slots: SlotDTO[];
}

export interface BookingResultDTO {
  booking_id: string;
  plan_id: string;
  plan_name: string;
  slot_id: string;
  start: string;
  end: string;
  label: string;
  date_label: string;
  customer_name: string;
  customer_email: string;
  created_at: string;
}

/** Thrown when the chosen slot was booked by someone else first (HTTP 409). */
export class SlotTakenError extends Error {}

export async function getPlanWithSlots(planId: string): Promise<PlanDetailDTO> {
  const res = await fetch(`${API_BASE}/plans/${encodeURIComponent(planId)}`);
  if (!res.ok) throw new Error('plan_fetch_failed');
  return res.json();
}

export async function createBooking(body: {
  plan_id: string;
  slot_id: string;
  customer_name: string;
  customer_email: string;
}): Promise<BookingResultDTO> {
  const res = await fetch(`${API_BASE}/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (res.status === 409) throw new SlotTakenError('slot_taken');
  if (!res.ok) throw new Error('booking_failed');
  return res.json();
}

export interface ReviewDTO {
  review_id: string;
  customer_name: string;
  rating: number;
  comment: string;
  project?: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  created_at: string;
}

export async function getPublicReviews(): Promise<ReviewDTO[]> {
  const res = await fetch(`${API_BASE}/reviews/public`, {
    next: { revalidate: 10 } // optional incremental cache revalidation
  });
  if (!res.ok) throw new Error('fetch_public_reviews_failed');
  return res.json();
}

export async function submitReview(body: {
  customer_name: string;
  rating: number;
  comment: string;
  project?: string;
}): Promise<ReviewDTO> {
  const res = await fetch(`${API_BASE}/reviews`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error('submit_review_failed');
  return res.json();
}

export async function getAdminReviews(
  passcode: string,
  status?: string
): Promise<ReviewDTO[]> {
  const url = new URL(`${API_BASE}/reviews`);
  if (status) url.searchParams.append('status', status);
  
  const res = await fetch(url.toString(), {
    headers: { 'X-Admin-Passcode': passcode },
    cache: 'no-store'
  });
  if (res.status === 401) throw new Error('unauthorized');
  if (!res.ok) throw new Error('fetch_admin_reviews_failed');
  return res.json();
}

export async function updateReviewStatus(
  reviewId: string,
  status: 'Approved' | 'Rejected' | 'Pending',
  passcode: string
): Promise<ReviewDTO> {
  const res = await fetch(`${API_BASE}/reviews/${encodeURIComponent(reviewId)}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'X-Admin-Passcode': passcode
    },
    body: JSON.stringify({ status })
  });
  if (res.status === 401) throw new Error('unauthorized');
  if (!res.ok) throw new Error('update_review_failed');
  return res.json();
}

export interface ContactRequestDTO {
  name: string;
  email: string;
  phone: string;
  service: string;
  location: string;
  budget?: string;
  message: string;
  company?: string;
}

export async function submitContactRequest(body: ContactRequestDTO): Promise<{ success: boolean; message: string }> {
  const res = await fetch(`${API_BASE}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.detail?.message ?? 'Unable to send request.');
  }
  return data;
}

export interface ContactOut {
  contact_id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  location: string;
  budget?: string;
  message: string;
  status: 'New' | 'Contacted' | 'In Progress' | 'Closed';
  ip_address?: string;
  created_at: string;
}

export interface ContactStats {
  total: number;
  today: number;
  weekly: number;
  monthly: number;
}

export async function getAdminContacts(passcode: string): Promise<ContactOut[]> {
  const res = await fetch(`${API_BASE}/contacts`, {
    headers: { 'X-Admin-Passcode': passcode },
    cache: 'no-store'
  });
  if (res.status === 401) throw new Error('unauthorized');
  if (!res.ok) throw new Error('fetch_admin_contacts_failed');
  return res.json();
}

export async function updateContactStatus(
  contactId: string,
  status: 'New' | 'Contacted' | 'In Progress' | 'Closed',
  passcode: string
): Promise<ContactOut> {
  const res = await fetch(`${API_BASE}/contacts/${encodeURIComponent(contactId)}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'X-Admin-Passcode': passcode
    },
    body: JSON.stringify({ status })
  });
  if (res.status === 401) throw new Error('unauthorized');
  if (!res.ok) throw new Error('update_contact_failed');
  return res.json();
}

export async function deleteContact(contactId: string, passcode: string): Promise<void> {
  const res = await fetch(`${API_BASE}/contacts/${encodeURIComponent(contactId)}`, {
    method: 'DELETE',
    headers: { 'X-Admin-Passcode': passcode }
  });
  if (res.status === 401) throw new Error('unauthorized');
  if (!res.ok) throw new Error('delete_contact_failed');
}

export async function getContactStats(passcode: string): Promise<ContactStats> {
  const res = await fetch(`${API_BASE}/contacts/stats`, {
    headers: { 'X-Admin-Passcode': passcode },
    cache: 'no-store'
  });
  if (res.status === 401) throw new Error('unauthorized');
  if (!res.ok) throw new Error('fetch_contact_stats_failed');
  return res.json();
}



