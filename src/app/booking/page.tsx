'use client';

// This page is no longer used. Booking is handled by a global modal.
// This file is kept to prevent 404 errors if the route is accessed directly.
export default function BookingPage() {
  if (typeof window !== 'undefined') {
    window.location.href = '/';
  }
  return null;
}
