import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register() {
  const { register: registerUser } = useAuth();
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
      await registerUser(form.name, form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  }

  return (
    <div className="auth-card card">
      <h1>Create account</h1>
      <p className="muted">Start getting recruiter-grade feedback.</p>
      {error && <div className="alert alert-error">{error}</div>}
      <form onSubmit={handleSubmit(submit)}>
        <label>Name</label>
        <input {...register("name", { required: "Name is required" })} />
        {errors.name && <div className="alert alert-error">{errors.name.message}</div>}
        <label>Email</label>
        <input
          type="email"
          {...register("email", { required: "Email is required" })}
        />
        {errors.email && <div className="alert alert-error">{errors.email.message}</div>}
        <label>Password (min 6 chars)</label>
        <input
          type="password"
          {...register("password", {
            required: "Password is required",
            minLength: { value: 6, message: "Password must be at least 6 characters" },
          })}
        />
        {errors.password && <div className="alert alert-error">{errors.password.message}</div>}
        <button className="btn btn-primary btn-block" disabled={isSubmitting}>
          {isSubmitting ? "Creating…" : "Sign up"}
        </button>
      </form>
      <p className="muted center">
        Have an account? <Link to="/login">Log in</Link>
      </p>
    </div>
  );
}
