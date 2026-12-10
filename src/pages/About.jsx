const rows = [
  ["Why we built it", "Cloned and synthetic voices can be used for scams, impersonation and false information. We wanted a simple way for anyone to check a suspicious clip."],
  ["How it works", "Your audio is cleaned and split into short parts. A model scores each part, and the parts that look suspicious are marked on a timeline."],
  ["What we tested", "We compared MFCC + SVM, a Mel-spectrogram CNN and Wav2Vec 2.0 on ASVspoof 2019 LA. Wav2Vec 2.0 did best, with an Equal Error Rate of 8.36% (lower is better)."],
  ["What to keep in mind", "No detector is always right. Noise, compression and new voice tools can affect results, so treat them as a guide and not as final proof."],
];

export default function About() {
  return (
    <>
      <div className="band">
        <div className="inner">
          <h1 style={{ color: "#f3fff0", fontSize: 64 }}>About VoxGuard</h1>
          <p>A final year project on detecting AI-generated speech.</p>
          <div style={{ width: 120, height: 8, background: "#ff8a00", marginTop: 20 }} />
        </div>
      </div>
      <div className="page" style={{ paddingTop: 20 }}>
        {rows.map(([h, p]) => (
          <div className="about-row" key={h}>
            <h3>{h}</h3>
            <p>{p}</p>
          </div>
        ))}
      </div>
    </>
  );
}
