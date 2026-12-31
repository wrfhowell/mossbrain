import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import DeidFigure from "../components/figures/DeidFigure";
import GrpoKernelFigure from "../components/figures/GrpoKernelFigure";
import SimFigure from "../components/figures/SimFigure";

const PROJECTS: { title: string; href: string; internal?: boolean; caption: string; figure: ReactNode }[] = [
  {
    title: "fused-grpo-systems (C11/ARM64-NEON + A100 Triton CUDA + Qwen2.5 RLVR)",
    href: "/research/fused-grpo-systems",
    internal: true,
    caption: "From-scratch tiled FlashAttention-2 and fused online-softmax GRPO + K3 KL (12,985× M2 scratch cut; 205× A100 VRAM cut avoiding 80 GB OOM at V=151,936), 95.74% → 0.00% Qwen2.5-1.5B BF16 policy-ratio drift fix, and 3-seed Qwen2.5-0.5B Countdown RLVR.",
    figure: <GrpoKernelFigure />,
  },
  {
    title: "3d-vehicle-simulation-player",
    href: "https://github.com/wrfhowell/3d-vehicle-simulation-player",
    caption: "3D vehicle simulation for autonomy.",
    figure: <SimFigure />,
  },
  {
    title: "automatic-speech-recognition-service",
    href: "https://github.com/wrfhowell/automatic-speech-recognition-service",
    caption: "Tiny BERT deidentification encoder.",
    figure: <DeidFigure />,
  },
];

export default function ProjectsPage() {
  return (
    <main className="max-w-[680px] px-4 sm:px-8 pt-10 pb-24 text-left">
      <p>
        <Link to="/">← home</Link>
      </p>
      {PROJECTS.map((p) => (
        <section key={p.href} className="mt-[1.45em]">
          <p>
            {p.internal ? (
              <Link to={p.href} className="visited:text-link">
                {p.title}
              </Link>
            ) : (
              <a href={p.href} target="_blank" rel="noreferrer" className="visited:text-link">
                {p.title}
              </a>
            )}
          </p>
          <p>{p.caption}</p>
          {/* One cell of the three-up grid so panels match the homepage figures */}
          <div className="grid grid-cols-3 gap-3 sm:gap-8">{p.figure}</div>
        </section>
      ))}
      <p className="mt-[1.45em]">
        Work GitHub:{" "}
        <a href="https://github.com/will-kinetic" target="_blank" rel="noreferrer" className="visited:text-link">
          will-kinetic
        </a>
      </p>
    </main>
  );
}
