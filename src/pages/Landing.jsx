import { Link } from "react-router-dom";

const cards = [
  { title: "Record or Upload", text: "Record in your browser or upload an audio file you already have.", bg: "#FFE3C7" },
  { title: "Detect Deepfakes", text: "See whether the voice looks genuine or deepfake, with a confidence score.", bg: "#F3D9CF" },
  { title: "Get a Report", text: "View the suspicious parts on a timeline and keep a forensic report.", bg: "#FFF0C2" },
];

const bars = [30, 55, 90, 50, 120, 80, 150, 100, 60, 130, 90, 45, 110, 70, 35];

function HeroArt() {
  return (
    <svg viewBox="0 0 520 440" width="100%" style={{ maxWidth: 560 }}>
      <defs>
        <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="#FFD7A8" /></pattern>
      </defs>
      <rect width="520" height="440" rx="28" fill="url(#dots)" />
      <rect x="30" y="70" width="400" height="260" rx="22" fill="#fff" stroke="#EADFD8" strokeWidth="2" />
      <g stroke="#FF8A00" strokeWidth="11" strokeLinecap="round">
        {bars.map((h, i) => (
          <path key={i} d={`M${62 + i * 24} ${200 - h / 2}v${h}`} />
        ))}
      </g>
      <rect x="300" y="30" width="190" height="120" rx="16" fill="#fff" stroke="#EADFD8" strokeWidth="2" />
      <text x="320" y="62" fontSize="13" fontWeight="700" fill="#B3261E">⚠ DEEPFAKE DETECTED</text>
      <text x="320" y="108" fontSize="44" fontWeight="700" fill="#111">94%</text>
      <text x="320" y="134" fontSize="14" fill="#5F5651">Confidence</text>
      <rect x="280" y="290" width="215" height="96" rx="16" fill="#fff" stroke="#EADFD8" strokeWidth="2" />
      <circle cx="312" cy="324" r="14" fill="#FFE3C7" />
      <text x="338" y="320" fontSize="14" fontWeight="700" fill="#111">call_recording.wav</text>
      <text x="338" y="340" fontSize="12" fill="#5F5651">00:45 · Deepfake</text>
      <rect x="302" y="354" width="170" height="8" rx="4" fill="#EADFD8" />
      <rect x="302" y="354" width="150" height="8" rx="4" fill="#B3261E" />
    </svg>
  );
}

export default function Landing() {
  return (
    <>
      <div className="hero2">
        <div>
          <span className="pill">Deepfake audio detection</span>
          <h1>
            Hear the Truth.
            <br />
            Detect the Fake.
          </h1>
          <p className="lead">
            Voice cloning makes fake speech hard to catch by ear. VoxGuard checks your recording for signs of it and
            shows you which parts look suspicious.
          </p>
          <div className="btn-row">
            <Link to="/signup" className="btn big">Get started</Link>
            <Link to="/signup" className="btn big sq" aria-label="Get started">→</Link>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <HeroArt />
        </div>
      </div>

      <div className="section cream">
        <div className="inner center">
          <h2>Built on tested models</h2>
          <div className="grid c3" style={{ marginTop: 40 }}>
            <div>
              <div className="stat">8.36%</div>
              <b>Best Equal Error Rate</b>
              <p className="muted">ASVspoof 2019 LA, lower is better</p>
            </div>
            <div>
              <div className="stat">3</div>
              <b>Models compared</b>
              <p className="muted">From classic to deep learning</p>
            </div>
            <div>
              <div className="stat">60 sec</div>
              <b>Maximum clip length</b>
              <p className="muted">File size up to 25 MB</p>
            </div>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="inner center">
          <h2>What you can do with VoxGuard</h2>
          <p className="muted" style={{ fontSize: 22 }}>From a raw recording to a clear report</p>
          <div className="grid c3" style={{ marginTop: 40, textAlign: "left" }}>
            {cards.map((c) => (
              <div key={c.title} className="card" style={{ background: c.bg, borderColor: c.bg, minHeight: 240 }}>
                <h3>{c.title}</h3>
                <p style={{ fontSize: 20, color: "#4c281e" }}>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="band center">
        <div className="inner">
          <h2 style={{ color: "#fff" }}>Not sure about a voice?</h2>
          <p>Check it now. Results are a guide, not final proof.</p>
          <Link to="/analyze" className="btn big" style={{ marginTop: 16 }}>Analyze audio</Link>
        </div>
      </div>
    </>
  );
}
