import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import GrpoKernelFigure from "../components/figures/GrpoKernelFigure";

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
    slug: "/research/fused-grpo-systems",
    tag: "April 2026 · C11/ARM64-NEON + A100-80GB Triton CUDA · Real Qwen2.5-1.5B/0.5B RLVR",
    title: "Fused Online-Softmax GRPO and Tiled Attention from Scratch: Memory-Hierarchy Analysis, Precision-Induced Policy-Ratio Drift, and Real-LLM RLVR Dynamics",
    summary: "From-scratch C11/ARM64-NEON (M2 Pro) and Triton CUDA autograd (NVIDIA A100-80GB, V = 151,936) kernels achieve 1.51× attention speedup / 3.94× DRAM reduction (N = 4096), 12,985× apples-to-apples M2 scratchpad cut (512 MB → 40.4 KB, 1.086× speedup), and 205× A100 activation VRAM cut at BT = 16,384 (37.54 GB → 183 MB; completes in 724 MB at BT = 32,768 where materialized PyTorch OOMs >80 GB). Auditing 47 real Qwen2.5-1.5B-Instruct GSM8K trajectories (7,451 tokens, identical weights) confirms BF16 LSE trips 89.36% of 64-token windows and 95.74% of full trajectories past epsilon = 0.2 vs. 0.00% for FP32 fused LSE and FP16. Across 12 real Qwen2.5-0.5B-Instruct Countdown RLVR runs (46,080 rollouts, 3 seeds × 4 arms), signed K1 collapses 3/3 seeds to 0.00% / 159.6-token gibberish, whereas Schulman K3 hits 0/180 negative-KL steps and boosts held-out accuracy 22× (0.63% → 13.96%) with Dr.GRPO cutting gradient volatility 26.1×.",
    pdf: "/research/fused-grpo-systems.pdf",
    figure: <GrpoKernelFigure />,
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
