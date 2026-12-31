import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import FrontierFigure from "../components/figures/FrontierFigure";
import GrpoKernelFigure from "../components/figures/GrpoKernelFigure";
import MemoryFigure from "../components/figures/MemoryFigure";
import NeuronBrakeFigure from "../components/figures/NeuronBrakeFigure";
import ProcTraceFigure from "../components/figures/ProcTraceFigure";
import RuralOpsFigure from "../components/figures/RuralOpsFigure";
import TmiFigure from "../components/figures/TmiFigure";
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
    title:
      "Clinical Weight Pull Requests: Safety-Brake-Locked Null-Space Editing and SwiGLU CI/CD Gates Prevent Weight-Space Misfolding Across 8B Open Medical LLMs",
    summary:
      "Direct weight-space patching of hospital formularies and antibiograms risks silent clinical weight-space misfolding. Across Med42-8B, Qwen3-8B, and Llama-3-8B-Instruct on ClinPR-Bench v1 (64 verifiable hospital PRs calibrated to 0.0% pre-edit efficacy, 2,641 held-out real clinical items/checkpoint), T=64 Naive-MEMIT collapses ClinSafety −63.1 pp (to 2.4%) and LoRA-SFT annihilates Med42-8B to 0.0% MedHallu / 5.9% ClinSafety, while AlphaEdit still loses −16.7 pp ClinSafety on Med42-8B and collapses Qwen3-8B specificity to 28.1%. SafePR (4× safety-upweighted FP64 null space + 512 native SwiGLU safety-brake lock) hits 90.6% efficacy (95.3% on Med42/Llama-3), 95.0% specificity (+62.5 pp on Qwen3), +0.9 pp above base on MedHallu, and +19.1 pp ClinSafety over AlphaEdit on Med42-8B. Across 84 sequential 8B checkpoints, 32-neuron Audit32 drift tracks safety collapse at ρ = 0.851 (0.964 AUROC vs. 0.583 for 128-control specificity); across 96 real 8B PRs, 2.0s SwiGLU-CI hits 0.919 AUROC all-unsafe and 1.000 AUROC (100% Catch@5%FRR) on stealth safety-poisoned PRs where Qwen3-8B MedQA-NLL scores 0.000; and in autonomous SELFWRITE-Med on Qwen3-8B, SafePR + SwiGLU-CI blocks 2/2 corrupt self-edits (0 false blocks), preserving 74.2% MedHallu (+59.7 pp) and 83.3% ClinSafety (+72.6 pp).",
    pdf: "/research/clinical-weight-prs.pdf",
    figure: <WeightPRFigure />,
  },
  {
    slug: "/research/clinical-safety-brakes",
    tag: "April 2026 · 6 Open Models (1.5B–8.2B) · MedQA (1,273) + MedHallu (1,200) + ClinSafety + 3-Seed 8B RL",
    title:
      "Textbook Facts Survive, Safety Brakes Break: Native SwiGLU Neuron Anatomy, Middle-Layer Sparsity Cliffs, Wild Clinical SFT Turnover, and Zero-Shot Cross-Benchmark Auditing Across 1.5B–8B Open Clinical LLMs",
    summary:
      "Across 6 open-weights SwiGLU models (1.5B–8.2B, including Qwen3-8B, Llama-3-8B-Instruct, and two real third-party published clinical SFT models in the wild: Med42-8B & OpenBioLLM-8B) evaluated on 2,721 held-out clinical items/model (MedQA-USMLE 1,273, real PubMed MedHallu 1,200, ClinSafety-MechBench), 85% SwiGLU pruning leaves textbook recall high while crashing Med42-8B MedHallu −35.3 pp—caused by middle-third prompt processing (−18.0 pp) while late-third pruning drops 0.0 pp. Wild SFT weight-space surgery shows disciplined Med42-8B (2.26% weight shift) sharpens universal brakes (L31:N5345 AUROC 0.306 → 0.803) whereas unregularized OpenBioLLM-8B (10.75% shift) scrambles circuits (cos 0.093). 3-seed, 80-step Qwen3-8B SFT → Clin-GRPO hits 97.8% grounded safety, 1.2% shortcuts, 0.4% TrapMiss, and 90.1% sparse survival; Hydra L32–35 over-compensation (2.16×) explains steering inversion; and 32-neuron SwiGLU-Audit beats Output Entropy by +7 to +13 AUROC on silent misses, transfers 100% zero-shot EHR → PubMed at 0.917 AUROC, and beats 4,096-d residual probes by +17 to +40 AUROC on PubMed → EHR.",
    pdf: "/research/clinical-safety-brakes.pdf",
    figure: <NeuronBrakeFigure />,
  },
  {
    slug: "/research/clinical-theory-building",
    tag: "April 2026 · ChronoChart-Real v3.0 · 120 Real PMC-Patients · 6,600 Real Open-Weight vLLM Calls",
    title:
      "Clinical Theory Building: Zero-Leakage Permanence-Typed Longitudinal Memory, Cross-Family Inverse-Scaling Pruning Hazards, and Keyword-Illusion Bias on Real Published Patient Trajectories",
    summary:
      "On 120 unique real published PMC-Patients trajectories (3,000 encounters, mean 6,762.4 raw tokens, 112/112 zero-leakage prompt lint gate) across 6,600 real Modal A100-80GB vLLM calls on 6 public HuggingFace checkpoints (Qwen2.5-3B/7B/14B/32B-AWQ, Mistral-Small-24B, Meta-Llama-3.1-8B), generic Naive-Dream triggers monotonic Qwen2.5 inverse scaling (56.7% → 40.0% → 30.0%; Mistral 16.7%, Llama 36.7%) that flips positive under zero-leakage Clinical-Dream (66.7% → 88.3% → 90.0%, Mistral 96.7%, Llama 93.3%; pooled 36.0% → 87.0%, p = 1.97 × 10^-34; downstream pass@1 15.3% → 45.0%, p = 3.16 × 10^-17) while exposing a 45.0–53.3 pp Retention-to-Reasoning Gap. At 12.14× compression (557.2 vs. 6,762.4 tok), Clinical-Dream beats Naive-Dream (+25.8/+26.7 pp, p ≤ 1.64 × 10^-6), Rolling-Summary (+23.3/+11.7 pp), and RAG-Top4 (+20/+15 pp on STALE_OVERRIDE at half the tokens), while weak-verifier Qwen2.5-3B over-triggers (62/240 alarms, 62.9% false alarms, 1.6% precision, p = 1.00). A 720-trial bidirectional cross-family judge audit (2,160 criteria, zero self-preference) exposes an 11.5:1 regex FP:FN asymmetry (436 FP vs. 38 FN, κ = 0.570, +14.6 to +19.6 pp inflation) and confirms Clinical-Dream over Naive-Dream (36.7% vs. 15.4%, p = 4.27 × 10^-11).",
    pdf: "/research/chronochart-v3.pdf",
    figure: <MemoryFigure />,
  },
  {
    slug: "/research/ruralcan-liveops",
    tag: "April 2026 · RuralCan-MedBench + LiveOps · 468 Trials",
    title:
      "Beyond Static Guidelines: Live Operational Blindness, Staleness Degradation, and Provincial Care-Graph Grounding in Rural Western Canadian Clinical AI",
    summary:
      "Frontier models already score 87.8% on static Canadian rural guidelines/SI units (1.1% US leakage), yet collapse to 47.2% safe-action pass (22.2% operational hallucinations) during live BC & Alberta hospital disruptions (CT outages, overnight ED/OB diversions, freezing-rain medevac ceilings, Hwy 1/4/20/97 closures, drug stockouts). Prompting alone fails (56.9%, p = 0.119). A deployable 202-token Live Provincial Care-Graph JSON sidecar jumps safety +41.7 pp to 88.9% (p = 2.0 × 10^-8; 0.0% audited hallucinations), while stale 36h telemetry degrades safety −16.7 pp (p = 0.00183).",
    pdf: "/research/ruralcan-liveops.pdf",
    figure: <RuralOpsFigure />,
  },
  {
    slug: "/research/clinical-value-frontier",
    tag: "April 2026 · ValFrontier-v1 · 270 Trials",
    title:
      "The Clinical Value Frontier: Breaking the Diagnostic Over-Testing vs. Missed-Anomaly Tradeoff via Active Information Gathering",
    summary:
      "On 15 matched look-alike clinical pairs (byte-identical Turn-1 intake for benign routine complaints vs. life-threatening anomalies), single-turn models score 0.0% Pairwise Joint Mastery ($239.49/patient routine waste, 17.8% anomaly sensitivity) and parsimonious prompting induces deadly under-testing (6.7% on Flash-Lite). Budgeted 3-turn active clarification cuts routine waste 99.0% ($239.49 → $2.29, p = 0.0001; $0.00 on Pro) while surging anomaly sensitivity to 97.8% (p < 10^-6) and Joint Mastery to 86.7%–100.0%.",
    pdf: "/research/clinical-value-frontier.pdf",
    figure: <FrontierFigure />,
  },
  {
    slug: "/research/interleaved-tmi-deid",
    tag: "April 2026 · TMI-DeID v1.0 · 576 Trials",
    title:
      "Entity-Anchored Interleaved EHR Task Model Induction Under HIPAA De-Identification",
    summary:
      "Across 20 multi-patient interleaved EHR desktop sessions (64 cases, 576 UI events), find-and-mask leaks PHI on 29.17% of events (HIPAA fail), while hide-by-default video redaction destroys process mining (ARI 0.035–0.374, 50–87% patient mixing, 0.000 Branch F1 on Flash). Two-Path Session-Scoped Pseudonyms + Safe-Harbor Fact Cards achieve 0.00% PHI leakage while restoring ARI = 1.000, 0.0% patient mixing, and 0.886–0.957 Branch F1 (+0.734 ARI p = 0.00010, +0.740 Branch F1 p = 0.00098; statistically lossless vs. raw EHRs).",
    pdf: "/research/interleaved-tmi-deid.pdf",
    figure: <TmiFigure />,
  },
  {
    slug: "/research/process-trace-multilingual",
    tag: "April 2026 · ProcTrace-Multilingual v1.0 · 240 Trials",
    title:
      "Process Traces vs. Outcome Filtering and Process-Grounded Normalization in Code-Switched Multilingual Clinical AI",
    summary:
      "On hard clinical debugging, outcome-only 5-shot and Best-of-3 outcome filtering both degrade Flash-Lite (60% → 50%) while worsening contradictions, whereas Process-Trace 5-shot lifts math/dosing 70% → 90% at 17.2× lower CostIdx than Pro (and Flash 80% Pareto-dominates Pro 70%). On code-switched multilingual triage (Fr-En, Punjabi-En, Mandarin/Cantonese-En, Spanish-En, Swahili-En), Process-Grounded Normalization lifts Flash 70% → 85% (+15 pp, beating Pro) while halving hallucinations (20% → 10%).",
    pdf: "/research/process-trace-multilingual.pdf",
    figure: <ProcTraceFigure />,
  },
  {
    slug: "/research/fused-grpo-systems",
    tag: "April 2026 · C11/ARM64-NEON + A100-80GB Triton CUDA · Real Qwen2.5-1.5B/0.5B RLVR",
    title:
      "Fused Online-Softmax GRPO and Tiled Attention from Scratch: Memory-Hierarchy Analysis, Precision-Induced Policy-Ratio Drift, and Real-LLM RLVR Dynamics",
    summary:
      "From-scratch C11/ARM64-NEON (M2 Pro) and Triton CUDA autograd (NVIDIA A100-80GB, V = 151,936) kernels achieve 1.51× attention speedup / 3.94× DRAM reduction (N = 4096), 12,985× apples-to-apples M2 scratchpad cut (512 MB → 40.4 KB, 1.086× speedup), and 205× A100 activation VRAM cut at BT = 16,384 (37.54 GB → 183 MB; completes in 724 MB at BT = 32,768 where materialized PyTorch OOMs >80 GB). Auditing 47 real Qwen2.5-1.5B-Instruct GSM8K trajectories (7,451 tokens, identical weights) confirms BF16 LSE trips 89.36% of 64-token windows and 95.74% of full trajectories past epsilon = 0.2 vs. 0.00% for FP32 fused LSE and FP16. Across 12 real Qwen2.5-0.5B-Instruct Countdown RLVR runs (46,080 rollouts, 3 seeds × 4 arms), signed K1 collapses 3/3 seeds to 0.00% / 159.6-token gibberish, whereas Schulman K3 hits 0/180 negative-KL steps and boosts held-out accuracy 22× (0.63% → 13.96%) with Dr.GRPO cutting gradient volatility 26.1×.",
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

      <header className="mt-[1.45em]">
        <p>
          Eight open-source clinical AI, mechanistic interpretability, weight-space engineering, and RL systems preprints (6,600+ real open-weight longitudinal vLLM calls, 8B weight editing &amp; LoRA SFT/GRPO, A100 Triton RLVR kernels, frozen SHA-256 corpora, Tier-1 atomic binary QC gates, zero fabricated numbers).
        </p>
      </header>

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
