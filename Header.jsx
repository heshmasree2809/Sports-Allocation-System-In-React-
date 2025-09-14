import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header>
      <div className="logo">🏆Sports Allocation</div>
      <nav>
        <a href="#home">Home</a>
        <a href="#sports">Sports</a>
        <a href="#slots">Book Slots</a>
        <a href="#events">Events</a>
        <a href="#reports">Reports</a>
        <Link to="/login" className="btn">Login</Link>
      </nav>
    </header>
  );
}