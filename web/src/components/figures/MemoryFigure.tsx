import { useRef } from "react";
import { useTicker } from "./Triptych";

// Low-res framebuffer matching DeidFigure / SimFigure (3:2 aspect ratio)
const RW = 192;
const RH = 128;
const FONT = '8px "IBM Plex Mono", ui-monospace, monospace';

const DIM = "rgb(100, 106, 114)";
const LOCK = "rgb(110, 224, 178)";
const PRUNE = "rgb(214, 52, 79)";
const CURSOR = "rgb(250, 226, 120)";

type Node = { label: string; indelible: boolean };
const NODES: Node[] = [
  { label: "2023 HIT (SRA+)", indelible: true },
  { label: "2024 dental ok", indelible: false },
  { label: "2021 splenect.", indelible: true },
  { label: "2025 copy-fwd", indelible: false },
  { label: "2022 MH / RYR1", indelible: true },
];

/** Shows 4-epoch streaming consolidation locking indelible clinical facts while pruning filler. */
export default function MemoryFigure() {
  const ref = useRef<HTMLCanvasElement>(null);
  const frame = useRef(0);

  const draw = () => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    const t = frame.current;
    const epoch = (Math.floor(t / 12) % 4) + 1;
    const step = t % 12;

    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, RW, RH);
    ctx.font = FONT;
    ctx.textBaseline = "top";

    ctx.fillStyle = DIM;
    ctx.fillText(`ep ${epoch}/4 > theory`, 10, 10);
    ctx.fillStyle = LOCK;
    ctx.fillText("12x", 162, 10);

    NODES.forEach((n, i) => {
      const y = 30 + i * 18;
      const active = i === step % NODES.length;
      const pruned = !n.indelible && (epoch >= 2 || step > i + 2);

      if (active) {
        ctx.fillStyle = CURSOR;
        ctx.fillRect(9, y - 1, 174, 11);
        ctx.fillStyle = "#000";
      } else if (n.indelible) {
        ctx.fillStyle = LOCK;
      } else {
        ctx.fillStyle = pruned ? PRUNE : DIM;
      }

      const tag = n.indelible ? "[LOCK]" : pruned ? "[DROP]" : "[SCAN]";
      ctx.fillText(n.label, 12, y);
      ctx.fillText(tag, 134, y);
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
