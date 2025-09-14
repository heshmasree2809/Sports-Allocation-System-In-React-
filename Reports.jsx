import React, { useContext, useMemo, useState } from "react";
import { AppContext } from "../AppContext";

export default function Reports() {
  const { bookings, registrations } = useContext(AppContext);
  const [showDetails, setShowDetails] = useState(false);

  const stats = useMemo(() => {
    const sportCount = bookings.reduce((acc, b) => {
      acc[b.sport] = (acc[b.sport] || 0) + 1;
      return acc;
    }, {});
    const popular = Object.entries(sportCount).sort((a, b) => b[1] - a[1])[0]?.[0] || "Football";

    return {
      totalEvents: 4, // static
      participants: registrations.length,
      bookings: bookings.length,
      popularSport: popular,
      sportCount
    };
  }, [bookings, registrations]);

  return (
    <section id="reports" className="section fade-up">
      <h2>Reports & Statistics</h2>
      <div className="reports-grid">
        <div className="report-card"><h3>🏆 Total Events</h3><p>{stats.totalEvents}</p></div>
        <div className="report-card"><h3>👥 Total Participants</h3><p>{stats.participants}</p></div>
        <div className="report-card"><h3>📅 Slots Booked</h3><p>{stats.bookings}</p></div>
        <div className="report-card"><h3>🎯 Most Popular Sport</h3><p>{stats.popularSport}</p></div>
      </div>

      <button onClick={() => setShowDetails(true)} id="view-detailed-reports">
        View Detailed Reports
      </button>

      {showDetails && (
        <div className="sas-modal-overlay" onClick={() => setShowDetails(false)}>
          <div className="sas-modal" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3>Detailed Reports</h3>
              <button onClick={() => setShowDetails(false)}>✖</button>
            </div>
            <div style={{ marginTop: "12px" }}>
              <div className="report-section">
                <h4>Bookings per Sport</h4>
                <ul className="report-list">
                  {Object.entries(stats.sportCount).length > 0 ? (
                    Object.entries(stats.sportCount).map(([sport, count]) => (
                      <li key={sport}>{sport}: {count}</li>
                    ))
                  ) : (
                    <li>No bookings yet</li>
                  )}
                </ul>
              </div>

              <div className="report-section">
                <h4>Upcoming Events</h4>
                <ul className="report-list">
                  <li>Intercollege Football Tournament — 25th Aug 2025 | Main Ground</li>
                  <li>Badminton Championship — 30th Aug 2025 | Indoor Court</li>
                  <li>Tennis League Finals — 5th Sept 2025 | Tennis Court</li>
                  <li>Basketball State Cup — 10th Sept 2025 | Indoor Stadium</li>
                </ul>
              </div>

              <div className="report-section">
                <h4>Registered Participants</h4>
                <ul className="report-list">
                  {registrations.length > 0 ? (
                    registrations.map((r) => (
                      <li key={r.id}>{r.name} ({r.event})</li>
                    ))
                  ) : (
                    <li>No participants yet</li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}