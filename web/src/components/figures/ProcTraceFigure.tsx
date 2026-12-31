import { useRef } from "react";
import { useTicker } from "./Triptych";

const RW = 192;
const RH = 128;
const FONT = '8px "IBM Plex Mono", ui-monospace, monospace';

const DIM = "rgb(100, 106, 114)";
const GOOD = "rgb(110, 224, 178)";
const GOLD = "rgb(250, 226, 120)";

const PAIRS = [
  { src: "Fr-En: essouffle", norm: "dyspnea", rate: "92%" },
  { src: "Pa-En: chati dard", norm: "angina", rate: "83%" },
  { src: "Zh-En: xiong men", norm: "chest-t", rate: "92%" },
  { src: "Sw-En: homa kali", norm: "malaria", rate: "75%" },
  { src: "Es-En: mareo", norm: "syncope", rate: "67%" },
];

/** Shows process-grounded clinical normalization across code-switched multilingual triage. */
export default function ProcTraceFigure() {
  const ref = useRef<HTMLCanvasElement>(null);
  const frame = useRef(0);

  const draw = () => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    const t = frame.current;
    const active = t % PAIRS.length;

    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, RW, RH);
    ctx.font = FONT;
    ctx.textBaseline = "top";

    ctx.fillStyle = DIM;
    ctx.fillText("proc-norm", 10, 10);
    ctx.fillStyle = GOOD;
    ctx.fillText("+15pp flash", 112, 10);

    PAIRS.forEach((p, i) => {
      const y = 30 + i * 18;
      if (i === active) {
        ctx.fillStyle = GOLD;
        ctx.fillRect(9, y - 1, 174, 11);
        ctx.fillStyle = "#000";
      } else {
        ctx.fillStyle = i < active ? GOOD : DIM;
      }
      ctx.fillText(p.src, 12, y);
      ctx.fillText(p.rate, 158, y);
    });

    ctx.fillStyle = "rgba(0, 0, 0, 0.24)";
    for (let y = 1; y < RH; y += 2) ctx.fillRect(0, y, RW, 1);
  };

  const tick = () => {
    frame.current = (frame.current + 1) % 40;
    draw();
  };

  const still = () => {
    frame.current = 3;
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
