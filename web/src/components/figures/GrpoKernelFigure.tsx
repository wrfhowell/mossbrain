import { useRef } from "react";
import { useTicker } from "./Triptych";

const RW = 192;
const RH = 128;
const FONT = '8px "IBM Plex Mono", ui-monospace, monospace';

const DIM = "rgb(100, 106, 114)";
const GOOD = "rgb(110, 224, 178)";
const GOLD = "rgb(250, 226, 120)";

/** Shows L1-resident chunked online-softmax GRPO tiling (12,985x scratchpad reduction). */
export default function GrpoKernelFigure() {
  const ref = useRef<HTMLCanvasElement>(null);
  const frame = useRef(0);

  const draw = () => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    const t = frame.current;
    const tile = t % 16;

    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, RW, RH);
    ctx.font = FONT;
    ctx.textBaseline = "top";

    ctx.fillStyle = DIM;
    ctx.fillText("fused grpo", 10, 10);
    ctx.fillStyle = GOOD;
    ctx.fillText("12985x mem", 118, 10);

    // 4x4 L1 vocabulary chunk grid
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        const idx = r * 4 + c;
        const x = 14 + c * 24;
        const y = 30 + r * 18;
        ctx.fillStyle = idx === tile ? GOLD : idx < tile ? GOOD : "rgb(35, 39, 46)";
        ctx.fillRect(x, y, 20, 13);
      }
    }

    ctx.fillStyle = GOOD;
    ctx.fillText("FP32 LSE", 118, 32);
    ctx.fillStyle = DIM;
    ctx.fillText("40.4 KB", 118, 48);
    ctx.fillText("205x VRAM", 118, 64);
    ctx.fillStyle = GOOD;
    ctx.fillText("0.0% clip", 118, 80);

    ctx.fillStyle = DIM;
    ctx.fillText("V=65536 T=1024 K3-KL", 14, 108);

    ctx.fillStyle = "rgba(0, 0, 0, 0.24)";
    for (let y = 1; y < RH; y += 2) ctx.fillRect(0, y, RW, 1);
  };

  const tick = () => {
    frame.current = (frame.current + 1) % 32;
    draw();
  };

  const still = () => {
    frame.current = 10;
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
