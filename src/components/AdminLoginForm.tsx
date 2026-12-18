"use client";

import { useRouter } from "next/navigation";
import React, { useState } from "react";

export function AdminLoginForm({ adminConfigured }: { adminConfigured: boolean }) {
  const router = useRouter();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        router.push("/admin");
        router.refresh();
      } else {
        setError(data.message || "Invalid credentials.");
      }
    } catch {
      setError("Unable to log in right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fs-admin-login-wrap">
      <div className="fs-admin-login-card">
        <div style={{ marginBottom: "22px", textAlign: "center" }}>
          <span className="fs-admin-badge">Forever Smiles CMS</span>
          <h1
            style={{
              fontFamily: "var(--ff-heading, 'Playfair Display', serif)",
              color: "#003A30",
              fontSize: "26px",
              marginTop: "10px",
              marginBottom: "6px",
            }}
          >
            Admin Panel Login
          </h1>
          <p style={{ color: "#556e68", fontSize: "14px" }}>
            Manage blogs, SEO metadata, and global header/footer scripts.
          </p>
        </div>

        {!adminConfigured && (
          <div className="fs-admin-toast error" style={{ fontSize: "13px" }}>
            <code>ADMIN_PASSWORD</code> is not set in <code>.env.local</code>.
            Please add <code>ADMIN_USERNAME</code> and <code>ADMIN_PASSWORD</code>{" "}
            before signing in.
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="fs-admin-field">
            <label htmlFor="admin-username">Username</label>
            <input
              id="admin-username"
              type="text"
              className="fs-admin-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="fs-admin-field">
            <label htmlFor="admin-password">Password</label>
            <input
              id="admin-password"
              type="password"
              className="fs-admin-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              required
            />
          </div>

          {error && <div className="fs-admin-toast error">{error}</div>}

          <button
            type="submit"
            className="fs-admin-btn fs-admin-btn-primary"
            style={{ width: "100%", justifyContent: "center", padding: "12px" }}
            disabled={loading || !adminConfigured}
          >
            <i className="fas fa-lock" />
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
