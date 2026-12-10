import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useApp } from "../AppContext.jsx";
import WaveBars, { usePeaks } from "../components/WaveBars.jsx";
import { fakeAnalyze } from "../data/demo.js";

const STEPS = ["Preparing the audio", "Extracting features", "Running the detection model", "Building the explanation"];
const STEP_MS = 900;

export default function Analyzing() {
  const { audio, setResult, addToHistory } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [pct, setPct] = useState(0);
  const peaks = usePeaks(audio ? audio.url : null, 64);

  useEffect(() => {
    if (!audio) return;
    const ids = [];
    STEPS.forEach((_, i) => ids.push(setTimeout(() => setStep(i), i * STEP_MS)));
    const total = STEPS.length * STEP_MS;
    const tick = setInterval(() => setPct((p) => Math.min(99, p + 100 / (total / 100))), 100);
    ids.push(
      setTimeout(() => {
        // DEMO: replace fakeAnalyze with a real fetch("/api/analyze") later.
        const r = fakeAnalyze(audio);
        setResult(r);
        addToHistory({ id: r.id, name: r.name, date: r.date, duration: r.duration, verdict: r.verdict, confidence: r.confidence });
        navigate("/result", { replace: true });
      }, total + 300)
    );
    return () => {
      ids.forEach(clearTimeout);
      clearInterval(tick);
    };
  }, []); // eslint-disable-line

  if (!audio) return <Navigate to="/analyze" replace />;

  return (
    <div className="page narrow">
      <div className="rec-panel">
        <h1>Analyzing your audio</h1>
        <p className="sub">{audio.name} · please wait, this takes a few seconds</p>
        <div style={{ margin: "26px 0 8px" }}>
          <WaveBars peaks={peaks} progress={pct / 100} height={150} />
        </div>
        <div className="progress"><i style={{ width: pct + "%" }} /></div>
        <p style={{ color: "#ff8a00", fontWeight: 600, marginTop: 14, fontSize: 20 }}>
          {STEPS[step]}… {Math.round(pct)}%
        </p>
        <button className="btn outline" style={{ marginTop: 24 }} onClick={() => navigate("/analyze")}>Cancel</button>
      </div>
    </div>
  );
}
