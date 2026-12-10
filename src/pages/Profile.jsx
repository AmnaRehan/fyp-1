import { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../AppContext.jsx";

export default function Profile() {
  const { user, login } = useApp();
  const parts = (user.name || "").split(" ");
  const [first, setFirst] = useState(parts[0] || "");
  const [last, setLast] = useState(parts.slice(1).join(" "));
  const [email, setEmail] = useState(user.email || "");
  const [phone, setPhone] = useState(user.phone || "");
  const [msg, setMsg] = useState("");

  const flash = (m) => {
    setMsg(m);
    setTimeout(() => setMsg(""), 2500);
  };

  const save = (e) => {
    e.preventDefault();
    login({ name: `${first} ${last}`.trim(), email, phone });
    flash("✓ Profile saved");
  };

  return (
    <div className="page narrow">
      <h1 className="center">Your profile</h1>
      <p className="muted center" style={{ fontSize: 22, marginBottom: 32 }}>Manage your account details</p>
      <div className="card">
        {msg && <div className="toast">{msg}</div>}
        <form onSubmit={save}>
          <div className="grid c2" style={{ gap: 24 }}>
            <div><label style={{ marginTop: 0 }}>First name</label><input type="text" value={first} onChange={(e) => setFirst(e.target.value)} /></div>
            <div><label style={{ marginTop: 0 }}>Last name</label><input type="text" value={last} onChange={(e) => setLast(e.target.value)} /></div>
            <div><label style={{ marginTop: 0 }}>Email</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
            <div><label style={{ marginTop: 0 }}>Phone</label><input type="text" placeholder="Optional" value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
          </div>
          <div style={{ display: "flex", gap: 16, marginTop: 28, flexWrap: "wrap" }}>
            <button className="btn" type="submit">Save changes</button>
            <button className="btn outline" type="button" onClick={() => flash("Password change is not available in the demo")}>Change password</button>
          </div>
        </form>
      </div>
      <div className="plan-banner">
        <span>Current plan: <b>Free</b></span>
        <Link to="/pricing" className="link-orange">More plans →</Link>
      </div>
    </div>
  );
}
