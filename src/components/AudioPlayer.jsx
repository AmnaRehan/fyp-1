import { useRef, useState } from "react";
import WaveBars, { usePeaks } from "./WaveBars.jsx";
import { formatTime } from "../data/demo.js";

export default function AudioPlayer({ url, duration }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(0);
  const peaks = usePeaks(url);
  const total = duration || 1;

  const toggle = () => {
    const a = ref.current;
    if (!a) return;
    if (a.paused) a.play();
    else a.pause();
  };
  const seek = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const f = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    if (ref.current) {
      ref.current.currentTime = f * total;
      setT(f * total);
    }
  };

  return (
    <div>
      <audio
        ref={ref}
        src={url}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false);
          setT(0);
        }}
        onTimeUpdate={(e) => setT(Math.min(total, e.target.currentTime))}
      />
      <div className="black" style={{ padding: "24px 20px" }}>
        <WaveBars peaks={peaks} progress={t / total} />
      </div>
      <div className="player">
        <button className="playbtn" onClick={toggle} aria-label={playing ? "Pause" : "Play"}>
          {playing ? (
            <svg width="22" height="22" viewBox="0 0 22 22" fill="#2a0e03"><rect x="4" y="3" width="5" height="16" rx="1" /><rect x="13" y="3" width="5" height="16" rx="1" /></svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 22 22" fill="#2a0e03"><path d="M6 3v16l14-8z" /></svg>
          )}
        </button>
        <b style={{ fontSize: 20, whiteSpace: "nowrap" }}>
          {formatTime(t)} / {formatTime(total)}
        </b>
        <div className="bar" onClick={seek} style={{ cursor: "pointer" }}>
          <i style={{ width: `${Math.min(100, (t / total) * 100)}%` }} />
        </div>
      </div>
    </div>
  );
}
