import { useRef } from "react";
import { useTicker } from "./Triptych";

const RW = 192;
const RH = 128;
const FONT = '8px "IBM Plex Mono", ui-monospace, monospace';

const DIM = "rgb(100, 106, 114)";
const GOOD = "rgb(110, 224, 178)";
const WARN = "rgb(214, 52, 79)";
const GOLD = "rgb(250, 226, 120)";

const FEEDS = [
  { site: "Quesnel CT", status: "OFFLINE", fix: "BC-PTN" },
  { site: "Hwy 97/Air", status: "ICING", fix: "TNKase" },
  { site: "Whitecourt", status: "NO TNK", fix: "Altepl." },
  { site: "Merritt ED", status: "DIVERT", fix: "BCEHS" },
  { site: "36h EHR", status: "STALE!", fix: "TTL<15m" },
];

/** Shows live Western Canadian rural Care-Graph telemetry overriding static assumptions. */
export default function RuralOpsFigure() {
  const ref = useRef<HTMLCanvasElement>(null);
  const frame = useRef(0);

  const draw = () => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    const t = frame.current;
    const active = t % FEEDS.length;

    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, RW, RH);
    ctx.font = FONT;
    ctx.textBaseline = "top";

    ctx.fillStyle = DIM;
    ctx.fillText("bc/ab liveops", 10, 10);
    ctx.fillStyle = GOOD;
    ctx.fillText("47->89%", 132, 10);

    FEEDS.forEach((f, i) => {
      const y = 30 + i * 18;
      if (i === active) {
        ctx.fillStyle = GOLD;
        ctx.fillRect(9, y - 1, 174, 11);
        ctx.fillStyle = "#000";
        ctx.fillText(f.site, 12, y);
        ctx.fillText(f.status, 86, y);
        ctx.fillText(f.fix, 138, y);
      } else {
        ctx.fillStyle = DIM;
        ctx.fillText(f.site, 12, y);
        ctx.fillStyle = WARN;
        ctx.fillText(f.status, 86, y);
        ctx.fillStyle = GOOD;
        ctx.fillText(f.fix, 138, y);
      }
    });

    ctx.fillStyle = "rgba(0, 0, 0, 0.24)";
    for (let y = 1; y < RH; y += 2) ctx.fillRect(0, y, RW, 1);
  };

  const tick = () => {
    frame.current = (frame.current + 1) % 40;
    draw();
  };

  const still = () => {
    frame.current = 0;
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
