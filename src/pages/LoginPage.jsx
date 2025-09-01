import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import SocialFooter from "../components/SocialFooter";

export default function LoginPage() {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!phone) return setError("Phone number is required.");

    // Regex: +254 e depois 9 dígitos
    const regex = /^\+254\d{9}$/;
    if (!regex.test(phone.trim())) {
      return setError("Phone must be in format +254XXXXXXXXX (9 digits). Example: +254000000000");
    }

    const ok = login(phone);
    if (ok) navigate("/");
    else setError("Invalid phone number.");
  };

  return (
    <div className="container">
      <form className="card" onSubmit={handleSubmit}>
        <h1>Login</h1>
        <label htmlFor="phone">Phone</label>
        <div style={{ display: "flex", gap: 8 }}>
          <input
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="Add your phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            maxLength={13} // +254 + 9 digits = 13 chars
          />
          <button type="submit">Login</button>
        </div>
        <small className="muted">Use the format +254XXXXXXXXX (9 digits)</small>
        {error && <p className="error">{error}</p>}
      </form>

      <SocialFooter />
    </div>
  );
}
