import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import api from "../api/client.js";

export default function Analyze() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("file"); // "file" | "paste"
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  async function submit(_values, event) {
    setError("");

    try {
      const fd = new FormData(event.currentTarget);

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

      <form onSubmit={handleSubmit(submit)}>
        <label>Job title (optional)</label>
        <input
          placeholder="e.g. Senior Business Analyst"
          {...register("jobTitle")}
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
              {...register("resume", {
                validate: (files) =>
                  mode !== "file" || files?.length > 0 || "Please choose a resume file.",
              })}
            />
            {errors.resume && <div className="alert alert-error">{errors.resume.message}</div>}
          </>
        ) : (
          <>
            <label>Resume text</label>
            <textarea
              rows={8}
              placeholder="Paste your full resume here…"
              {...register("resumeText", {
                validate: (text) =>
                  mode !== "paste" ||
                  text?.trim().length >= 50 ||
                  "Please paste your full resume text.",
              })}
            />
            {errors.resumeText && <div className="alert alert-error">{errors.resumeText.message}</div>}
          </>
        )}

        <label>Job description</label>
        <textarea
          rows={10}
          placeholder="Paste the full job description here…"
          {...register("jobDescription", {
            validate: (text) => text?.trim().length > 0 || "Job description is required.",
          })}
        />
        {errors.jobDescription && <div className="alert alert-error">{errors.jobDescription.message}</div>}

        <button className="btn btn-primary btn-block" disabled={isSubmitting}>
          {isSubmitting ? "Analyzing… this can take ~20s" : "Analyze resume"}
        </button>
      </form>
    </div>
  );
}
