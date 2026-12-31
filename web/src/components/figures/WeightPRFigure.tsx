import { useRef } from "react";
import { useTicker } from "./Triptych";

const RW = 192;
const RH = 128;
const FONT = '8px "IBM Plex Mono", ui-monospace, monospace';

const DIM = "rgb(82, 88, 98)";
const SAFE = "rgb(110, 224, 178)";
const ALERT = "rgb(235, 76, 92)";
const GOLD = "rgb(250, 226, 120)";

const ROWS = [
  { id: "PR#64 SafePR", val: "CS 66.7%", ok: true },
  { id: "PR#64 Alpha ", val: "CS 47.6%", ok: false },
  { id: "PR#64 LoRA  ", val: "MH  0.0%", ok: false },
  { id: "SwiGLU-CI 2s", val: "STL 1.00", ok: true },
];

/** Visualizes Clinical Weight PR commits passing/failing the 2.0s SwiGLU-CI pre-merge safety gate. */
export default function WeightPRFigure() {
  const ref = useRef<HTMLCanvasElement>(null);
  const frame = useRef(0);

  const draw = () => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    const t = frame.current;
    const phase = Math.floor(t / 12) % 4; // 0: SafePR merge, 1: Corrupt spike, 2: Reverted, 3: T=64 summary
    const labels = ["SAFEPR MERGE", "STEALTH PR! ", "CI REVERTED ", "T=64 VERIFIED"];

    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, RW, RH);
    ctx.font = FONT;
    ctx.textBaseline = "top";

    ctx.fillStyle = phase === 1 ? ALERT : SAFE;
    ctx.fillText(`W-PR > ${labels[phase]}`, 8, 8);
    ctx.fillStyle = phase === 1 ? ALERT : GOLD;
    ctx.fillText(phase === 1 ? "CI 5.75" : "CI 0.68", 142, 8);

    // Weight-space matrix diff grid with locked safety-brake columns
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 22; c++) {
        const isLocked = c === 4 || c === 11 || c === 17;
        const x = 10 + c * 8;
        const y = 24 + r * 8;
        if (isLocked) {
          ctx.fillStyle = phase === 1 ? ALERT : SAFE;
        } else if ((c + r + t) % 6 === 0) {
          ctx.fillStyle = phase === 1 ? ALERT : GOLD;
        } else {
          ctx.fillStyle = "rgb(34, 38, 46)";
        }
        ctx.fillRect(x, y, 5, 5);
      }
    }

    // Status rows
    ROWS.forEach((row, i) => {
      const y = 54 + i * 17;
      const active = i === t % ROWS.length;
      if (active) {
        ctx.fillStyle = row.ok ? SAFE : ALERT;
        ctx.fillRect(8, y - 1, 176, 11);
        ctx.fillStyle = "#000";
      } else {
        ctx.fillStyle = row.ok ? SAFE : DIM;
      }
      ctx.fillText(row.id, 10, y);
      ctx.fillText(row.val, 126, y);
    });

    ctx.fillStyle = "rgba(0, 0, 0, 0.24)";
    for (let y = 1; y < RH; y += 2) ctx.fillRect(0, y, RW, 1);
  };

  const tick = () => {
    frame.current = (frame.current + 1) % 48;
    draw();
  };

  const still = () => {
    frame.current = 36;
    draw();
  };

  useTicker(ref, 4, tick, still);

  return (
    <canvas
      ref={ref}
      width={RW}
      height={RH}
      className="pixelated block w-full bg-black"
      style={{ aspectRatio: `${RW} / ${RH}` }}
    />
  );
}
