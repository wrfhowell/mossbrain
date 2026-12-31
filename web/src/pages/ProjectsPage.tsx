import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import DeidFigure from "../components/figures/DeidFigure";
import FrontierFigure from "../components/figures/FrontierFigure";
import GrpoKernelFigure from "../components/figures/GrpoKernelFigure";
import MemoryFigure from "../components/figures/MemoryFigure";
import NeuronBrakeFigure from "../components/figures/NeuronBrakeFigure";
import ProcTraceFigure from "../components/figures/ProcTraceFigure";
import RuralOpsFigure from "../components/figures/RuralOpsFigure";
import SimFigure from "../components/figures/SimFigure";
import TmiFigure from "../components/figures/TmiFigure";
import WeightPRFigure from "../components/figures/WeightPRFigure";

const PROJECTS: { title: string; href: string; internal?: boolean; caption: string; figure: ReactNode }[] = [
  {
    title: "clinical-weight-prs (3 × 8B Models · ClinPR-Bench · SafePR · 2s SwiGLU-CI · SELFWRITE-Med)",
    href: "/research/clinical-weight-prs",
    internal: true,
    caption:
      "Safety-brake-locked null-space weight editing (SafePR) and 2.0-second SwiGLU-CI pre-merge gating across Med42-8B, Qwen3-8B, and Llama-3-8B-Instruct (64 sequential hospital PRs × 2,641 held-out items/ckpt + 96 adversarial PRs + autonomous SELFWRITE-Med): +19.1 pp ClinSafety over AlphaEdit on Med42-8B, +62.5 pp specificity on Qwen3-8B, and 1.000 stealth-poison AUROC vs. 0.000 MedQA-NLL.",
    figure: <WeightPRFigure />,
  },
  {
    title: "clinical-neuron-posttraining (6 Open Models · 1.5B–8.2B · MedQA + MedHallu + ClinSafety)",
    href: "/research/clinical-safety-brakes",
    internal: true,
    caption:
      "Multi-family 1.5B–8B SwiGLU interpretability & 3-seed 80-step Qwen3-8B SFT/GRPO across MedQA-USMLE (1,273), MedHallu (1,200), ClinSafety, and wild clinical SFT (Med42-8B, OpenBioLLM-8B): middle-third sparsity cliff, 2.16× Hydra proof, and 32-neuron zero-shot SwiGLU-Audit (0.917 CS→MH; +40 AUROC over 4,096-d probe on MH→CS).",
    figure: <NeuronBrakeFigure />,
  },
  {
    title: "clinical-theory-building (ChronoChart-Real v3.0 · 120 PMC-Patients · 6,600 vLLM Calls)",
    href: "/research/clinical-theory-building",
    internal: true,
    caption:
      "Zero-leakage permanence-typed longitudinal clinical memory across 6 open-weight checkpoints (Qwen2.5, Mistral-24B, Llama-3.1-8B): dual-scaling pruning divergence (36.0% → 87.0%, p = 1.97e-34), 12.14× compression, weak-verifier over-triggering, and 720-trial bidirectional cross-family judge audit.",
    figure: <MemoryFigure />,
  },
  {
    title: "ruralcan-medbench + ruralcan-liveops",
    href: "/research/ruralcan-liveops",
    internal: true,
    caption:
      "Western Canadian (BC & Alberta) live rural operational disruption benchmark and deployable 202-token Provincial Care-Graph telemetry sidecar (+41.7 pp safety, p = 2.0e-8).",
    figure: <RuralOpsFigure />,
  },
  {
    title: "clinical-value-frontier (ValFrontier-v1)",
    href: "/research/clinical-value-frontier",
    internal: true,
    caption:
      "Matched look-alike clinical pairs demonstrating 99.0% routine cost reduction and 17.8% → 97.8% anomaly sensitivity via 3-turn active clarification.",
    figure: <FrontierFigure />,
  },
  {
    title: "interleaved-tmi-deid (TMI-DeID v1.0)",
    href: "/research/interleaved-tmi-deid",
    internal: true,
    caption:
      "Two-Path Session-Scoped Pseudonym + Safe-Harbor Fact-Card EHR process mining achieving 0.00% PHI leakage at ARI = 1.000 and 0.957 Branch F1.",
    figure: <TmiFigure />,
  },
  {
    title: "process-trace-multilingual (ProcTrace-Multilingual v1.0)",
    href: "/research/process-trace-multilingual",
    internal: true,
    caption:
      "Process-trace supervision vs. outcome filtering and process-grounded normalization across 5 code-switched clinical language pairs.",
    figure: <ProcTraceFigure />,
  },
  {
    title: "fused-grpo-systems (C11/ARM64-NEON + A100 Triton CUDA + Qwen2.5 RLVR)",
    href: "/research/fused-grpo-systems",
    internal: true,
    caption:
      "From-scratch tiled FlashAttention-2 and fused online-softmax GRPO + K3 KL (12,985× M2 scratch cut; 205× A100 VRAM cut avoiding 80 GB OOM at V=151,936), 95.74% → 0.00% Qwen2.5-1.5B BF16 policy-ratio drift fix, and 3-seed Qwen2.5-0.5B Countdown RLVR.",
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
