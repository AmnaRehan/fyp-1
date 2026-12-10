import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../AppContext.jsx";
import AudioPlayer from "../components/AudioPlayer.jsx";
import { MAX_SECONDS, MAX_SIZE_MB, formatSize, formatTime } from "../data/demo.js";

export default function Analyze() {
  const { audio, setAudio } = useApp();
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [error, setError] = useState("");
  const [over, setOver] = useState(false);
  const [uploading, setUploading] = useState(null); // { name, pct }

  // start fresh every time the page opens
  useEffect(() => {
    setAudio(null);
  }, []); // eslint-disable-line

  const onFile = (f) => {
    setError("");
    if (!f) return;
    if (!/\.(wav|mp3|flac)$/i.test(f.name) && !(f.type || "").startsWith("audio/")) {
      return setError("Please choose a WAV, MP3 or FLAC file.");
    }
    if (f.size > MAX_SIZE_MB * 1024 * 1024) {
      return setError(`This file is larger than ${MAX_SIZE_MB} MB.`);
    }
    const url = URL.createObjectURL(f);
    const probe = new Audio();
    probe.src = url;
    probe.onerror = () => {
      setError("This audio file could not be read.");
      URL.revokeObjectURL(url);
    };
    probe.onloadedmetadata = () => {
      if (probe.duration > MAX_SECONDS) {
        URL.revokeObjectURL(url);
        return setError(`This audio is longer than ${MAX_SECONDS} seconds.`);
      }
      // short simulated upload progress so it feels like a real upload
      let pct = 0;
      setUploading({ name: f.name, pct });
      const id = setInterval(() => {
        pct += 14;
        if (pct >= 100) {
          clearInterval(id);
          setUploading(null);
          setAudio({
            name: f.name,
            size: f.size,
            duration: probe.duration,
            url,
            source: "upload",
            format: (f.name.split(".").pop() || "").toUpperCase(),
          });
        } else {
          setUploading({ name: f.name, pct });
        }
      }, 90);
    };
  };

  const reset = () => {
    setAudio(null);
    setError("");
    if (inputRef.current) inputRef.current.value = "";
  };

  const fileInput = (
    <input
      ref={inputRef}
      type="file"
      accept=".wav,.mp3,.flac,audio/*"
      style={{ display: "none" }}
      onChange={(e) => onFile(e.target.files[0])}
    />
  );

  // ---------- uploading ----------
  if (uploading) {
    return (
      <div className="page narrow center">
        <h1>Uploading…</h1>
        <div className="card" style={{ marginTop: 30, textAlign: "left" }}>
          <b style={{ fontSize: 22 }}>{uploading.name}</b>
          <div className="bar" style={{ marginTop: 18 }}><i style={{ width: uploading.pct + "%" }} /></div>
          <p className="muted" style={{ marginTop: 10 }}>{uploading.pct}%</p>
        </div>
      </div>
    );
  }

  // ---------- file ready ----------
  if (audio) {
    return (
      <div className="page">
        <h1>Your file is ready</h1>
        <p className="muted" style={{ fontSize: 22, marginBottom: 36 }}>Preview the audio, check the details, then start the analysis.</p>
        <div className="grid" style={{ gridTemplateColumns: "2fr 1fr", alignItems: "start" }}>
          <div className="card">
            <div className="file-row">
              <div className="file-icon">
                <svg width="36" height="36" viewBox="0 0 36 36" stroke="#4c281e" strokeWidth="4" strokeLinecap="round"><path d="M10 14v8M18 8v20M26 15v6" /></svg>
              </div>
              <div style={{ flex: 1 }}>
                <b style={{ fontSize: 26 }}>{audio.name}</b>
                <div className="muted">{audio.format} · {formatSize(audio.size)} · {formatTime(audio.duration)}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <button className="btn sm red" onClick={reset}>✕ Remove</button>
                <div style={{ color: "#1c6b3c", fontWeight: 600, marginTop: 8, fontSize: 16 }}>✓ Upload complete</div>
              </div>
            </div>
            <AudioPlayer url={audio.url} duration={audio.duration} />
          </div>
          <div>
            <div className="card cream">
              <h3>File details</h3>
              <div className="detail"><span className="muted">Format</span><b>{audio.format}</b></div>
              <div className="detail"><span className="muted">Size</span><b>{formatSize(audio.size)}</b></div>
              <div className="detail"><span className="muted">Duration</span><b>{formatTime(audio.duration)}</b></div>
            </div>
            <button className="btn block big" style={{ marginTop: 24 }} onClick={() => navigate("/analyzing")}>Analyze audio</button>
            <button className="btn block big outline" style={{ marginTop: 16 }} onClick={() => { reset(); setTimeout(() => inputRef.current && inputRef.current.click(), 50); }}>Change file</button>
          </div>
        </div>
        {fileInput}
        <p className="muted center" style={{ marginTop: 36, fontSize: 16 }}>Supported: WAV, MP3, FLAC · up to 25 MB · up to 60 seconds</p>
      </div>
    );
  }

  // ---------- choose upload or record ----------
  return (
    <div className="page">
      <h1 className="center">Verify what you hear</h1>
      <p className="muted center" style={{ fontSize: 22, marginBottom: 40 }}>AI-powered detection for manipulated speech</p>
      <div className="bigpanel">
        <div
          className={"dropbox" + (over ? " over" : "")}
          onDragOver={(e) => { e.preventDefault(); setOver(true); }}
          onDragLeave={() => setOver(false)}
          onDrop={(e) => { e.preventDefault(); setOver(false); onFile(e.dataTransfer.files[0]); }}
        >
          <svg width="46" height="46" viewBox="0 0 46 46" fill="none" stroke="#ffb800" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: 12 }}><path d="M23 32V10M14 19l9-9 9 9M8 38h30" /></svg>
          <div className="t">Upload an audio file</div>
          <div className="s">Drag and drop your recording here</div>
          <button className="btn sm" onClick={() => inputRef.current.click()}>Browse files</button>
        </div>
        <div className="vline" />
        <div className="micbox">
          <div className="micicon">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="#2a0e03" strokeWidth="3.5" strokeLinecap="round"><rect x="14" y="5" width="12" height="20" rx="6" /><path d="M8 19a12 12 0 0 0 24 0M20 31v5M14 36h12" /></svg>
          </div>
          <div className="t">Record your audio</div>
          <div className="s">Record your live voice through your microphone</div>
          <button className="btn sm" onClick={() => navigate("/record")}>Start recording</button>
        </div>
      </div>
      {error && <div className="error center" style={{ marginTop: 24, fontSize: 20 }}>{error}</div>}
      <p className="muted center" style={{ marginTop: 28, fontSize: 16 }}>Supported: WAV, MP3, FLAC · up to 25 MB · up to 60 seconds</p>
      {fileInput}
    </div>
  );
}
