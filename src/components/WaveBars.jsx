import { useEffect, useState } from "react";

function fallback(n) {
  return Array.from({ length: n }, (_, i) => 0.25 + 0.6 * Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.37)));
}

// Real peaks from an audio file URL (falls back to a pattern if decoding fails).
export function usePeaks(url, n = 48) {
  const [peaks, setPeaks] = useState(() => fallback(n));
  useEffect(() => {
    if (!url) return;
    let dead = false;
    (async () => {
      try {
        const buf = await (await fetch(url)).arrayBuffer();
        const AC = window.AudioContext || window.webkitAudioContext;
        const ctx = new AC();
        const audio = await ctx.decodeAudioData(buf);
        const data = audio.getChannelData(0);
        const step = Math.max(1, Math.floor(data.length / n));
        const skip = Math.max(1, Math.ceil(step / 200));
        const out = [];
        for (let i = 0; i < n; i++) {
          let max = 0;
          const end = Math.min((i + 1) * step, data.length);
          for (let j = i * step; j < end; j += skip) max = Math.max(max, Math.abs(data[j]));
          out.push(max);
        }
        const top = Math.max(...out) || 1;
        if (!dead) setPeaks(out.map((v) => Math.max(0.08, v / top)));
        ctx.close();
      } catch (e) {
        /* keep fallback */
      }
    })();
    return () => {
      dead = true;
    };
  }, [url, n]);
  return peaks;
}

// Bars drawn as SVG. progress 0..1 colours the played part brighter.
export default function WaveBars({ peaks, progress = 0, height = 220, dim = "#8c5a22", bright = "#ff8a00" }) {
  const n = peaks.length;
  const step = 16;
  return (
    <svg viewBox={`0 0 ${n * step} 200`} width="100%" height={height} preserveAspectRatio="none" style={{ display: "block" }}>
      {peaks.map((p, i) => {
        const h = Math.max(10, p * 180);
        return (
          <rect key={i} x={i * step + 3} y={100 - h / 2} width={9} height={h} rx={4.5} fill={i / n < progress ? bright : dim} />
        );
      })}
    </svg>
  );
}
