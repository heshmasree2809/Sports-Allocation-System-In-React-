import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Sports from "./components/Sports";
import BookingForm from "./components/BookingForm";
import Events from "./components/Events";
import Reports from "./components/Reports";
import Footer from "./components/Footer";
import Login from "./components/Login";
import "./style.css";

export default function App() {
  return (
    <>
      {/* Floating background icons */}
      <div className="floating-bg">
        <span>⚽</span><span>🏀</span><span>🏸</span><span>🎾</span>
      </div>

      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <div className="site-title">
                Welcome to the <span>Sports Allocation System</span>
              </div>
              <div className="sports-animation">
                <span>⚽</span><span>🏀</span><span>🏏</span>
                <span>🏸</span><span>🎾</span><span>🏐</span>
              </div>
              <Hero />
              <Sports />
              <BookingForm />
              <Events />
              <Reports />
            </>
          }
        />
        <Route path="/login" element={<Login />} />
      </Routes>
      <Footer />
    </>
  );
}