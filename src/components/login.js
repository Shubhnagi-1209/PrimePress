import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import image from './logo.png';

export default function Login({ onLogin }) {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Example credentials: admin / 123
    if (username === "Shubhangi" && password === "123") {
      onLogin();          // Update App.js state
      navigate("/");      // Redirect to news page
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        height: "100vh",
        backgroundColor: "#f5f5f5"  // Soft light gray background
      }}
    >
      <div
        className="card shadow-sm p-4"
        style={{ width: "350px", borderRadius: "10px", textAlign: "center" }}
      >
        <img
          src={image}
          alt="App logo"
          className="mb-3 d-flex justify-content-center align-items-center"
          style={{ width: "200px", borderRadius: "50%" }}
        />
        <h3 className="mb-3 fw-bold">Welcome to PrimePress</h3>
        <p className="text-muted mb-4">Please login to continue</p>

        <form onSubmit={handleSubmit}>
          <div className="mb-3 text-start">
            <label className="form-label">Username</label>
            <input
              type="text"
              className="form-control"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="mb-3 text-start">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100 mb-3"
            style={{ borderRadius: "50px" }}
          >
            Login
          </button>
        </form>

        <p className="text-muted small mt-3">
          Example credentials: <strong>Shubhangi / 123</strong>
        </p>
      </div>
    </div>
  );
}
