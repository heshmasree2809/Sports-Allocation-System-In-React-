// Local Storage Helpers

// Bookings
export function loadBookings() {
  return JSON.parse(localStorage.getItem("sas_bookings_v1") || "[]");
}

export function saveBooking(b) {
  const arr = loadBookings();
  arr.push(b);
  localStorage.setItem("sas_bookings_v1", JSON.stringify(arr));
}

// Event Registrations
export function loadRegistrations() {
  return JSON.parse(localStorage.getItem("sas_registrations_v1") || "[]");
}

export function saveRegistrations(r) {
  const arr = loadRegistrations();
  arr.push(r);
  localStorage.setItem("sas_registrations_v1", JSON.stringify(arr));
}

// Smooth scroll
export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

// Update reports (example)
export function updateReports() {
  return {
    bookings: loadBookings(),
    registrations: loadRegistrations(),
  };
}