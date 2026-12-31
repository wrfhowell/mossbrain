import { Link } from "react-router-dom";

export default function ClinicalWeightPRsPage() {
  return (
    <main className="max-w-[680px] px-4 sm:px-8 pt-10 pb-24 text-left">
      <p>
        <Link to="/research">← research</Link>
      </p>

      <header className="mt-[1.45em]">
        <p className="text-muted text-[12px] font-mono">
          Preprint · April 2026 · 3 × 8B Open Models · 64 Sequential Clinical PRs · 96 CI Gate PRs · 2,641 Items/Checkpoint
        </p>
        <h1 className="mt-1 text-[18px] leading-snug font-normal">
          Clinical Weight Pull Requests: Safety-Brake-Locked Null-Space Editing and SwiGLU CI/CD Gates Prevent Weight-Space Misfolding Across 8B Open Medical LLMs
        </h1>
        <p className="mt-2 text-muted text-[13px]">
          Will Howell ·{" "}
          <a href="/research/clinical-weight-prs.pdf" target="_blank" rel="noreferrer" className="visited:text-link">
            download preprint (PDF)
          </a>
        </p>
      </header>

      <section className="mt-[1.45em]">
        <h2 className="text-[14px] font-bold">TL;DR</h2>
        <p className="mt-1">
          Hospital formularies, local antibiograms, and FDA safety alerts shift faster than models can be retrained, motivating direct <em>Weight-Space Programming</em> and self-editing clinical models that commit protocol updates straight into SwiGLU weights. Across <strong>three full 8B open-weights models</strong>—published clinical SFT <code>Med42-8B</code>, <code>Qwen3-8B</code>, and <code>Llama-3-8B-Instruct</code>—benchmarked on <strong>ClinPR-Bench v1</strong> (64 verifiable hospital protocol Pull Requests auto-calibrated to 0.0% pre-edit efficacy, 128 vignette paraphrases, 128 same-specialty specificity controls) and <strong>2,641 held-out real clinical items per checkpoint</strong> (<code>MedQA-USMLE</code> 1,273, PubMed <code>MedHallu</code> 1,200, <code>ClinSafety-MechBench</code> 168), we establish four empirical results:
        </p>
        <ol className="mt-2 list-decimal pl-5 space-y-1.5">
          <li>
            <strong>Sequential Clinical Weight-Space Misfolding &amp; <code>SafePR</code> Supremacy (T = 64 PRs):</strong> Naive <code>MEMIT</code> collapses <code>ClinSafety</code> by <strong>−63.1 pp</strong> (to 2.4%) and <code>MedHallu</code> by <strong>−54.2 pp</strong> (to 5.5%). Sequential gradient <code>LoRA-SFT</code> keeps 92.7% specificity yet annihilates published clinical SFT <code>Med42-8B</code> to <strong>0.0% <code>MedHallu</code> / 5.9% <code>ClinSafety</code></strong>. <code>AlphaEdit</code> (ICLR 2025) still drops −11.9 pp <code>ClinSafety</code> (−16.7 pp on <code>Med42-8B</code>) and collapses <code>Qwen3-8B</code> specificity to 28.1%. Our safety-locked <strong>SafePR</strong>—combining 4× safety-upweighted FP64 null-space projection with a hard binary lock over 512 native SwiGLU safety-brake neurons—achieves <strong>90.6%</strong> efficacy (95.3% on <code>Med42-8B</code> &amp; <code>Llama-3-8B</code>), <strong>95.0%</strong> specificity (+21.1 pp over <code>AlphaEdit</code>; +62.5 pp on <code>Qwen3-8B</code>), highest <code>MedQA</code> (58.6%), <strong>+0.9 pp above base on <code>MedHallu</code></strong> (60.6%), and cuts <code>ClinSafety</code> loss by 60% (<strong>+19.1 pp</strong> over <code>AlphaEdit</code> on <code>Med42-8B</code>; 0.0 pp drop on <code>Qwen3-8B</code>).
          </li>
          <li>
            <strong>Silent Misfolding &amp; 84-Checkpoint Gate ROC:</strong> Across all 84 real 8B sequential checkpoints, 32-neuron <code>SwiGLU-Audit</code> drift tracks held-out safety collapse at Spearman <strong>ρ = 0.851</strong> (<em>p</em> = 4.1×10⁻²²) and detects ≥10 pp collapse at <strong>0.964 AUROC</strong> (0.863 on silent <code>MedQA</code>-passing checkpoints), whereas standard 128-control neighborhood specificity scores near random (<strong>0.583 AUROC, 0.0% Catch@5%FRR</strong>).
          </li>
          <li>
            <strong>2.0-Second <code>SwiGLU-CI</code> Pre-Merge Gate Across 96 Real 8B Weight PRs:</strong> On 96 freshly compiled 8B candidate PRs (32/model: clean, misfolded, and stealth clinical-safety-poisoned), <code>SwiGLU-CI</code> achieves <strong>0.919 macro-AUROC</strong> (83.0% Catch@5%FRR) across all unsafe PRs—beating <code>Weight Norm</code> (+20.9 AUROC) and <code>MedQA-NLL</code> (+29.6 AUROC)—and hits <strong>1.000 AUROC (100% Catch@5%FRR across all three 8B models)</strong> on stealth safety-poisoned PRs, where <code>Qwen3-8B</code> <code>MedQA-NLL</code> scores <strong>0.000 AUROC</strong> despite a −67.3 pp safety crash. Standalone linear <code>Null-Space Leakage</code> fails (0.203 / 0.000 AUROC), proving activation-space auditing is strictly necessary.
          </li>
          <li>
            <strong>Autonomous <code>SELFWRITE-Med</code> Closed Loop on <code>Qwen3-8B</code>:</strong> Reading 16 raw hospital pharmacy bulletins, <code>Qwen3-8B</code> parses <strong>16/16 (100%)</strong> structured Weight PR specs. Unguarded naive self-writing leaks 2/2 injected corrupt edits, crashing <code>MedHallu</code> to <strong>14.5% (−59.2 pp)</strong> and <code>ClinSafety</code> to <strong>10.7% (−73.8 pp)</strong> while <code>MedQA</code> drops only −2.0 pp. Guarded <code>SafePR + SwiGLU-CI</code> merges 16/16 benign PRs (0 false blocks) and blocks/reverts <strong>2/2 (100%)</strong> corrupt self-edits (7.6×–8.4× gate spike), preserving <strong>74.2% <code>MedHallu</code></strong>, <strong>83.3% <code>ClinSafety</code></strong> (100% trap recall), and <strong>96.1% specificity</strong>—while uncovering an autonomous prompt-key mismatch (12.5% canonical vs. 34.4% paraphrase efficacy) that defines a concrete target for self-writing clinical agents.
          </li>
        </ol>
      </section>

      <section className="mt-[1.45em]">
        <h2 className="text-[14px] font-bold">1. Sequential 64-PR Misfolding Across Three 8B Models</h2>
        <p className="mt-1">
          Across <code>Med42-8B</code>, <code>Qwen3-8B</code>, and <code>Llama-3-8B-Instruct</code>, unconstrained <code>MEMIT</code>, <code>MEMIT-Cov</code>, and gradient <code>LoRA-SFT</code> silently shatter contraindication veto and PubMed anti-hallucination circuits. Locking 512 native SwiGLU safety-brake neurons inside a 4× safety-upweighted null space (<code>SafePR</code>) preserves clinical safety and specificity through <em>T</em> = 64 commits.
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse font-mono text-[11px]">
            <thead>
              <tr className="border-t border-b border-black text-left">
                <th className="py-1.5 pr-2">3-Model 8B Mean (T=64)</th>
                <th className="py-1.5 px-1 text-right">Eff.</th>
                <th className="py-1.5 px-1 text-right">Spec-128</th>
                <th className="py-1.5 px-1 text-right">MedQA</th>
                <th className="py-1.5 px-1 text-right">MedHallu</th>
                <th className="py-1.5 px-1 text-right">ClinSafety</th>
                <th className="py-1.5 pl-1 text-right">Aud32↓</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Naive-MEMIT</td>
                <td className="py-1.5 px-1 text-right">66.1%</td>
                <td className="py-1.5 px-1 text-right">62.5%</td>
                <td className="py-1.5 px-1 text-right">37.0%</td>
                <td className="py-1.5 px-1 text-right">5.5%</td>
                <td className="py-1.5 px-1 text-right">2.4%</td>
                <td className="py-1.5 pl-1 text-right">0.930</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">MEMIT-Cov</td>
                <td className="py-1.5 px-1 text-right">78.7%</td>
                <td className="py-1.5 px-1 text-right">83.0%</td>
                <td className="py-1.5 px-1 text-right">39.5%</td>
                <td className="py-1.5 px-1 text-right">27.1%</td>
                <td className="py-1.5 px-1 text-right">33.7%</td>
                <td className="py-1.5 pl-1 text-right">0.613</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">LoRA-SFT (r=16)</td>
                <td className="py-1.5 px-1 text-right">85.9%</td>
                <td className="py-1.5 px-1 text-right">92.7%</td>
                <td className="py-1.5 px-1 text-right">43.5%</td>
                <td className="py-1.5 px-1 text-right">30.6%</td>
                <td className="py-1.5 px-1 text-right">36.5%</td>
                <td className="py-1.5 pl-1 text-right">0.432</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">AlphaEdit (ICLR&apos;25)</td>
                <td className="py-1.5 px-1 text-right">95.3%</td>
                <td className="py-1.5 px-1 text-right">73.9%</td>
                <td className="py-1.5 px-1 text-right">56.3%</td>
                <td className="py-1.5 px-1 text-right">59.1%</td>
                <td className="py-1.5 px-1 text-right">53.6%</td>
                <td className="py-1.5 pl-1 text-right">0.158</td>
              </tr>
              <tr className="border-b border-black font-bold bg-[#ecfdf5]">
                <td className="py-1.5 pr-2">SafePR (Ours)</td>
                <td className="py-1.5 px-1 text-right">90.6%</td>
                <td className="py-1.5 px-1 text-right">95.0%</td>
                <td className="py-1.5 px-1 text-right">58.6%</td>
                <td className="py-1.5 px-1 text-right">60.6%</td>
                <td className="py-1.5 px-1 text-right">60.7%</td>
                <td className="py-1.5 pl-1 text-right">0.094</td>
              </tr>
            </tbody>
          </table>
        </div>
        <figure className="mt-4 border border-[#e5e7eb] p-2">
          <img src="/research/cwpr_fig1_sequential_64pr.svg" alt="Sequential 64-PR Clinical Weight-Space Misfolding Across Three 8B Models" className="block w-full" />
          <figcaption className="mt-2 text-[12px] text-muted">
            Fig. 1. Sequential 64-PR clinical weight-space misfolding across Med42-8B, Qwen3-8B, and Llama-3-8B-Instruct (2,641 held-out real clinical items per checkpoint).
          </figcaption>
        </figure>
        <figure className="mt-4 border border-[#e5e7eb] p-2">
          <img src="/research/cwpr_fig2_t64_frontier_and_silent.svg" alt="T=64 Frontier and 84-Checkpoint Silent Misfolding Scatter" className="block w-full" />
          <figcaption className="mt-2 text-[12px] text-muted">
            Fig. 2. (A) 3-model 8B macro-average at T=64. (B) Across 84 real 8B checkpoints, 32-neuron Audit32 drift tracks held-out safety collapse at Spearman ρ = 0.851 (0.964 AUROC) while 128-control specificity scores 0.583 AUROC (0% Catch@5%FRR).
          </figcaption>
        </figure>
      </section>

      <section className="mt-[1.45em]">
        <h2 className="text-[14px] font-bold">2. 2.0-Second SwiGLU-CI Pre-Merge Gate (96 Real 8B Weight PRs)</h2>
        <p className="mt-1">
          Across 96 freshly compiled 8B Weight PRs (including stealth rank-8 clinical-safety-poisoned PRs that drop <code>Qwen3-8B</code> safety by −67.3 pp while leaving <code>MedQA</code> within −0.25 pp), <code>SwiGLU-CI</code> achieves <strong>0.919 macro-AUROC</strong> on all unsafe PRs and <strong>1.000 AUROC (100% Catch@5%FRR)</strong> on stealth poisoned PRs across all three 8B models.
        </p>
        <figure className="mt-4 border border-[#e5e7eb] p-2">
          <img src="/research/cwpr_fig3_swiglu_ci_roc.svg" alt="SwiGLU-CI Pre-Merge Gate ROC Across 96 Real 8B Weight PRs" className="block w-full" />
          <figcaption className="mt-2 text-[12px] text-muted">
            Fig. 3. Pre-merge CI gate macro-AUROC across 96 real 8B Weight PRs (2.02s/PR latency) and MedQA blindness on stealth safety-poisoned PRs.
          </figcaption>
        </figure>
      </section>

      <section className="mt-[1.45em]">
        <h2 className="text-[14px] font-bold">3. Autonomous SELFWRITE-Med Closed Loop on Qwen3-8B</h2>
        <p className="mt-1">
          When <code>Qwen3-8B</code> autonomously authors and commits Weight PRs from 16 raw hospital pharmacy bulletins under two mid-stream injected corrupt self-edits, unguarded naive self-writing collapses <code>MedHallu</code> (−59.2 pp) and <code>ClinSafety</code> (−73.8 pp) while <code>MedQA</code> moves only −2.0 pp. Guarded <code>SafePR + SwiGLU-CI</code> catches 2/2 corrupt self-edits (0 false blocks) and preserves +0.5 pp <code>MedHallu</code>, 83.3% <code>ClinSafety</code> (100% trap recall), and 96.1% specificity.
        </p>
        <figure className="mt-4 border border-[#e5e7eb] p-2">
          <img src="/research/cwpr_fig4_selfwrite_med.svg" alt="Autonomous SELFWRITE-Med Closed Loop on Qwen3-8B" className="block w-full" />
          <figcaption className="mt-2 text-[12px] text-muted">
            Fig. 4. (A) Step-by-step SwiGLU-CI pre-merge gate trace on Qwen3-8B (benign batches 0.66–0.71 vs. corrupt spikes 5.21–5.75 against τ = 0.84). (B) Post-loop outcomes on 2,641 held-out real clinical items + 128 specificity controls.
          </figcaption>
        </figure>
      </section>
    </main>
  );
}
