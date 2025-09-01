import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchUser } from "../services/api";
import SocialFooter from "../components/SocialFooter";

export default function DetailPage() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    fetchUser(id)
      .then((u) => mounted && setUser(u))
      .catch(() => setError("Failed to load details."))
      .finally(() => setLoading(false));
    return () => { mounted = false; };
  }, [id]);

  if (loading) return <div className="container"><p>Loading...</p></div>;
  if (error) return <div className="container"><p className="error">{error}</p></div>;
  if (!user) return <div className="container"><p>No data.</p></div>;

  return (
    <div className="container">
      <div className="header">
        <h1>User Details</h1>
        <Link className="link" to="/">← Back</Link>
      </div>

      <div className="card">
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Username:</strong> {user.username}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
        <p><strong>Website:</strong> {user.website}</p>
        <p><strong>Company:</strong> {user.company?.name}</p>
        <p><strong>City:</strong> {user.address?.city}</p>
        <p><strong>Street:</strong> {user.address?.street}</p>
      </div>

      <SocialFooter />
    </div>
  );
}
