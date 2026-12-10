import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../AppContext.jsx";
import { formatTime, resultFromHistory } from "../data/demo.js";

export default function Dashboard() {
  const { user, history, setResult } = useApp();
  const navigate = useNavigate();
  const fakes = history.filter((h) => h.verdict === "Deepfake").length;
  const real = history.length - fakes;
  const avg = history.length ? (history.reduce((s, h) => s + h.confidence, 0) / history.length).toFixed(1) : "0";
  const first = (user.name || user.email || "there").split(" ")[0];
  const pctFake = history.length ? (fakes / history.length) * 100 : 0;

  const view = (h) => {
    setResult(resultFromHistory(h));
    navigate("/result");
  };

  return (
    <div className="page">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 20, flexWrap: "wrap" }}>
        <div>
          <h1 style={{ fontSize: 44 }}>Welcome back, {first}</h1>
          <p className="muted" style={{ fontSize: 20 }}>Overview of your recent checks.</p>
        </div>
        <Link to="/analyze" className="btn">+ New analysis</Link>
      </div>

      <div className="grid c4" style={{ marginTop: 28 }}>
        <div className="card cream"><div className="muted">Total analyses</div><div className="stat">{history.length}</div></div>
        <div className="card cream"><div className="muted">Deepfakes detected</div><div className="stat">{fakes}</div></div>
        <div className="card cream"><div className="muted">Genuine</div><div className="stat">{real}</div></div>
        <div className="card cream"><div className="muted">Average confidence</div><div className="stat">{avg}%</div></div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: "2fr 1fr", marginTop: 28, alignItems: "stretch" }}>
        <div style={{ background: "#000", borderRadius: 20, padding: 30, color: "#fff" }}>
          <h3 style={{ fontSize: 28 }}>Verify what you hear</h3>
          <p style={{ color: "#d9cfca" }}>Upload a file or record your voice to check it.</p>
          <div className="grid c2" style={{ marginTop: 20 }}>
            <div className="dropbox" style={{ padding: 26 }}>
              <div className="t" style={{ fontSize: 20 }}>Upload an audio file</div>
              <div className="s" style={{ fontSize: 15 }}>WAV, MP3 or FLAC</div>
              <Link to="/analyze" className="btn sm">Browse files</Link>
            </div>
            <div className="micbox" style={{ padding: 26 }}>
              <div className="t" style={{ fontSize: 20 }}>Record your audio</div>
              <div className="s" style={{ fontSize: 15 }}>Use your microphone</div>
              <Link to="/record" className="btn sm">Start recording</Link>
            </div>
          </div>
        </div>
        <div className="card">
          <h3>Recent verdicts</h3>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12 }}><span>Deepfake</span><b>{fakes}</b></div>
          <div className="vbar"><i style={{ width: pctFake + "%", background: "#b3261e" }} /></div>
          <div style={{ display: "flex", justifyContent: "space-between" }}><span>Genuine</span><b>{real}</b></div>
          <div className="vbar"><i style={{ width: 100 - pctFake + "%", background: "#1c6b3c" }} /></div>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 44 }}>
        <h2>Recent analyses</h2>
        <Link to="/history" className="link-orange">View all →</Link>
      </div>
      <div className="card" style={{ padding: 8 }}>
        <table>
          <thead>
            <tr><th>File</th><th>Date</th><th>Duration</th><th>Result</th><th /></tr>
          </thead>
          <tbody>
            {history.slice(0, 3).map((h) => (
              <tr key={h.id}>
                <td style={{ fontWeight: 600 }}>{h.name}</td>
                <td className="muted">{h.date}</td>
                <td className="muted">{formatTime(h.duration)}</td>
                <td><span className={"badge " + (h.verdict === "Deepfake" ? "fake" : "real")}>{h.verdict}</span></td>
                <td style={{ textAlign: "right" }}><button className="link-orange" style={{ background: "none", border: 0 }} onClick={() => view(h)}>View</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
