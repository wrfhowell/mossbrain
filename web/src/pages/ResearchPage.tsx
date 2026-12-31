import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import WeightPRFigure from "../components/figures/WeightPRFigure";

interface PaperEntry {
  slug: string;
  tag: string;
  title: string;
  summary: string;
  pdf: string;
  figure: ReactNode;
}

const PAPERS: PaperEntry[] = [
  {
    slug: "/research/clinical-weight-prs",
    tag: "April 2026 · 3 × 8B Open Models · 64 Sequential Clinical PRs · 96 CI Gate PRs · SELFWRITE-Med",
    title: "Clinical Weight Pull Requests: Safety-Brake-Locked Null-Space Editing and SwiGLU CI/CD Gates Prevent Weight-Space Misfolding Across 8B Open Medical LLMs",
    summary: "Direct weight-space patching of hospital formularies and antibiograms risks silent clinical weight-space misfolding. Across Med42-8B, Qwen3-8B, and Llama-3-8B-Instruct on ClinPR-Bench v1 (64 verifiable hospital PRs calibrated to 0.0% pre-edit efficacy, 2,641 held-out real clinical items/checkpoint), T=64 Naive-MEMIT collapses ClinSafety −63.1 pp (to 2.4%) and LoRA-SFT annihilates Med42-8B to 0.0% MedHallu / 5.9% ClinSafety, while AlphaEdit still loses −16.7 pp ClinSafety on Med42-8B and collapses Qwen3-8B specificity to 28.1%. SafePR (4× safety-upweighted FP64 null space + 512 native SwiGLU safety-brake lock) hits 90.6% efficacy (95.3% on Med42/Llama-3), 95.0% specificity (+62.5 pp on Qwen3), +0.9 pp above base on MedHallu, and +19.1 pp ClinSafety over AlphaEdit on Med42-8B. Across 84 sequential 8B checkpoints, 32-neuron Audit32 drift tracks safety collapse at ρ = 0.851 (0.964 AUROC vs. 0.583 for 128-control specificity); across 96 real 8B PRs, 2.0s SwiGLU-CI hits 0.919 AUROC all-unsafe and 1.000 AUROC (100% Catch@5%FRR) on stealth safety-poisoned PRs where Qwen3-8B MedQA-NLL scores 0.000; and in autonomous SELFWRITE-Med on Qwen3-8B, SafePR + SwiGLU-CI blocks 2/2 corrupt self-edits (0 false blocks), preserving 74.2% MedHallu (+59.7 pp) and 83.3% ClinSafety (+72.6 pp).",
    pdf: "/research/clinical-weight-prs.pdf",
    figure: <WeightPRFigure />,
  },
];

export default function ResearchPage() {
  return (
    <main className="max-w-[680px] px-4 sm:px-8 pt-10 pb-24 text-left">
      <p>
        <Link to="/">← home</Link>
      </p>

      {PAPERS.map((paper) => (
        <section key={paper.slug} className="mt-[1.9em] pt-[1.2em] border-t border-[#e5e7eb]">
          <p className="text-muted text-[12px] font-mono">{paper.tag}</p>
          <p className="mt-1">
            <Link to={paper.slug}>{paper.title}</Link>
          </p>
          <p className="mt-2">{paper.summary}</p>
          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[12px]">
            <Link to={paper.slug}>read writeup</Link>
            <a href={paper.pdf} target="_blank" rel="noreferrer" className="visited:text-link">
              preprint pdf
            </a>
          </p>
          <div className="mt-3 grid grid-cols-3 gap-3 sm:gap-8">{paper.figure}</div>
        </section>
      ))}
    </main>
  );
}
