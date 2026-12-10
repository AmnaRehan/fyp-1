# VoxGuard demo frontend

React + Vite demo of the VoxGuard screens. No backend and no trained models yet.

## Run

```
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173). Use Chrome or Edge.
Microphone recording only works on localhost or https.

## What is real and what is hardcoded

Real in the browser:
- file picker and drag and drop, with the 25 MB / 60 s checks
- microphone recording, live level bars, preview and playback
- waveform drawn from the actual audio
- Download report (prints the page, choose "Save as PDF")

Hardcoded (all in `src/data/demo.js`):
- history rows, dashboard numbers, pricing, FAQ
- the analysis result. A file whose name contains `fake`, `clone`, `tts`, `synth` or `ai`
  is reported as Deepfake (94%), anything else as Genuine (91%). Use this to demo both outcomes.
- login (any email and password works)
- the spectrogram picture (drawn by code, not computed from the audio)

## Connecting the real backend later

Replace `fakeAnalyze(audio)` in `src/pages/Analyzing.jsx` with a call like:

```js
const form = new FormData();
form.append("file", blob);
const res = await fetch("/api/analyze", { method: "POST", body: form });
const result = await res.json(); // same shape as fakeAnalyze() returns
```

## Folder map

- `src/pages` one file per screen
- `src/components` navbar, waveform, spectrogram, audio player
- `src/data/demo.js` all sample data
- `src/AppContext.jsx` login state, current audio, result, history
- `src/index.css` colors and styles
