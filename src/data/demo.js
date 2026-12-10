// ALL hardcoded demo data lives here.
// When the real models and FastAPI backend are ready, replace fakeAnalyze()
// with a fetch("/api/analyze") call that returns the same shape.

export const history = [
  { id: "h1", name: "Voice sample 01.wav", date: "5 Dec 2026", duration: 8, verdict: "Deepfake", confidence: 94 },
  { id: "h2", name: "Interview_clip.wav", date: "4 Dec 2026", duration: 12, verdict: "Genuine", confidence: 91 },
  { id: "h3", name: "Call_recording.wav", date: "2 Dec 2026", duration: 45, verdict: "Deepfake", confidence: 88 },
  { id: "h4", name: "Recording_004.wav", date: "30 Nov 2026", duration: 6, verdict: "Genuine", confidence: 97 },
];

export const MAX_SIZE_MB = 25;
export const MAX_SECONDS = 60;
export const ACCEPTED = ["audio/wav", "audio/x-wav", "audio/mpeg", "audio/mp3", "audio/flac", "audio/x-flac", "audio/webm", "audio/ogg"];

export const pricing = [
  { name: "Free", price: "$0", features: ["Upload and record", "Verdict and confidence", "Analysis history"], highlight: false },
  { name: "Pro", price: "$20", features: ["Everything in Free", "Forensic reports", "[PLAN LIMIT]"], highlight: true },
  { name: "Organization", price: "$40", features: ["Everything in Pro", "[TEAM FEATURES]", "Priority support"], highlight: false },
];

export const faqs = [
  { q: "Which audio formats can I upload?", a: "WAV, MP3 and FLAC files up to 25 MB and 60 seconds." },
  { q: "How accurate is the result?", a: "Results are a guide, not final proof. Noise, compression and new voice tools can affect accuracy." },
  { q: "Is my audio stored?", a: "In this demo nothing leaves your browser. In the full system, files are kept only to build your history." },
  { q: "What do the flagged segments mean?", a: "They are the short parts of the recording that influenced the model most toward its verdict." },
];

// Builds a full result object from a history row (so "View" opens the Result page).
export function resultFromHistory(h) {
  const d = Math.max(h.duration, 2);
  const segments =
    h.verdict === "Deepfake"
      ? [
          { start: +(d * 0.25).toFixed(1), end: +(d * 0.25 + 1).toFixed(1), score: 0.91 },
          { start: +(d * 0.62).toFixed(1), end: +(d * 0.62 + 1).toFixed(1), score: 0.84 },
        ]
      : [];
  return { ...h, model: "Wav2Vec 2.0 (demo)", size: 0, segments };
}

export function formatTime(sec) {
  const s = Math.max(0, Math.round(sec || 0));
  const m = Math.floor(s / 60);
  return String(m).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
}

export function formatSize(bytes) {
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(0) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

// Demo rule: a file whose name contains fake / clone / tts / ai / synth is reported as Deepfake.
// This lets you show both outcomes during the demo.
export function fakeAnalyze(audio) {
  const looksFake = /fake|clone|tts|synth|\bai\b|_ai|ai_/i.test(audio.name);
  const d = Math.max(audio.duration || 8, 2);
  const segments = looksFake
    ? [
        { start: +(d * 0.25).toFixed(1), end: +(d * 0.25 + 1).toFixed(1), score: 0.91 },
        { start: +(d * 0.62).toFixed(1), end: +(d * 0.62 + 1).toFixed(1), score: 0.84 },
      ]
    : [];
  return {
    id: "r" + Date.now(),
    name: audio.name,
    date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
    duration: Math.round(d),
    size: audio.size,
    verdict: looksFake ? "Deepfake" : "Genuine",
    confidence: looksFake ? 94 : 91,
    model: "Wav2Vec 2.0 (demo)",
    segments,
  };
}
