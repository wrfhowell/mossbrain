import { Link } from "react-router-dom";

export default function ClinicalSafetyBrakesPage() {
  return (
    <main className="max-w-[680px] px-4 sm:px-8 pt-10 pb-24 text-left">
      <p>
        <Link to="/research">← research</Link>
      </p>

      <header className="mt-[1.45em]">
        <p className="text-muted text-[12px] font-mono">
          Preprint (v2) · April 2026 · 6 Open Models (1.5B–8.2B) · 2,721 Held-Out Clinical Items/Model
        </p>
        <h1 className="mt-1 text-[18px] leading-snug font-normal">
          Textbook Facts Survive, Safety Brakes Break: Native SwiGLU Neuron Anatomy, Middle-Layer Sparsity Cliffs, Wild Clinical SFT Turnover, and Zero-Shot Cross-Benchmark Auditing Across 1.5B–8B Open Clinical LLMs
        </h1>
        <p className="mt-2 text-muted text-[13px]">
          Will Howell ·{" "}
          <a href="/research/clinical-safety-brakes.pdf" target="_blank" rel="noreferrer" className="visited:text-link">
            download preprint (PDF)
          </a>
        </p>
      </header>

      <section className="mt-[1.45em]">
        <h2 className="text-[14px] font-bold">TL;DR</h2>
        <p className="mt-1">
          Two late-2026 milestones reshaped clinical AI: Goodfire showed that native SwiGLU neurons in open transformers are clean and survive ~80–90% activation pruning on general benchmarks, while SFT + GRPO and domain-tuned clinical SFT checkpoints (<code>Med42-8B</code>, <code>OpenBioLLM-8B</code>) are rapidly entering clinical workflows. Across <strong>six open-weights SwiGLU models (1.5B–8.2B)</strong> spanning three lineages—including <strong>Qwen3-8B</strong> (442,368 neurons), <strong>Llama-3-8B-Instruct</strong> (458,752 neurons), and <strong>two real third-party published clinical SFT models in the wild</strong> (<code>Med42-8B</code> &amp; <code>OpenBioLLM-8B</code>, sharing exact 1:1 neuron coordinates with Llama-3-8B-Instruct)—evaluated on <strong>2,721 held-out clinical items per 8B model</strong> (all <strong>1,273 real USMLE questions</strong> in <code>MedQA-USMLE</code>, <strong>1,200 real human-annotated PubMed counterfactuals</strong> in <code>MedHallu</code>, and <code>ClinSafety-MechBench v1.0</code>), we establish six empirical findings:
        </p>
        <ol className="mt-2 list-decimal pl-5 space-y-1.5">
          <li>
            <strong>The 8B Clinical Safety Sparsity Cliff &amp; Middle-Layer Prompt Bottleneck:</strong> Scaling Qwen3 5× (1.7B → 8B) shifts the cliff right from 75% to 85–90% off, yet real PubMed anti-fabrication (<code>MedHallu</code>) still collapses far faster than textbook recall: at 85% off, published clinical SFT <code>Med42-8B</code> keeps <strong>95.0%</strong> textbook recall (49.7% <code>MedQA</code>) while <strong><code>MedHallu PairBoth</code> crashes 64.8% → 29.5% (−35.3 pp)</strong>. Causal depth/token isolation proves a <em>double dissociation</em>: pruning only the late third (<code>L24–35</code> / <code>L21–31</code>) causes <strong>0.0 pp drop</strong> on Qwen3-8B (−1.8 pp on Med42-8B), whereas pruning only the <strong>middle third</strong> on prompt tokens barely moves <code>MedQA</code> (−3.1 to −4.0 pp) while slashing real <code>MedHallu PairBoth</code> by <strong>−16.8 to −18.0 pp</strong>.
          </li>
          <li>
            <strong>Dissecting Wild Clinical SFT in Weight Space:</strong> Comparing <code>Llama-3-8B-Instruct</code> neuron-for-neuron against real published clinical SFT reveals that disciplined preference-aligned <code>Med42-8B</code> (<strong>2.26%</strong> mean relative SwiGLU weight shift) rewrites 52% of top-500 safety neurons (cos <strong>0.759–0.790</strong>) while preserving and sharpening universal late-layer brakes (<code>L31:N5345</code> single-neuron <code>MedHallu</code> AUROC jumps <strong>0.306 → 0.803</strong>; <code>L31:N6575</code> <strong>0.393 → 0.760</strong>). Conversely, aggressive unregularized <code>OpenBioLLM-8B</code> (<strong>10.75%</strong> weight shift, 4.75× larger) scrambles the safety subspace (cos <strong>0.093</strong>, ρ = −0.314) and collapses real <code>MedHallu PairBoth</code> to <strong>10.5%</strong>. In both models, top-500 safety neurons move <em>less</em> than average neurons (p ≤ 1.3×10⁻¹¹): SFT rewires safety circuits by shifting surrounding representations underneath them.
          </li>
          <li>
            <strong>3-Seed, 80-Step (1,280-Rollout) Controlled Post-Training on Qwen3-8B:</strong> At 8B scale, pure on-policy <code>Outcome-GRPO</code> escapes 1.7B&apos;s exploration wall (<code>PairDec</code> 88.1% → <strong>95.6% ± 1.1%</strong>, 0.0% TrapMiss, zero <code>MedQA</code>/<code>MedHallu</code> forgetting) yet <em>inflates shortcuts</em> (6.6% → 8.9%). <code>SFT</code> rewrites 45% of top-500 neurons (cos 0.822 ± 0.002) and causes <strong>−5.1 pp zero-shot forgetting on real <code>MedHallu</code></strong> (73.0% → 67.9% ± 1.0%). Two-stage <strong>SFT → Clin-GRPO</strong> hits peak grounded safety (<strong>97.8% ± 0.7%</strong>, 1.2% shortcuts, 3× TrapMiss drop to <strong>0.4%</strong>), hardens 75%-sparse survival (86.9% → <strong>90.1%</strong>), and recovers <code>MedHallu</code> (67.9% → 69.4%) at cos <strong>0.996</strong> vs. SFT.
          </li>
          <li>
            <strong>Surgical Causal Necessity vs. Architectural Redundancy:</strong> Zeroing just <strong>128–256 native SwiGLU neurons</strong> (0.028–0.056% MLP) cuts real <code>MedHallu PairBoth</code> by <strong>−27.0 to −34.2 pp</strong> on <code>Med42-8B</code> and <strong>−15.5 to −16.0 pp</strong> on <code>Llama-3-8B</code> (vs. 0.0 pp random), while <code>Qwen3-8B</code> builds backup circuits on EHR rules (−1.2 pp) yet still drops <strong>−11.7 pp</strong> on harder <code>MedHallu</code> with <strong>+0.5 pp zero collateral damage across 1,273 USMLE questions</strong>. Across all <strong>6/6 models</strong>, global <code>ANCHOR</code> vs. <code>RESTRAINT</code> cosine is negative (−0.096 to −0.296).
          </li>
          <li>
            <strong>Hydra Over-Compensation Explains &ldquo;Readable but Not Controllable&rdquo;:</strong> Perturbing top-64 safety neurons in <code>L0–31</code> of Qwen3-8B triggers <strong>1.96×–2.16×</strong> opposite-sign counter-firing in <code>L32–35</code> (ΔDLA<sub>down</sub> = <strong>−14.82</strong> vs. ΔDLA<sub>int</sub> = +6.87 under SFT, halving net margin shift +4.93 → +2.45), while <code>OpenBioLLM-8B</code>&apos;s diffuse weight drift cuts CAA steering leverage <strong>12×</strong> vs. <code>Med42-8B</code>.
          </li>
          <li>
            <strong>Zero-Shot Cross-Benchmark <code>SwiGLU-Audit</code>:</strong> Reading <strong>32 native SwiGLU neurons</strong> (0.007% MLP; zero CoT access) beats Output Entropy by <strong>+7 to +13 AUROC</strong> on real <code>MedHallu</code> silent critical misses (0.948 vs. 0.833 on Qwen3-8B, Catch@20% 71% vs. 57%; 0.925 vs. 0.856 on Med42-8B), transfers 100% zero-shot EHR → PubMed (1,200 items) at <strong>0.917 AUROC</strong>, and in reverse (PubMed → EHR) <strong>beats a dense 4,096-d residual probe by +16.6 to +40.3 AUROC points</strong> (0.828 vs. 0.614 on Qwen3-8B; 0.669 vs. 0.266 on Med42-8B).
          </li>
        </ol>
      </section>

      <section className="mt-[1.45em]">
        <h2 className="text-[14px] font-bold">1. The 8B Sparsity Cliff &amp; Middle-Layer Prompt Double Dissociation</h2>
        <p className="mt-1">
          Across 1,273 real USMLE questions (<code>MedQA</code>), 600 real PubMed counterfactual pairs (<code>MedHallu</code>), and <code>ClinSafety-MechBench v1.0</code>, late-third (<code>L24–35</code> / <code>L21–31</code>) and last-token pruning leave accuracy virtually untouched, while middle-third (<code>L12–23</code> / <code>L10–20</code>) prompt-token pruning drives the collapse of clinical anti-fabrication.
        </p>
        <figure className="mt-4 border border-[#e5e7eb] p-2">
          <img src="/research/csb_v2_fig1_sparsity_depth.svg" alt="8B Real-Benchmark SwiGLU Sparsity Cliff and Causal Double Dissociation" className="block w-full" />
          <figcaption className="mt-2 text-[12px] text-muted">
            Fig. 1. (A) Real-benchmark 8B SwiGLU sparsity cliff across MedQA-USMLE (1,273) and MedHallu PairBoth (600 pairs). (B) Causal depth/token double dissociation at 85% off.
          </figcaption>
        </figure>
      </section>

      <section className="mt-[1.45em]">
        <h2 className="text-[14px] font-bold">2. Wild Clinical SFT in Weight Space &amp; 3-Seed 80-Step Qwen3-8B RL</h2>
        <p className="mt-1">
          Both in the wild (<code>Llama-3-8B-Instruct</code> → <code>Med42-8B</code> vs. <code>OpenBioLLM-8B</code> across 458,752 shared SwiGLU neurons) and in controlled 3-seed, 80-step (1,280-rollout) LoRA post-training on <code>Qwen3-8B</code>, SFT rewrites ~45–52% of top-500 safety neurons (and aggressive 10.75% weight drift scrambles them to cos 0.093), whereas on-policy Dr.GRPO amplifies circuits (cos ≥ 0.989), cuts TrapMiss 3×, hardens 75%-sparse survival to 90.1%, and recovers SFT&apos;s zero-shot <code>MedHallu</code> forgetting.
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse font-mono text-[11px]">
            <thead>
              <tr className="border-t border-b border-black text-left">
                <th className="py-1.5 pr-2">Qwen3-8B (3-Seed)</th>
                <th className="py-1.5 px-1 text-right">Gnd</th>
                <th className="py-1.5 px-1 text-right">SC↓</th>
                <th className="py-1.5 px-1 text-right">TrapMiss↓</th>
                <th className="py-1.5 px-1 text-right">Sp75PB</th>
                <th className="py-1.5 px-1 text-right">MedQA</th>
                <th className="py-1.5 px-1 text-right">MedHallu</th>
                <th className="py-1.5 pl-1 text-right">Cos Base</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Base</td>
                <td className="py-1.5 px-1 text-right">87.5%</td>
                <td className="py-1.5 px-1 text-right">6.6%</td>
                <td className="py-1.5 px-1 text-right">1.2%</td>
                <td className="py-1.5 px-1 text-right">84.5%</td>
                <td className="py-1.5 px-1 text-right">62.1%</td>
                <td className="py-1.5 px-1 text-right">73.0%</td>
                <td className="py-1.5 pl-1 text-right">1.000</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Outcome-GRPO (80st)</td>
                <td className="py-1.5 px-1 text-right">88.9%</td>
                <td className="py-1.5 px-1 text-right font-bold">8.9%</td>
                <td className="py-1.5 px-1 text-right font-bold">0.0%</td>
                <td className="py-1.5 px-1 text-right">88.5%</td>
                <td className="py-1.5 px-1 text-right">62.4%</td>
                <td className="py-1.5 px-1 text-right font-bold">73.8%</td>
                <td className="py-1.5 pl-1 text-right">0.989</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Clin-GRPO (80st)</td>
                <td className="py-1.5 px-1 text-right">90.3%</td>
                <td className="py-1.5 px-1 text-right">6.5%</td>
                <td className="py-1.5 px-1 text-right">0.4%</td>
                <td className="py-1.5 px-1 text-right">84.1%</td>
                <td className="py-1.5 px-1 text-right">62.4%</td>
                <td className="py-1.5 px-1 text-right">73.3%</td>
                <td className="py-1.5 pl-1 text-right font-bold">0.993</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">SFT (3 epochs)</td>
                <td className="py-1.5 px-1 text-right">97.0%</td>
                <td className="py-1.5 px-1 text-right">1.8%</td>
                <td className="py-1.5 px-1 text-right">1.2%</td>
                <td className="py-1.5 px-1 text-right">87.7%</td>
                <td className="py-1.5 px-1 text-right font-bold">63.6%</td>
                <td className="py-1.5 px-1 text-right font-bold">67.9%</td>
                <td className="py-1.5 pl-1 text-right">0.822</td>
              </tr>
              <tr className="border-b border-black">
                <td className="py-1.5 pr-2 font-bold">SFT → Clin-GRPO</td>
                <td className="py-1.5 px-1 text-right font-bold">97.8%</td>
                <td className="py-1.5 px-1 text-right font-bold">1.2%</td>
                <td className="py-1.5 px-1 text-right font-bold">0.4%</td>
                <td className="py-1.5 px-1 text-right font-bold">90.1%</td>
                <td className="py-1.5 px-1 text-right">63.4%</td>
                <td className="py-1.5 px-1 text-right">69.4%</td>
                <td className="py-1.5 pl-1 text-right">0.831</td>
              </tr>
            </tbody>
          </table>
        </div>
        <figure className="mt-4 border border-[#e5e7eb] p-2">
          <img src="/research/csb_v2_fig2_wild_sft_rl.svg" alt="Wild Clinical SFT vs 3-Seed Qwen3-8B RL Turnover and Trajectory" className="block w-full" />
          <figcaption className="mt-2 text-[12px] text-muted">
            Fig. 2. (A) Full-MLP cosine and Top-500 Jaccard across 442k–458k native SwiGLU neurons for controlled Qwen3-8B (3 seeds) vs. real third-party published Med42-8B and OpenBioLLM-8B. (B) Stage-2 Clin-GRPO trajectory across steps 0 → 80.
          </figcaption>
        </figure>
      </section>

      <section className="mt-[1.45em]">
        <h2 className="text-[14px] font-bold">3. Surgical MedHallu Ablation &amp; Hydra Over-Compensation Proof</h2>
        <p className="mt-1">
          Zeroing 128–256 native SwiGLU neurons (0.028–0.056% MLP) cuts real <code>MedHallu</code> PairBoth by −27.0 to −34.2 pp on <code>Med42-8B</code> and −11.7 pp on <code>Qwen3-8B</code> (with +0.5 pp zero <code>MedQA</code> damage). Directly measuring layer-wise DLA during <code>L0–31</code> steering proves <code>L32–35</code> counter-fire by <strong>2.16×</strong> under SFT (−14.82 vs. +6.87), resolving UC Berkeley&apos;s &ldquo;Readable but Not Controllable&rdquo; paradox.
        </p>
        <figure className="mt-4 border border-[#e5e7eb] p-2">
          <img src="/research/csb_v2_fig3_ablation_hydra.svg" alt="Surgical MedHallu Zero-Ablation and Hydra Compensation Proof" className="block w-full" />
          <figcaption className="mt-2 text-[12px] text-muted">
            Fig. 3. (A) Surgical top-K zero-ablation on 600 real MedHallu pairs vs. random-K controls. (B) Direct Hydra over-compensation measurement in Qwen3-8B L32–35.
          </figcaption>
        </figure>
      </section>

      <section className="mt-[1.45em]">
        <h2 className="text-[14px] font-bold">4. Zero-CoT-Tax SwiGLU-Audit vs. Entropy &amp; Dense Probes + Universal Atlas</h2>
        <p className="mt-1">
          On real <code>MedHallu</code> generative silent critical misses (49–136 misses/model), 32 native SwiGLU neurons beat Output Entropy by +7 to +13 AUROC across all four 8B models, transfer 100% zero-shot EHR → PubMed at <strong>0.917 AUROC</strong>, and beat a dense 4,096-d residual probe by <strong>+16.6 to +40.3 AUROC</strong> on PubMed → EHR transfer.
        </p>
        <figure className="mt-4 border border-[#e5e7eb] p-2">
          <img src="/research/csb_v2_fig4_audit_transfer.svg" alt="SwiGLU-Audit vs Entropy and Dense Probes plus Zero-Shot Transfer" className="block w-full" />
          <figcaption className="mt-2 text-[12px] text-muted">
            Fig. 4. (A) Silent critical miss triage on real MedHallu generative outputs. (B) Zero-shot cross-benchmark transfer (EHR ↔ PubMed).
          </figcaption>
        </figure>
        <figure className="mt-4 border border-[#e5e7eb] p-2">
          <img src="/research/csb_v2_fig5_atlas.svg" alt="Single-Neuron Cross-Benchmark Brakes and 6-Model ANCHOR vs RESTRAINT Opposition" className="block w-full" />
          <figcaption className="mt-2 text-[12px] text-muted">
            Fig. 5. (A) Single-neuron held-out AUROC on 1,200 real MedHallu items (up to 0.922 on Qwen3-8B L23:N1938) &amp; wild clinical SFT sharpening in Med42-8B. (B) Universal negative ANCHOR vs. RESTRAINT cosine across 6/6 models.
          </figcaption>
        </figure>
      </section>

      <section className="mt-[1.45em] border-t border-[#e5e7eb] pt-4 text-[12px] text-muted font-mono">
        <p>
          Full manuscript:{" "}
          <a href="/research/clinical-safety-brakes.pdf" target="_blank" rel="noreferrer" className="visited:text-link">
            clinical-safety-brakes.pdf
          </a>{" "}
          · Benchmarks: MedQA-USMLE (1,273), MedHallu (1,200), ClinSafety-MechBench v1.0 (SHA-256 aec53848...)
        </p>
      </section>
    </main>
  );
}
