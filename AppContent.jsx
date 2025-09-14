import React, { createContext, useState, useEffect } from "react";
import { loadBookings, loadRegistrations } from "./utils";

export const AppContext = createContext();

export default function AppProvider({ children }) {
  const [bookings, setBookings] = useState([]);
  const [registrations, setRegistrations] = useState([]);

  useEffect(() => {
    setBookings(loadBookings());
    setRegistrations(loadRegistrations());
  }, []);

  const refreshReports = () => {
    setBookings(loadBookings());
    setRegistrations(loadRegistrations());
  };

  return (
    <AppContext.Provider value={{ bookings, registrations, refreshReports }}>
      {children}
    </AppContext.Provider>
  );
}