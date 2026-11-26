import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/client.js";
import ReportView from "../components/ReportView.jsx";

export default function Result() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get(`/analysis/${id}`)
      .then((res) => setData(res.data))
      .catch((err) =>
        setError(err.response?.data?.message || "Could not load report")
      );
  }, [id]);

  if (error) return <div className="alert alert-error">{error}</div>;
  if (!data) return <p className="muted">Loading report…</p>;

  return (
    <div>
      <div className="page-head">
        <div>
          <Link to="/" className="muted small">
            ← Back to dashboard
          </Link>
          <h1>{data.jobTitle || "Resume analysis"}</h1>
          <p className="muted small">{data.fileName}</p>
        </div>
        <button className="btn btn-ghost" onClick={() => window.print()}>
          🖨 Print / Save PDF
        </button>
      </div>
      <ReportView report={data.report} />
    </div>
  );
}
