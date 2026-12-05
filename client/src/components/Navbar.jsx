import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  async function handleLogout() {
    setError("");
    try {
      await logout();
      navigate("/login");
    } catch {
      setError("Unable to log out. Please try again.");
    }
  }

  return (
    <header className="navbar">
      {error && <div className="alert alert-error" role="alert">{error}</div>}
      <Link to="/" className="brand">
        📄 AI Resume Analyzer
      </Link>
      <nav>
        {user ? (
          <>
            <Link to="/analyze" className="btn btn-primary btn-sm">
              New Analysis
            </Link>
            <span className="nav-user">Hi, {user.name}</span>
            <button className="btn btn-ghost btn-sm" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-ghost btn-sm">
              Login
            </Link>
            <Link to="/register" className="btn btn-primary btn-sm">
              Sign up
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
