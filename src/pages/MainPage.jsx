import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { fetchUsers } from "../services/api";
import { useAuth } from "../context/AuthContext";
import SearchBar from "../components/SearchBar";
import SocialFooter from "../components/SocialFooter";

export default function MainPage() {
  const { logout, phone } = useAuth();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");

  useEffect(() => {
    let mounted = true;
    fetchUsers()
      .then((users) => mounted && setData(users))
      .catch(() => setError("Failed to load users."))
      .finally(() => setLoading(false));
    return () => { mounted = false; };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return data;
    return data.filter((u) =>
      [u.name, u.username, u.email, u.company?.name, u.address?.city].some((f) =>
        String(f).toLowerCase().includes(q)
      )
    );
  }, [data, query]);

  return (
    <div className="container">
      <div className="header">
        <h1>Users</h1>
        <div className="row">
          <span className="muted">Logged in as: {phone || "—"}</span>
          <button onClick={logout}>Logout</button>
        </div>
      </div>

      <SearchBar
        value={query}
        onChange={setQuery}
        placeholder="Search by name, username, email, company, or city..."
      />

      {loading && <p className="loading">Loading...</p>}
      {error && <p className="error">{error}</p>}

      <div className="user-grid">
        {filtered.map((u) => (
          <article key={u.id} className="user-card">
            <header className="user-card__header">
              <div className="avatar" aria-hidden />
              <div className="col">
                <strong className="user-card__name">{u.name}</strong>
                <small className="muted">@{u.username}</small>
              </div>
            </header>

            <div className="user-card__body">
              <p><strong>Email:</strong> {u.email}</p>
              <p><strong>Phone:</strong> {u.phone}</p>
              <p><strong>Website:</strong> {u.website}</p>
              <p><strong>Company:</strong> {u.company?.name || "—"}</p>
              <p><strong>City:</strong> {u.address?.city || "—"}</p>
              <p><strong>Street:</strong> {u.address?.street || "—"}</p>
            </div>

            <footer className="user-card__footer">
              <Link to={`/detail/${u.id}`} className="link">Details →</Link>
            </footer>
          </article>
        ))}
      </div>

      <SocialFooter />
    </div>
  );
}
