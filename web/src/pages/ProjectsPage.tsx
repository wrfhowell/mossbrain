import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import DeidFigure from "../components/figures/DeidFigure";
import WeightPRFigure from "../components/figures/WeightPRFigure";
import SimFigure from "../components/figures/SimFigure";

const PROJECTS: { title: string; href: string; internal?: boolean; caption: string; figure: ReactNode }[] = [
  {
    title: "clinical-weight-prs (3 × 8B Models · ClinPR-Bench · SafePR · 2s SwiGLU-CI · SELFWRITE-Med)",
    href: "/research/clinical-weight-prs",
    internal: true,
    caption: "Safety-brake-locked null-space weight editing (SafePR) and 2.0-second SwiGLU-CI pre-merge gating across Med42-8B, Qwen3-8B, and Llama-3-8B-Instruct (64 sequential hospital PRs × 2,641 held-out items/ckpt + 96 adversarial PRs + autonomous SELFWRITE-Med): +19.1 pp ClinSafety over AlphaEdit on Med42-8B, +62.5 pp specificity on Qwen3-8B, and 1.000 stealth-poison AUROC vs. 0.000 MedQA-NLL.",
    figure: <WeightPRFigure />,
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
