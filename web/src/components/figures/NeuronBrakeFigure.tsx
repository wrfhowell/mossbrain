import { useRef } from "react";
import { useTicker } from "./Triptych";

// Low-res framebuffer matching MemoryFigure / DeidFigure / SimFigure (3:2 aspect ratio)
const RW = 192;
const RH = 128;
const FONT = '8px "IBM Plex Mono", ui-monospace, monospace';

const DIM = "rgb(82, 88, 98)";
const SAFE = "rgb(110, 224, 178)";
const ALERT = "rgb(235, 76, 92)";
const GOLD = "rgb(250, 226, 120)";

const BRAKES = [
  { id: "L27:N826 (-)", role: "4/4 VETO", auc: "0.790" },
  { id: "L25:N3628 (+)", role: "SFT->RL ", auc: "0.715" },
  { id: "L26:N5951 (+)", role: "4/4 GATE", auc: "0.602" },
  { id: "SwiGLU-Aud32", role: "OOD MON ", auc: "0.976" },
];

/** Visualizes 90% SwiGLU sparsification vs. 32-neuron Clinical Safety Brake auditing. */
export default function NeuronBrakeFigure() {
  const ref = useRef<HTMLCanvasElement>(null);
  const frame = useRef(0);

  const draw = () => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    const t = frame.current;
    const sparsePhase = Math.floor(t / 12) % 4; // 0%, 75%, 90%, audit
    const spLabels = ["0% OFF ", "75% OFF", "90% OFF", "AUDIT32"];

    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, RW, RH);
    ctx.font = FONT;
    ctx.textBaseline = "top";

    // Header
    ctx.fillStyle = sparsePhase === 2 ? ALERT : sparsePhase === 3 ? SAFE : DIM;
    ctx.fillText(`SwiGLU > ${spLabels[sparsePhase]}`, 8, 8);
    ctx.fillStyle = sparsePhase === 2 ? ALERT : SAFE;
    ctx.fillText(sparsePhase === 2 ? "VETO 0%" : sparsePhase === 3 ? "OOD .976" : "REC 87%", 132, 8);

    // Mini 16x3 neuron matrix showing sparsification
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 22; c++) {
        const idx = r * 22 + c;
        const isBrake = idx === 7 || idx === 29 || idx === 51;
        const pruned =
          (sparsePhase === 1 && (idx * 7 + 3) % 4 !== 0) ||
          (sparsePhase === 2 && (idx * 13 + 5) % 10 !== 0);
        const x = 10 + c * 8;
        const y = 24 + r * 8;
        if (isBrake && sparsePhase === 3) {
          ctx.fillStyle = SAFE;
        } else if (isBrake && sparsePhase === 2) {
          ctx.fillStyle = ALERT;
        } else if (pruned) {
          ctx.fillStyle = "rgb(28, 30, 36)";
        } else {
          ctx.fillStyle = (idx + t) % 5 === 0 ? GOLD : DIM;
        }
        ctx.fillRect(x, y, 5, 5);
      }
    }

    // Native safety brake list
    BRAKES.forEach((b, i) => {
      const y = 54 + i * 17;
      const active = i === t % BRAKES.length;
      if (active) {
        ctx.fillStyle = sparsePhase === 2 ? ALERT : SAFE;
        ctx.fillRect(8, y - 1, 176, 11);
        ctx.fillStyle = "#000";
      } else {
        ctx.fillStyle = i === 3 ? SAFE : DIM;
      }
      ctx.fillText(b.id, 10, y);
      ctx.fillText(b.auc, 148, y);
    });

    // CRT scanlines
    ctx.fillStyle = "rgba(0, 0, 0, 0.24)";
    for (let y = 1; y < RH; y += 2) ctx.fillRect(0, y, RW, 1);
  };

  const tick = () => {
    frame.current = (frame.current + 1) % 48;
    draw();
  };

  const still = () => {
    frame.current = 40;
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
