import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import DeidFigure from "../components/figures/DeidFigure";
import MemoryFigure from "../components/figures/MemoryFigure";
import SimFigure from "../components/figures/SimFigure";

const PROJECTS: { title: string; href: string; internal?: boolean; caption: string; figure: ReactNode }[] = [
  {
    title: "clinical-theory-building (ChronoChart-Real v3.0 · 120 PMC-Patients · 6,600 vLLM Calls)",
    href: "/research/clinical-theory-building",
    internal: true,
    caption: "Zero-leakage permanence-typed longitudinal clinical memory across 6 open-weight checkpoints (Qwen2.5, Mistral-24B, Llama-3.1-8B): dual-scaling pruning divergence (36.0% → 87.0%, p = 1.97e-34), 12.14× compression, weak-verifier over-triggering, and 720-trial bidirectional cross-family judge audit.",
    figure: <MemoryFigure />,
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
