import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css"; // ✅ create this file, or remove if you use global styles

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // ✅ simple check (you can replace with real auth later)
    if (username && password) {
      alert("✅ Login Successful!");
      navigate("/"); // go back to homepage
    } else {
      alert("❌ Please enter username and password.");
    }
  };

  return (
    <div className="login-container fade-up">
      <h2>Login</h2>
      <form className="login-form" onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>

      <a href="/" className="back-btn">
        ⬅ Back to Home
      </a>
    </div>
  );
}