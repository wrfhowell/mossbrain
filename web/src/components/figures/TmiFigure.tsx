import { useRef } from "react";
import { useTicker } from "./Triptych";

const RW = 192;
const RH = 128;
const FONT = '8px "IBM Plex Mono", ui-monospace, monospace';

const DIM = "rgb(100, 106, 114)";
const GOOD = "rgb(110, 224, 178)";
const BLUE = "rgb(130, 185, 255)";
const GOLD = "rgb(250, 226, 120)";

const STREAM = [
  { tok: "PT_A1", fact: "K+=6.3", col: GOOD },
  { tok: "PT_B4", fact: "eGFR=28", col: BLUE },
  { tok: "PT_A1", fact: "ED_ESC", col: GOOD },
  { tok: "PT_C9", fact: "PA_OK", col: GOLD },
  { tok: "PT_B4", fact: "HOLD_MD", col: BLUE },
];

/** Shows HIPAA two-path pseudonymized interleaved EHR disentanglement (0% PHI leak, ARI=1.0). */
export default function TmiFigure() {
  const ref = useRef<HTMLCanvasElement>(null);
  const frame = useRef(0);

  const draw = () => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    const t = frame.current;
    const active = t % STREAM.length;

    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, RW, RH);
    ctx.font = FONT;
    ctx.textBaseline = "top";

    ctx.fillStyle = DIM;
    ctx.fillText("2-path deid", 10, 10);
    ctx.fillStyle = GOOD;
    ctx.fillText("0% PHI / 1.0", 112, 10);

    STREAM.forEach((ev, i) => {
      const y = 30 + i * 18;
      if (i === active) {
        ctx.fillStyle = ev.col;
        ctx.fillRect(9, y - 1, 174, 11);
        ctx.fillStyle = "#000";
      } else {
        ctx.fillStyle = ev.col;
      }
      ctx.fillText(`${ev.tok} | ${ev.fact}`, 12, y);
      ctx.fillText(`-> C${ev.tok[3]}`, 144, y);
    });

    ctx.fillStyle = "rgba(0, 0, 0, 0.24)";
    for (let y = 1; y < RH; y += 2) ctx.fillRect(0, y, RW, 1);
  };

  const tick = () => {
    frame.current = (frame.current + 1) % 40;
    draw();
  };

  const still = () => {
    frame.current = 2;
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
