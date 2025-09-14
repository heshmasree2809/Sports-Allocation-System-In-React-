import React from "react";
import { scrollToSection } from "../utils";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <h1 className="fade-in">
        Manage Sports, Events & Bookings <span>Effortlessly</span>
      </h1>
      <p className="fade-in">
        Your one-stop solution for sports scheduling & allocation
      </p>
      <button onClick={() => scrollToSection("sports")} className="fade-in">
        Explore Sports
      </button>
    </section>
  );
}