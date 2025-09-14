import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Sports() {
  const [selectedSport, setSelectedSport] = useState(null);
  const navigate = useNavigate();

  const sports = [
    {
      name: "Football",
      img: "https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      name: "Basketball",
      img: "https://images.pexels.com/photos/1103829/pexels-photo-1103829.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      name: "Badminton",
      img: "https://images.pexels.com/photos/114296/pexels-photo-114296.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
    {
      name: "Tennis",
      img: "https://images.pexels.com/photos/209977/pexels-photo-209977.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
  ];

  return (
    <section id="sports" className="section fade-up">
      <h2>Available Sports</h2>
      <div className="sports-grid">
        {sports.map((s, i) => (
          <div
            key={i}
            className="card zoom"
            onClick={() => setSelectedSport(s)}
          >
            <img src={s.img} alt={s.name} />
            <h3>{s.name}</h3>
          </div>
        ))}
      </div>

      {/* Quick Action Modal */}
      {selectedSport && (
        <div
          className="sas-modal-overlay"
          onClick={() => setSelectedSport(null)}
        >
          <div
            className="sas-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <h3>{selectedSport.name}</h3>
              <button onClick={() => setSelectedSport(null)}>✖</button>
            </div>
            <div style={{ marginTop: "15px" }}>
              <button
                className="btn"
                onClick={() => {
                  setSelectedSport(null);
                  document.getElementById("slots")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                📅 Book Now
              </button>
              <button
                className="btn"
                onClick={() => alert(ℹ Info about ${selectedSport.name})}
              >
                ℹ View Info
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}