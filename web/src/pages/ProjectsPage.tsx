import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import DeidFigure from "../components/figures/DeidFigure";
import NeuronBrakeFigure from "../components/figures/NeuronBrakeFigure";
import SimFigure from "../components/figures/SimFigure";

const PROJECTS: { title: string; href: string; internal?: boolean; caption: string; figure: ReactNode }[] = [
  {
    title: "clinical-neuron-posttraining (6 Open Models · 1.5B–8.2B · MedQA + MedHallu + ClinSafety)",
    href: "/research/clinical-safety-brakes",
    internal: true,
    caption: "Multi-family 1.5B–8B SwiGLU interpretability & 3-seed 80-step Qwen3-8B SFT/GRPO across MedQA-USMLE (1,273), MedHallu (1,200), ClinSafety, and wild clinical SFT (Med42-8B, OpenBioLLM-8B): middle-third sparsity cliff, 2.16× Hydra proof, and 32-neuron zero-shot SwiGLU-Audit (0.917 CS→MH; +40 AUROC over 4,096-d probe on MH→CS).",
    figure: <NeuronBrakeFigure />,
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
