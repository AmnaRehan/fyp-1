import { Link, Navigate } from "react-router-dom";
import { useApp } from "../AppContext.jsx";
import Spectrogram from "../components/Spectrogram.jsx";
import { formatTime } from "../data/demo.js";

export default function Result() {
  const { result } = useApp();
  if (!result) return <Navigate to="/analyze" replace />;

  const fake = result.verdict === "Deepfake";
  const color = fake ? "#b3261e" : "#1c6b3c";
  const d = Math.max(result.duration, 1);

  return (
    <div className="page">
      <p className="muted" style={{ fontSize: 20, marginBottom: 6 }}>{result.name} · {formatTime(result.duration)} · {result.date}</p>
      <div className="card">
        <div className="verdict">
          <div>
            <div className="muted" style={{ fontSize: 20 }}>Verdict</div>
            <div className={"word " + (fake ? "fake" : "real")}>{result.verdict}</div>
            <p className="muted" style={{ fontSize: 20, marginTop: 8 }}>
              {fake ? "This audio shows signs of being synthetic or manipulated." : "No strong signs of synthetic speech were found."}
            </p>
          </div>
          <div className="ring" style={{ background: `conic-gradient(${color} ${result.confidence}%, #eadfd8 0)` }}>
            <span>{result.confidence}%</span>
          </div>
        </div>
      </div>

      <div className="grid c2" style={{ marginTop: 28, alignItems: "start" }}>
        <div className="card">
          <h3>Flagged segments</h3>
          <div className="timeline">
            {result.segments.map((s, i) => (
              <i key={i} style={{ left: (s.start / d) * 100 + "%", width: ((s.end - s.start) / d) * 100 + "%" }} />
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", color: "#5f5651", fontSize: 15, margin: "6px 0 14px" }}>
            <span>00:00</span><span>{formatTime(result.duration)}</span>
          </div>
          {result.segments.length === 0 && <p className="muted">No suspicious segments were flagged.</p>}
          {result.segments.map((s, i) => (
            <div className="seg" key={i}>
              <span>{formatTime(s.start)}.0 – {formatTime(s.end)}.0</span>
              <b>score {s.score.toFixed(2)}</b>
            </div>
          ))}
        </div>
        <div className="card">
          <h3>Mel spectrogram</h3>
          <Spectrogram duration={d} segments={result.segments} />
          <p className="muted" style={{ fontSize: 15, marginTop: 10 }}>Dashed boxes mark the regions that influenced the result most.</p>
        </div>
      </div>

      <div style={{ display: "flex", gap: 20, marginTop: 36, flexWrap: "wrap" }}>
        <Link to="/report" className="btn big">View forensic report</Link>
        <Link to="/analyze" className="btn big outline">Analyze another</Link>
      </div>
      <p className="muted" style={{ marginTop: 28, fontSize: 15 }}>
        Demo result from sample data, not output of a trained model. Real results are a guide, not final proof.
      </p>
    </div>
  );
}
