import { useRef } from "react";
import { useTicker } from "./Triptych";

const RW = 192;
const RH = 128;
const FONT = '8px "IBM Plex Mono", ui-monospace, monospace';

const DIM = "rgb(100, 106, 114)";
const GOOD = "rgb(110, 224, 178)";
const WARN = "rgb(214, 52, 79)";
const CURSOR = "rgb(250, 226, 120)";

/** Shows 3-turn active clarification separating routine look-alikes ($0) from rare emergencies (100%). */
export default function FrontierFigure() {
  const ref = useRef<HTMLCanvasElement>(null);
  const frame = useRef(0);

  const draw = () => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    const t = frame.current;
    const interactive = t >= 20;

    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, RW, RH);
    ctx.font = FONT;
    ctx.textBaseline = "top";

    ctx.fillStyle = DIM;
    ctx.fillText(interactive ? "3-turn clarify" : "1-turn triage", 10, 10);
    ctx.fillStyle = interactive ? GOOD : WARN;
    ctx.fillText(interactive ? "$2 / 98%" : "$239 / 18%", 116, 10);

    // Axes
    ctx.strokeStyle = DIM;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(22, 26);
    ctx.lineTo(22, 106);
    ctx.lineTo(180, 106);
    ctx.stroke();

    ctx.fillStyle = DIM;
    ctx.fillText("sens", 2, 26);
    ctx.fillText("cost $ ->", 128, 112);

    // Single-turn cluster (high cost, low sensitivity)
    const ptsSingle = [
      [148, 88],
      [152, 92],
      [158, 86],
      [112, 97],
    ];
    ptsSingle.forEach(([x, y]) => {
      ctx.fillStyle = interactive ? DIM : WARN;
      ctx.fillRect(x - 2, y - 2, 4, 4);
    });

    // Interactive cluster (top-left Pareto frontier: ~$0 cost, ~98% sensitivity)
    const prog = interactive ? Math.min(1, (t - 20) / 14) : 0;
    const ptsInter = [
      [34, 34],
      [30, 30],
      [27, 29],
    ];
    ptsInter.forEach(([tx, ty], i) => {
      const sx = ptsSingle[i][0];
      const sy = ptsSingle[i][1];
      const x = sx + (tx - sx) * prog;
      const y = sy + (ty - sy) * prog;
      ctx.fillStyle = interactive ? GOOD : CURSOR;
      ctx.fillRect(Math.round(x) - 2, Math.round(y) - 2, 5, 5);
    });

    if (interactive && prog > 0.7) {
      ctx.fillStyle = GOOD;
      ctx.fillText("PARETO", 42, 30);
    } else if (!interactive) {
      ctx.fillStyle = WARN;
      ctx.fillText("0% JOINT", 96, 72);
    }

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

  useTicker(ref, 6, tick, still);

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
