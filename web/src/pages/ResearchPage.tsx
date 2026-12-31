import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import MemoryFigure from "../components/figures/MemoryFigure";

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
    slug: "/research/clinical-theory-building",
    tag: "April 2026 · ChronoChart-Real v3.0 · 120 Real PMC-Patients · 6,600 Real Open-Weight vLLM Calls",
    title: "Clinical Theory Building: Zero-Leakage Permanence-Typed Longitudinal Memory, Cross-Family Inverse-Scaling Pruning Hazards, and Keyword-Illusion Bias on Real Published Patient Trajectories",
    summary: "On 120 unique real published PMC-Patients trajectories (3,000 encounters, mean 6,762.4 raw tokens, 112/112 zero-leakage prompt lint gate) across 6,600 real Modal A100-80GB vLLM calls on 6 public HuggingFace checkpoints (Qwen2.5-3B/7B/14B/32B-AWQ, Mistral-Small-24B, Meta-Llama-3.1-8B), generic Naive-Dream triggers monotonic Qwen2.5 inverse scaling (56.7% → 40.0% → 30.0%; Mistral 16.7%, Llama 36.7%) that flips positive under zero-leakage Clinical-Dream (66.7% → 88.3% → 90.0%, Mistral 96.7%, Llama 93.3%; pooled 36.0% → 87.0%, p = 1.97 × 10^-34; downstream pass@1 15.3% → 45.0%, p = 3.16 × 10^-17) while exposing a 45.0–53.3 pp Retention-to-Reasoning Gap. At 12.14× compression (557.2 vs. 6,762.4 tok), Clinical-Dream beats Naive-Dream (+25.8/+26.7 pp, p ≤ 1.64 × 10^-6), Rolling-Summary (+23.3/+11.7 pp), and RAG-Top4 (+20/+15 pp on STALE_OVERRIDE at half the tokens), while weak-verifier Qwen2.5-3B over-triggers (62/240 alarms, 62.9% false alarms, 1.6% precision, p = 1.00). A 720-trial bidirectional cross-family judge audit (2,160 criteria, zero self-preference) exposes an 11.5:1 regex FP:FN asymmetry (436 FP vs. 38 FN, κ = 0.570, +14.6 to +19.6 pp inflation) and confirms Clinical-Dream over Naive-Dream (36.7% vs. 15.4%, p = 4.27 × 10^-11).",
    pdf: "/research/chronochart-v3.pdf",
    figure: <MemoryFigure />,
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
