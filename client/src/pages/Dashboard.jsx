import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client.js";
import ScoreBadge from "../components/ScoreBadge.jsx";

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const { data } = await api.get("/analysis");
    setItems(data);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function remove(id) {
    if (!confirm("Delete this analysis?")) return;
    await api.delete(`/analysis/${id}`);
    setItems((prev) => prev.filter((i) => i._id !== id));
  }

  if (loading) return <p className="muted">Loading…</p>;

  return (
    <div>
      <div className="page-head">
        <h1>Your analyses</h1>
        <Link to="/analyze" className="btn btn-primary">
          + New Analysis
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="card empty">
          <p>No analyses yet.</p>
          <Link to="/analyze" className="btn btn-primary">
            Analyze your first resume
          </Link>
        </div>
      ) : (
        <div className="grid">
          {items.map((it) => (
            <div key={it._id} className="card analysis-card">
              <div className="analysis-card-top">
                <ScoreBadge value={it.scores?.overallHiringPotential} />
                <button
                  className="icon-btn"
                  title="Delete"
                  onClick={() => remove(it._id)}
                >
                  ✕
                </button>
              </div>
              <h3>{it.jobTitle || "Untitled role"}</h3>
              <p className="muted small">{it.fileName}</p>
              <p className="muted small">
                {new Date(it.createdAt).toLocaleString()}
              </p>
              <Link to={`/analysis/${it._id}`} className="btn btn-ghost btn-sm">
                View report →
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
