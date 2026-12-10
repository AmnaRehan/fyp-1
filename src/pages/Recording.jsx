import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../AppContext.jsx";
import AudioPlayer from "../components/AudioPlayer.jsx";
import WaveBars from "../components/WaveBars.jsx";
import { MAX_SECONDS, formatSize, formatTime } from "../data/demo.js";

const N = 48;

export default function Recording() {
  const { audio, setAudio } = useApp();
  const navigate = useNavigate();
  const [stage, setStage] = useState("idle"); // idle | recording | preview
  const [secs, setSecs] = useState(0);
  const [bars, setBars] = useState(() => Array(N).fill(0.08));
  const [error, setError] = useState("");

  const rec = useRef(null);
  const stream = useRef(null);
  const chunks = useRef([]);
  const timer = useRef(null);
  const raf = useRef(null);
  const ctxRef = useRef(null);
  const secsRef = useRef(0);
  const discardRef = useRef(false);

  const cleanup = () => {
    clearInterval(timer.current);
    cancelAnimationFrame(raf.current);
    if (stream.current) stream.current.getTracks().forEach((t) => t.stop());
    if (ctxRef.current) ctxRef.current.close().catch(() => {});
    stream.current = null;
    ctxRef.current = null;
  };

  useEffect(() => {
    setAudio(null);
    return cleanup;
  }, []); // eslint-disable-line

  const start = async () => {
    setError("");
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.current = s;
      chunks.current = [];
      discardRef.current = false;
      const r = new MediaRecorder(s);
      rec.current = r;
      r.ondataavailable = (e) => e.data.size && chunks.current.push(e.data);
      r.onstop = () => {
        if (discardRef.current) {
          discardRef.current = false;
          cleanup();
          setSecs(0);
          setBars(Array(N).fill(0.08));
          setStage("idle");
          return;
        }
        const type = r.mimeType || "audio/webm";
        const blob = new Blob(chunks.current, { type });
        const ext = type.includes("ogg") ? "ogg" : type.includes("mp4") ? "m4a" : "webm";
        const d = new Date();
        const stamp = String(d.getHours()).padStart(2, "0") + String(d.getMinutes()).padStart(2, "0");
        setAudio({
          name: `Recording_${stamp}.${ext}`,
          size: blob.size,
          duration: Math.max(1, secsRef.current),
          url: URL.createObjectURL(blob),
          source: "record",
          format: ext.toUpperCase(),
        });
        cleanup();
        setStage("preview");
      };

      // live level bars
      const AC = window.AudioContext || window.webkitAudioContext;
      const ctx = new AC();
      ctxRef.current = ctx;
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      ctx.createMediaStreamSource(s).connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);
      let last = 0;
      const loop = (now) => {
        raf.current = requestAnimationFrame(loop);
        if (now - last < 60) return;
        last = now;
        analyser.getByteFrequencyData(data);
        const level = data.slice(0, 40).reduce((a, b) => a + b, 0) / 40 / 255;
        setBars((prev) => [...prev.slice(1), Math.min(1, 0.08 + level * 2.2)]);
      };
      raf.current = requestAnimationFrame(loop);

      secsRef.current = 0;
      setSecs(0);
      timer.current = setInterval(() => {
        secsRef.current += 1;
        setSecs(secsRef.current);
        if (secsRef.current >= MAX_SECONDS) stop();
      }, 1000);

      r.start();
      setStage("recording");
    } catch (e) {
      setError("Microphone access was blocked or no microphone was found. Allow it in your browser settings and try again.");
    }
  };

  const stop = () => {
    if (rec.current && rec.current.state !== "inactive") rec.current.stop();
  };

  // discard while recording, or discard a finished recording
  const discard = () => {
    if (stage === "recording") {
      discardRef.current = true;
      stop();
    } else {
      setAudio(null);
      setSecs(0);
      setBars(Array(N).fill(0.08));
      setStage("idle");
    }
  };

  // ---------- preview (UC-11) ----------
  if (stage === "preview" && audio) {
    return (
      <div className="page narrow">
        <h1 className="center">Review your recording</h1>
        <p className="muted center" style={{ fontSize: 22, marginBottom: 36 }}>
          {audio.name} · {formatTime(audio.duration)} · {formatSize(audio.size)}
        </p>
        <div className="card">
          <AudioPlayer url={audio.url} duration={audio.duration} />
        </div>
        <div style={{ display: "flex", gap: 20, justifyContent: "center", marginTop: 36 }}>
          <button className="btn big red" onClick={discard}>Discard</button>
          <button className="btn big" onClick={() => navigate("/analyzing")}>Analyze</button>
        </div>
      </div>
    );
  }

  // ---------- idle / recording ----------
  const recording = stage === "recording";
  return (
    <div className="page narrow">
      <div className="rec-panel">
        <h1>{recording ? "Recording" : "Record your audio"}</h1>
        <p className="sub">
          {recording ? "Speak clearly. Recording stops automatically at 60 seconds." : "Record a short voice sample with your microphone."}
        </p>
        {recording && <div className="rec-label"><span className="rec-dot" />REC</div>}
        <div className="timer" style={{ margin: "6px 0 10px" }}>{formatTime(secs)}</div>
        <WaveBars peaks={bars} progress={1} height={150} />
        <div style={{ display: "flex", gap: 16, justifyContent: "center", marginTop: 36 }}>
          {!recording && <button className="btn" onClick={start}>Start recording</button>}
          {recording && <button className="btn" onClick={stop}>Stop recording</button>}
          {recording && <button className="btn outline" onClick={discard}>Discard</button>}
        </div>
      </div>
      {error && <div className="error center" style={{ marginTop: 20, fontSize: 19 }}>{error}</div>}
      <p className="muted center" style={{ marginTop: 24, fontSize: 15 }}>The browser will ask for microphone permission the first time.</p>
    </div>
  );
}
