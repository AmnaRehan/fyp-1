I have a React + Vite demo frontend for my final year project "VoxGuard" (deepfake audio detection, FAST-NUCES Lahore). It is in this folder. There is no backend and no trained models yet, so results are hardcoded. Please continue improving it. Read README.md first, then the files in src/.

STACK
- React 18, Vite, react-router-dom, plain CSS (src/index.css). No Tailwind, no other UI library.
- Run: npm install, then npm run dev (http://localhost:5173, Chrome or Edge).

STRUCTURE
- src/pages: Landing, SignIn, SignUp, Onboarding, Dashboard, Analyze (upload + file-ready view), Recording (record + preview), Analyzing, Result, Report, History, Profile, About, Pricing, Support
- src/components: Navbar (and AuthNav), Logo, Footer, WaveBars (+ usePeaks hook), Spectrogram (canvas, drawn by code), AudioPlayer
- src/data/demo.js: ALL hardcoded data (history, pricing, FAQ) and fakeAnalyze()
- src/AppContext.jsx: fake login (localStorage), current audio, result, history

WHAT IS REAL: file picker and drag and drop with 25 MB / 60 s limits, microphone recording (MediaRecorder), playback, waveform from the real audio, Download report (window.print).
WHAT IS HARDCODED: login (any email/password), analysis result (a file name containing fake, clone, tts, synth or ai gives Deepfake 94%, anything else Genuine 91%), history rows, spectrogram picture.
TO CONNECT A REAL BACKEND LATER: replace fakeAnalyze() in src/pages/Analyzing.jsx with fetch("/api/analyze", { method: "POST", body: formData }) that returns the same object shape.

DESIGN RULES (match my Figma)
- Colors: maroon navbar #4C281E, logo text #F3FFF0, orange #FF8A00, button text #2A0E03, black panels #000, dotted upload border #FFB800, cream #FFF6EE, border #EADFD8, gray text #5F5651, red #B3261E, green #1C6B3C.
- Fonts: Inter for text, IBM Plex Mono uppercase for buttons.
- Keep text large and readable. Pages are designed at 1440 px wide.
- Do not invent real numbers, testimonials or names. Pricing uses [PRICE] placeholders. All results are labeled as demo data.

FLOW: Landing -> Sign Up -> Onboarding -> Dashboard -> Analyze -> (file ready or Recording -> preview) -> Analyzing -> Result -> Report. History opens Result. Sign In goes to Dashboard.

WHAT I WANT NEXT: (write your request here)
