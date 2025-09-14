import React, { useState, useEffect, useContext } from "react";
import { saveRegistrations } from "../utils";
import { AppContext } from "../AppContext";

export default function Events() {
  const [form, setForm] = useState({ event: "", name: "", email: "", phone: "" });
  const { refreshReports } = useContext(AppContext);

  const events = [
    { title: "Intercollege Football Tournament", date: "25th August 2025", venue: "Main Ground" },
    { title: "Badminton Championship", date: "30th August 2025", venue: "Indoor Court" },
    { title: "Tennis League Finals", date: "5th September 2025", venue: "Tennis Court" },
    { title: "Basketball State Cup", date: "10th September 2025", venue: "Indoor Stadium" }
  ];

  // Duplicate slider content for continuous loop
  useEffect(() => {
    const slide = document.querySelector(".event-slide");
    if (slide && !slide.dataset.duplicated) {
      slide.innerHTML += slide.innerHTML;
      slide.dataset.duplicated = "true";
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.event || !form.name || !form.email || !/^\d{10}$/.test(form.phone)) {
      alert("⚠ Fill all fields correctly!");
      return;
    }

    saveRegistrations({
      ...form,
      id: "r_" + Date.now(),
      createdAt: new Date().toISOString()
    });

    refreshReports();
    alert(✅ Registered ${form.name} for ${form.event});
    setForm({ event: "", name: "", email: "", phone: "" });
  };

  return (
    <section id="events" className="section fade-up">
      <h2>Upcoming Events</h2>

      <div className="events-slider">
        <div className="event-slide">
          {events.map((ev, i) => (
            <div className="event-card" key={i}>
              <h3>{ev.title}</h3>
              <p>Date: {ev.date} | Venue: {ev.venue}</p>
            </div>
          ))}
        </div>
      </div>

      <h3 style={{ marginTop: "30px", color: "#ffdd57" }}>Register for Upcoming Events</h3>
      <form className="event-register-form" onSubmit={handleSubmit}>
        <select
          value={form.event}
          onChange={(e) => setForm({ ...form, event: e.target.value })}
          required
        >
          <option value="">Select Event</option>
          {events.map((ev, i) => (
            <option key={i}>{ev.title}</option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Full Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />

        <input
          type="tel"
          placeholder="Contact Number"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          required
        />

        <button type="submit">Register</button>
      </form>
    </section>
  );
}