import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../AppContext.jsx";
import { formatTime, resultFromHistory } from "../data/demo.js";

export default function History() {
  const { history, setResult, deleteHistory } = useApp();
  const navigate = useNavigate();
  const [filter, setFilter] = useState("All");
  const [q, setQ] = useState("");
  const rows = history.filter(
    (h) => (filter === "All" || h.verdict === filter) && h.name.toLowerCase().includes(q.toLowerCase())
  );

  const view = (h) => {
    setResult(resultFromHistory(h));
    navigate("/result");
  };

  return (
    <div className="page">
      <h1 className="center">View History</h1>
      <p className="muted center" style={{ fontSize: 22, marginBottom: 36 }}>Browse your previous analyses</p>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap", marginBottom: 20 }}>
        <div className="chips">
          {["All", "Deepfake", "Genuine"].map((f) => (
            <button key={f} className={"chip" + (filter === f ? " on" : "")} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
        <input type="text" className="search" placeholder="Search by file name…" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>

      <div className="card" style={{ padding: 8 }}>
        <table>
          <thead>
            <tr><th>File name</th><th>Date</th><th>Duration</th><th>Result</th><th>Confidence</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {rows.map((h) => (
              <tr key={h.id}>
                <td style={{ fontWeight: 600 }}>{h.name}</td>
                <td className="muted">{h.date}</td>
                <td className="muted">{formatTime(h.duration)}</td>
                <td><span className={"badge " + (h.verdict === "Deepfake" ? "fake" : "real")}>{h.verdict}</span></td>
                <td>{h.confidence}%</td>
                <td>
                  <button className="link-orange" style={{ background: "none", border: 0, marginRight: 16 }} onClick={() => view(h)}>View</button>
                  <button className="link-red" onClick={() => deleteHistory(h.id)}>Delete</button>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr><td colSpan="6" className="muted center">Nothing here yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
