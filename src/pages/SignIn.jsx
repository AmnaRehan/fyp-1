import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../AppContext.jsx";

export function Social() {
  return (
    <>
      <div className="social">
        <button type="button"><span className="dot" /> Google</button>
        <button type="button"><span className="dot" style={{ background: "#2b2b2b" }} /> GitHub</button>
      </div>
      <div className="divider">or continue with email</div>
    </>
  );
}

export default function SignIn() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!email.includes("@") || password.length < 1) {
      setError("Enter your email and password.");
      return;
    }
    // DEMO: any email and password works.
    login({ email, name: email.split("@")[0] });
    navigate(localStorage.getItem("vg_onboarded") ? "/dashboard" : "/onboarding");
  };

  return (
    <div className="auth-bg"><div className="auth-wrap">
      <div className="auth-card">
        <h1 style={{ fontSize: 44 }}>Welcome back</h1>
        <p className="muted">Sign in to analyze audio.</p>
        <Social />
        <form onSubmit={submit}>
          <label>Email address</label>
          <input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          <label>Password</label>
          <input type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} />
          {error && <div className="error">{error}</div>}
          <button className="btn block big" style={{ marginTop: 28 }} type="submit">Continue</button>
        </form>
        <p className="muted center" style={{ marginTop: 24 }}>
          New to VoxGuard? <Link to="/signup" className="accent" style={{ fontWeight: 600 }}>Sign up</Link>
        </p>
        <p className="muted center" style={{ fontSize: 14 }}>Demo build: any email and password will work.</p>
      </div>
    </div></div>
  );
}
