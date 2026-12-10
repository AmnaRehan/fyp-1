import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../AppContext.jsx";
import Logo from "../components/Logo.jsx";

const steps = [
  ["Add your audio", "Upload a file or record in the browser."],
  ["Let VoxGuard analyze it", "It checks for signs of synthetic speech."],
  ["Read your report", "Verdict, confidence and flagged segments."],
];

export default function Onboarding() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");

  const finish = (save) => {
    if (save && first.trim()) login({ name: `${first.trim()} ${last.trim()}`.trim() });
    localStorage.setItem("vg_onboarded", "1");
    navigate("/dashboard");
  };

  return (
    <div className="split">
      <div className="left">
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 26, fontWeight: 700, color: "#f3fff0" }}>
          <Logo /> Voxguard
        </div>
        <h2>
          Hear the truth.
          <br />
          Detect the fake.
        </h2>
        <p style={{ color: "#f0ddd5", fontSize: 20 }}>Your first check takes three simple steps.</p>
        {steps.map(([t, s], i) => (
          <div className="step" key={t}>
            <div className="n">{i + 1}</div>
            <div>
              <b>{t}</b>
              <span>{s}</span>
            </div>
          </div>
        ))}
        <div className="mini-bars">
          {[30, 55, 40, 70, 45, 60, 25, 65, 50, 35, 60, 40, 55, 30, 45, 25].map((h, i) => (
            <i key={i} style={{ height: h }} />
          ))}
        </div>
      </div>
      <div className="right">
        <div style={{ width: "100%", maxWidth: 520 }}>
          <div className="ob-progress"><i /></div>
          <h1 style={{ fontSize: 44 }}>Welcome aboard</h1>
          <p className="muted">Tell us your name to personalize your account.</p>
          <label>First name</label>
          <input type="text" placeholder="First name" value={first} onChange={(e) => setFirst(e.target.value)} />
          <label>Last name</label>
          <input type="text" placeholder="Last name" value={last} onChange={(e) => setLast(e.target.value)} />
          <button className="btn block big" style={{ marginTop: 32 }} onClick={() => finish(true)}>Continue</button>
          <p className="center" style={{ marginTop: 20 }}>
            <a href="#skip" className="muted" onClick={(e) => { e.preventDefault(); finish(false); }}>Skip for now</a>
          </p>
        </div>
      </div>
    </div>
  );
}
