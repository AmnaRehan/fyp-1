import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../AppContext.jsx";
import { Social } from "./SignIn.jsx";

export default function SignUp() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!email.includes("@")) return setError("Enter a valid email address.");
    if (password.length < 6) return setError("Password must be at least 6 characters.");
    if (password !== confirm) return setError("Passwords do not match.");
    localStorage.removeItem("vg_onboarded");
    login({ email, name: "" });
    navigate("/onboarding");
  };

  return (
    <div className="auth-bg"><div className="auth-wrap">
      <div className="auth-card">
        <h1 style={{ fontSize: 44 }}>Create your account</h1>
        <p className="muted">Start checking audio in a minute.</p>
        <Social />
        <form onSubmit={submit}>
          <label>Email address</label>
          <input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          <label>Password</label>
          <input type="password" placeholder="At least 6 characters" value={password} onChange={(e) => setPassword(e.target.value)} />
          <label>Confirm password</label>
          <input type="password" placeholder="Repeat your password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
          {error && <div className="error">{error}</div>}
          <button className="btn block big" style={{ marginTop: 28 }} type="submit">Create account</button>
        </form>
        <p className="muted center" style={{ marginTop: 24 }}>
          Already have an account? <Link to="/signin" className="accent" style={{ fontWeight: 600 }}>Sign in</Link>
        </p>
      </div>
    </div></div>
  );
}
