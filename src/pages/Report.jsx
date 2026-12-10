import { useMemo } from "react";
import { Link, Navigate } from "react-router-dom";
import { useApp } from "../AppContext.jsx";
import Spectrogram from "../components/Spectrogram.jsx";
import { formatSize, formatTime } from "../data/demo.js";

export default function Report() {
  const { result, user } = useApp();
  const reportId = useMemo(() => "VG-" + Math.floor(100000 + Math.random() * 900000), []);
  if (!result) return <Navigate to="/analyze" replace />;

  const rows = [
    ["Report ID", reportId],
    ["File", result.name],
    ["Duration", formatTime(result.duration)],
    ["File size", result.size ? formatSize(result.size) : "—"],
    ["Analyzed on", result.date],
    ["Model", result.model],
    ["Requested by", user.name || user.email],
  ];
  const fake = result.verdict === "Deepfake";

  return (
    <div className="page narrow">
      <div className="no-print" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <Link to="/result" className="muted" style={{ fontSize: 18 }}>← Back to result</Link>
        <button className="btn sm" onClick={() => window.print()}>Download report</button>
      </div>

      <div className="card">
        <h1 style={{ fontSize: 44 }}>Forensic report</h1>
        <p className="muted">VoxGuard audio analysis summary</p>

        <h3 style={{ marginTop: 28 }}>Details</h3>
        {rows.map(([k, v]) => (
          <div className="detail" key={k}><span className="muted">{k}</span><b>{v}</b></div>
        ))}

        <h3 style={{ marginTop: 28 }}>Result</h3>
        <div className="detail"><span className="muted">Verdict</span><b style={{ color: fake ? "#b3261e" : "#1c6b3c" }}>{result.verdict}</b></div>
        <div className="detail"><span className="muted">Confidence</span><b>{result.confidence}%</b></div>

        <h3 style={{ marginTop: 28 }}>Flagged segments</h3>
        {result.segments.length === 0 && <p className="muted">None flagged.</p>}
        {result.segments.map((s, i) => (
          <div className="detail" key={i}>
            <span>{formatTime(s.start)}.0 – {formatTime(s.end)}.0</span><b>score {s.score.toFixed(2)}</b>
          </div>
        ))}

        <h3 style={{ marginTop: 28 }}>Highlighted Mel spectrogram</h3>
        <Spectrogram duration={Math.max(result.duration, 1)} segments={result.segments} />

        <h3 style={{ marginTop: 28 }}>Notes</h3>
        <p className="muted">
          Detection results are probabilistic. Background noise, compression and newly released voice tools can change
          accuracy. Treat this report as a guide and not as final proof.
        </p>
        <p className="muted" style={{ fontSize: 15 }}>Demo build: values above are sample data.</p>
      </div>
    </div>
  );
}
