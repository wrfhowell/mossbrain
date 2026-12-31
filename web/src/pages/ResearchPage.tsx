import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import NeuronBrakeFigure from "../components/figures/NeuronBrakeFigure";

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
    slug: "/research/clinical-safety-brakes",
    tag: "April 2026 · 6 Open Models (1.5B–8.2B) · MedQA (1,273) + MedHallu (1,200) + ClinSafety + 3-Seed 8B RL",
    title: "Textbook Facts Survive, Safety Brakes Break: Native SwiGLU Neuron Anatomy, Middle-Layer Sparsity Cliffs, Wild Clinical SFT Turnover, and Zero-Shot Cross-Benchmark Auditing Across 1.5B–8B Open Clinical LLMs",
    summary: "Across 6 open-weights SwiGLU models (1.5B–8.2B, including Qwen3-8B, Llama-3-8B-Instruct, and two real third-party published clinical SFT models in the wild: Med42-8B & OpenBioLLM-8B) evaluated on 2,721 held-out clinical items/model (MedQA-USMLE 1,273, real PubMed MedHallu 1,200, ClinSafety-MechBench), 85% SwiGLU pruning leaves textbook recall high while crashing Med42-8B MedHallu −35.3 pp—caused by middle-third prompt processing (−18.0 pp) while late-third pruning drops 0.0 pp. Wild SFT weight-space surgery shows disciplined Med42-8B (2.26% weight shift) sharpens universal brakes (L31:N5345 AUROC 0.306 → 0.803) whereas unregularized OpenBioLLM-8B (10.75% shift) scrambles circuits (cos 0.093). 3-seed, 80-step Qwen3-8B SFT → Clin-GRPO hits 97.8% grounded safety, 1.2% shortcuts, 0.4% TrapMiss, and 90.1% sparse survival; Hydra L32–35 over-compensation (2.16×) explains steering inversion; and 32-neuron SwiGLU-Audit beats Output Entropy by +7 to +13 AUROC on silent misses, transfers 100% zero-shot EHR → PubMed at 0.917 AUROC, and beats 4,096-d residual probes by +17 to +40 AUROC on PubMed → EHR.",
    pdf: "/research/clinical-safety-brakes.pdf",
    figure: <NeuronBrakeFigure />,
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
