import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/client.js";

export default function Analyze() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("file"); // "file" | "paste"
  const [file, setFile] = useState(null);
  const [resumeText, setResumeText] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError("");

    if (!jobDescription.trim()) return setError("Job description is required.");
    if (mode === "file" && !file) return setError("Please choose a resume file.");
    if (mode === "paste" && resumeText.trim().length < 50)
      return setError("Please paste your full resume text.");

    setLoading(true);
    try {
      const fd = new FormData();
      fd.append("jobTitle", jobTitle);
      fd.append("jobDescription", jobDescription);
      if (mode === "file") fd.append("resume", file);
      else fd.append("resumeText", resumeText);

      const { data } = await api.post("/analysis", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      navigate(`/analysis/${data._id}`);
    } catch (err) {
      if (!err.response) {
        setError("Cannot reach the backend. Keep the server running with npm.cmd run dev in the server folder.");
      } else {
        setError(err.response?.data?.message || `Analysis failed with status ${err.response.status}.`);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card analyze-card">
      <h1>New resume analysis</h1>
      <p className="muted">
        Upload your resume (PDF or DOCX) and paste the job description. The AI
        returns a full ATS report.
      </p>
      {error && <div className="alert alert-error">{error}</div>}

      <form onSubmit={submit}>
        <label>Job title (optional)</label>
        <input
          value={jobTitle}
          placeholder="e.g. Senior Business Analyst"
          onChange={(e) => setJobTitle(e.target.value)}
        />

        <div className="tabs">
          <button
            type="button"
            className={mode === "file" ? "tab active" : "tab"}
            onClick={() => setMode("file")}
          >
            Upload file
          </button>
          <button
            type="button"
            className={mode === "paste" ? "tab active" : "tab"}
            onClick={() => setMode("paste")}
          >
            Paste text
          </button>
        </div>

        {mode === "file" ? (
          <>
            <label>Resume (PDF or DOCX, max 5 MB)</label>
            <input
              type="file"
              accept=".pdf,.docx"
              onChange={(e) => setFile(e.target.files[0])}
            />
          </>
        ) : (
          <>
            <label>Resume text</label>
            <textarea
              rows={8}
              value={resumeText}
              placeholder="Paste your full resume here…"
              onChange={(e) => setResumeText(e.target.value)}
            />
          </>
        )}

        <label>Job description</label>
        <textarea
          rows={10}
          value={jobDescription}
          placeholder="Paste the full job description here…"
          onChange={(e) => setJobDescription(e.target.value)}
        />

        <button className="btn btn-primary btn-block" disabled={loading}>
          {loading ? "Analyzing… this can take ~20s" : "Analyze resume"}
        </button>
      </form>
    </div>
  );
}
