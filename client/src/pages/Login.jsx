import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  async function submit(form) {
    setError("");
    try {
      await login(form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  }

  return (
    <div className="auth-card card">
      <h1>Welcome back</h1>
      <p className="muted">Log in to analyze your resume.</p>
      {error && <div className="alert alert-error">{error}</div>}
      <form onSubmit={handleSubmit(submit)}>
        <label>Email</label>
        <input
          type="email"
          {...register("email", { required: "Email is required" })}
        />
        {errors.email && <div className="alert alert-error">{errors.email.message}</div>}
        <label>Password</label>
        <input
          type="password"
          {...register("password", { required: "Password is required" })}
        />
        {errors.password && <div className="alert alert-error">{errors.password.message}</div>}
        <button className="btn btn-primary btn-block" disabled={isSubmitting}>
          {isSubmitting ? "Logging in…" : "Log in"}
        </button>
      </form>
      <p className="muted center">
        No account? <Link to="/register">Sign up</Link>
      </p>
    </div>
  );
}
