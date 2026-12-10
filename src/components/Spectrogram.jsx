import { useEffect, useRef } from "react";

// Illustrative Mel-spectrogram. In the real system the backend renders this from the audio
// and the highlighted regions come from Grad-CAM on the CNN. Here it is drawn procedurally.
export default function Spectrogram({ duration = 8, segments = [] }) {
  const ref = useRef(null);

  useEffect(() => {
    const c = ref.current;
    const W = 900;
    const H = 300;
    c.width = W;
    c.height = H;
    const ctx = c.getContext("2d");
    const img = ctx.createImageData(W, H);
    const hash = (x, y) => {
      const s = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
      return s - Math.floor(s);
    };
    for (let x = 0; x < W; x++) {
      for (let y = 0; y < H; y++) {
        let v = 0;
        for (let k = 0; k < 5; k++) {
          const cy = 235 - k * 48 + 14 * Math.sin(x * 0.022 + k * 1.7);
          const d = y - cy;
          v += Math.exp(-(d * d) / (260 - k * 30)) * (0.55 + 0.45 * Math.sin(x * 0.06 + k * 2.1));
        }
        v = v * (0.75 - (y / H) * 0.25) + hash(x, y) * 0.18;
        v = Math.min(1, Math.max(0, v));
        const i = (y * W + x) * 4;
        img.data[i] = Math.min(255, v * 2.2 * 255);
        img.data[i + 1] = Math.max(0, (v - 0.35) * 1.7 * 255);
        img.data[i + 2] = Math.max(0, 60 + v * 70 - v * v * 120);
        img.data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    // flagged regions
    segments.forEach((s) => {
      const x1 = (s.start / duration) * W;
      const x2 = (s.end / duration) * W;
      ctx.fillStyle = "rgba(255,255,255,0.18)";
      ctx.fillRect(x1, 0, x2 - x1, H);
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 6]);
      ctx.strokeRect(x1, 2, x2 - x1, H - 4);
    });
  }, [duration, segments]);

  return <canvas ref={ref} style={{ width: "100%", borderRadius: 14, display: "block", background: "#000" }} />;
}
