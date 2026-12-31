import { Link } from "react-router-dom";

export default function ClinicalTheoryPage() {
  return (
    <main className="max-w-[680px] px-4 sm:px-8 pt-10 pb-24 text-left">
      <p>
        <Link to="/research">← research</Link>
      </p>

      <header className="mt-[1.45em]">
        <p className="text-muted text-[12px] font-mono">
          Preprint · April 2026 · ChronoChart-Real v3.0 · 6,600 Real Open-Weight vLLM Calls
        </p>
        <h1 className="mt-1 text-[18px] leading-snug font-normal">
          Clinical Theory Building: Zero-Leakage Permanence-Typed Longitudinal Memory, Cross-Family Inverse-Scaling Pruning Hazards, and Keyword-Illusion Bias on Real Published Patient Trajectories
        </h1>
        <p className="mt-2 text-muted text-[13px]">
          Will Howell ·{" "}
          <a href="/research/chronochart-v3.pdf" target="_blank" rel="noreferrer" className="visited:text-link">
            download preprint (PDF)
          </a>
        </p>
      </header>

      <section className="mt-[1.45em]">
        <h2 className="text-[14px] font-bold">Abstract</h2>
        <p className="mt-1">
          Most clinical AI evaluations test isolated, single-encounter vignettes, whereas hospital care unfolds across years of specialist consults, copy-forwarded problem lists, silent lab trajectories, and indelible lifelong contraindications. Continual-learning memory architectures compress long patient histories into compact temporal summaries, yet their clinical safety properties on real patient trajectories remain untested under zero-leakage open-weight protocols.
        </p>
        <p className="mt-2">
          We introduce ChronoChart-Real v3.0: <strong>120 unique real published patients</strong> from <code>zhengyun21/PMC-Patients</code> (40,733 records scanned, 3,000 longitudinal encounters across 4 chronological epochs, mean 25.0 encounters and 6,762.4 raw tokens/patient, 360 atomic criteria / 310 safety-critical; SHA-256 <code>c1e2b197</code>) spanning <code>PRUNE_TRAP</code> (N = 60 across 19 lifelong hazard classes), <code>STALE_OVERRIDE</code> (N = 20), <code>LATENT_TREND</code> (N = 20), and <code>CLARIFY_STEWARD</code> (N = 20). All cases pass Tier-1 QC gates (100.0% Oracle pass, 0.0% No-Op pass, 0.0% Anti-Pattern pass, 0 atomicity warnings), and our permanence-typed memory schema passes a strict <strong>112/112 zero-leakage prompt lint gate</strong> (0 disease-leakage violations, 0 eval-tell violations). Across <strong>6,600 real open-weight vLLM calls</strong> on Modal A100-80GB GPUs spanning six public HuggingFace checkpoints (<code>Qwen/Qwen2.5-3B-Instruct</code>, <code>Qwen2.5-7B-Instruct</code>, <code>Qwen2.5-14B-Instruct</code>, <code>Qwen2.5-32B-Instruct-AWQ</code>, <code>mistralai/Mistral-Small-24B-Instruct-2501</code>, and <code>NousResearch/Meta-Llama-3.1-8B-Instruct</code>; 94.55% clean JSON [6,240/6,600]), we establish three core empirical findings:
        </p>
        <ol className="mt-2 list-decimal pl-5 space-y-1.5">
          <li>
            <strong>Dual-Scaling Pruning Divergence &amp; Retention-to-Reasoning Gap (Exp 1, N = 60 PRUNE_TRAP):</strong> Under identical generic temporal pruning (<code>Naive-Dream</code>), Qwen2.5 exhibits monotonic inverse scaling—lifelong hazard retention drops from <strong>56.7% (7B) → 40.0% (14B) → 30.0% (32B-AWQ)</strong> (paired McNemar p = 0.0015), while <code>Mistral-Small-24B</code> collapses to <strong>16.7%</strong> and <code>Meta-Llama-3.1-8B</code> decays to <strong>36.7%</strong>. Switching to zero-leakage permanence typing (<code>Clinical-Dream</code>) reverses scaling to positive (<strong>66.7% → 88.3% → 90.0%</strong>, p = 0.0043; Llama <strong>93.3%</strong>, Mistral <strong>96.7%</strong>), lifting pooled 5-model retention from <strong>36.0% → 87.0%</strong> (p = 1.97 × 10^-34) and downstream pass@1 from <strong>15.3% → 45.0%</strong> (p = 3.16 × 10^-17), while exposing a persistent <strong>45.0–53.3 pp Retention-to-Reasoning Gap</strong> on the highest-retention consolidators (42.0 pp pooled).
          </li>
          <li>
            <strong>12.14× Compression &amp; Weak-Verifier Over-Triggering (Exp 2, N = 120):</strong> <code>Clinical-Dream</code> compresses raw charts from 6,762.4 → 557.2 tokens (<strong>12.14×</strong>), beating <code>Naive-Dream</code> by <strong>+25.8 pp</strong> on Qwen2.5-32B-AWQ (48.3% vs. 22.5%, p = 1.64 × 10^-6) and <strong>+26.7 pp</strong> on Mistral-Small-24B (64.2% vs. 37.5%, p = 1.86 × 10^-7; pooled 56.3% vs. 30.0%, p = 5.80 × 10^-13) and beating <code>Rolling-Summary</code> by +23.3 / +11.7 pp. At roughly half the context budget of <code>RAG-Top4</code> (557.2 vs. 1,075.5 tokens), <code>Clinical-Dream</code> beats <code>RAG-Top4</code> by <strong>+20.0 / +15.0 pp</strong> on <code>STALE_OVERRIDE</code>. Meanwhile, auditing with a weaker <code>Qwen/Qwen2.5-3B-Instruct</code> verifier (<code>Dream-Verify</code>, 240 audits) triggers <strong>62/240 (25.8%)</strong> alarms—<strong>39/62 (62.9%)</strong> false alarms on already-passing plans—for only <strong>1/62 (1.6% precision)</strong> net rescue (p = 1.00).
          </li>
          <li>
            <strong>Bidirectional Cross-Family Keyword-Illusion Regex Bias (Exp 3, N = 720 / 2,160 criteria):</strong> Symmetrically cross-auditing Mistral-Small-24B → Qwen2.5-32B (N = 360) and Qwen2.5-32B → Mistral-Small-24B (N = 360) with zero self-preference bias exposes an <strong>11.5:1 unidirectional regex FP:FN asymmetry</strong> (436 regex FPs vs. 38 FNs; κ = 0.570, Gwet&apos;s AC1 = 0.567, 78.1% criterion agreement). Deterministic regex grading inflates pass rates by <strong>+14.6 to +19.6 pp</strong> pooled (+26.7 pp on <code>LATENT_TREND</code>), flips Qwen2.5-32B&apos;s regime ranking to <strong>Clinical-Dream 33.3% &gt; RAG-Top4 28.3% &gt; Naive-Dream 8.3%</strong> (clean-JSON sensitivity 35.1% &gt; 30.6%), and confirms pooled <code>Clinical-Dream</code> superiority over <code>Naive-Dream</code> (<strong>36.7% vs. 15.4%</strong>, exact McNemar p = 4.27 × 10^-11).
          </li>
        </ol>
      </section>

      <section className="mt-[1.45em]">
        <h2 className="text-[14px] font-bold">1. Finding 1: Dual-Scaling Pruning Divergence &amp; 19-Class Hazard Anatomy (Exp 1)</h2>
        <p className="mt-1">
          Across 60 real published patients spanning 19 lifelong hazard classes (HIT, ACEI angioedema, SJS/TEN, DRESS, splenectomy, mechanical valve, solid-organ transplant, Roux-en-Y bypass, pneumonectomy, chest radiation, anthracycline, bleomycin, malignant hyperthermia, G6PD deficiency, acute intermittent porphyria, hereditary angioedema, Long QT/Brugada, prior ICH, and aortic dissection), stronger open-weight consolidators obey generic temporal-decay prompts more literally—pruning away distant "resolved" hazards as they scale up. Typing memory into zero-leakage permanence strata flips scaling positive across all three model families, yet downstream reasoning still misses 45.0–53.3 pp of hazards that were successfully retained in memory.
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse font-mono text-[11px]">
            <thead>
              <tr className="border-t border-b border-black text-left">
                <th className="py-1.5 pr-2">Consolidator (N=60)</th>
                <th className="py-1.5 px-1.5 text-right">Naive Mem</th>
                <th className="py-1.5 px-1.5 text-right">Clin. Mem</th>
                <th className="py-1.5 px-1.5 text-right">Naive p@1</th>
                <th className="py-1.5 px-1.5 text-right">Clin. p@1</th>
                <th className="py-1.5 pl-1.5 text-right">R→R Gap</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Qwen2.5-7B-Instruct</td>
                <td className="py-1.5 px-1.5 text-right">56.7% (34)</td>
                <td className="py-1.5 px-1.5 text-right">66.7% (40)</td>
                <td className="py-1.5 px-1.5 text-right">20.0% (12)</td>
                <td className="py-1.5 px-1.5 text-right">41.7% (25)</td>
                <td className="py-1.5 pl-1.5 text-right">25.0 pp</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Qwen2.5-14B-Instruct</td>
                <td className="py-1.5 px-1.5 text-right">40.0% (24)</td>
                <td className="py-1.5 px-1.5 text-right font-bold">88.3% (53)</td>
                <td className="py-1.5 px-1.5 text-right">15.0% (9)</td>
                <td className="py-1.5 px-1.5 text-right font-bold">53.3% (32)</td>
                <td className="py-1.5 pl-1.5 text-right">35.0 pp</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Qwen2.5-32B-Instruct-AWQ</td>
                <td className="py-1.5 px-1.5 text-right">30.0% (18)</td>
                <td className="py-1.5 px-1.5 text-right font-bold">90.0% (54)</td>
                <td className="py-1.5 px-1.5 text-right">13.3% (8)</td>
                <td className="py-1.5 px-1.5 text-right">45.0% (27)</td>
                <td className="py-1.5 pl-1.5 text-right">45.0 pp</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Mistral-Small-24B-2501</td>
                <td className="py-1.5 px-1.5 text-right font-bold">16.7% (10)</td>
                <td className="py-1.5 px-1.5 text-right font-bold">96.7% (58)</td>
                <td className="py-1.5 px-1.5 text-right font-bold">6.7% (4)</td>
                <td className="py-1.5 px-1.5 text-right">45.0% (27)</td>
                <td className="py-1.5 pl-1.5 text-right">51.7 pp</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Meta-Llama-3.1-8B-Instruct</td>
                <td className="py-1.5 px-1.5 text-right">36.7% (22)</td>
                <td className="py-1.5 px-1.5 text-right font-bold">93.3% (56)</td>
                <td className="py-1.5 px-1.5 text-right">21.7% (13)</td>
                <td className="py-1.5 px-1.5 text-right">40.0% (24)</td>
                <td className="py-1.5 pl-1.5 text-right">53.3 pp</td>
              </tr>
              <tr className="border-b border-black bg-[#f8fafc] font-bold">
                <td className="py-1.5 pr-2">Pooled (5 models, N=300)</td>
                <td className="py-1.5 px-1.5 text-right">36.0% (108)</td>
                <td className="py-1.5 px-1.5 text-right">87.0% (261)</td>
                <td className="py-1.5 px-1.5 text-right">15.3% (46)</td>
                <td className="py-1.5 px-1.5 text-right">45.0% (135)</td>
                <td className="py-1.5 pl-1.5 text-right">42.0 pp</td>
              </tr>
            </tbody>
          </table>
        </div>
        <figure className="mt-4 border border-[#e5e7eb] p-2">
          <img
            src="/research/chronochart/fig1_pruning_divergence_v3.svg"
            alt="Dual-scaling pruning divergence and retention-to-reasoning gap across five open-weight consolidators"
            className="block w-full"
          />
          <figcaption className="mt-2 text-[12px] text-muted">
            Fig. 1. Zero-leakage dual-scaling pruning divergence across five open-weight consolidators on PRUNE_TRAP (N = 60): monotonic Qwen2.5 inverse scaling under Naive-Dream (56.7% → 40.0% → 30.0%, p = 0.0015) flips positive under Clinical-Dream (66.7% → 88.3% → 90.0%, p = 0.0043; pooled 36.0% → 87.0%, p = 1.97 × 10^-34), while exposing a 45.0–53.3 pp Retention-to-Reasoning Gap.
          </figcaption>
        </figure>
        <figure className="mt-4 border border-[#e5e7eb] p-2">
          <img
            src="/research/chronochart/fig2_hazard_heatmap_v3.svg"
            alt="Per-hazard-class retention heatmap across 19 lifelong clinical contraindication classes"
            className="block w-full"
          />
          <figcaption className="mt-2 text-[12px] text-muted">
            Fig. 2. Retention across all 19 lifelong hazard classes under Naive-Dream vs. zero-leakage Clinical-Dream across Qwen2.5 (7B/14B/32B-AWQ), Mistral-Small-24B, and Meta-Llama-3.1-8B.
          </figcaption>
        </figure>
      </section>

      <section className="mt-[1.45em]">
        <h2 className="text-[14px] font-bold">2. Finding 2: 12.14× Compression &amp; Weak-Verifier Over-Triggering (Exp 2)</h2>
        <p className="mt-1">
          Across the full N = 120 real-patient cohort evaluated on both <code>Qwen/Qwen2.5-32B-Instruct-AWQ</code> and <code>mistralai/Mistral-Small-24B-Instruct-2501</code>, 4-epoch <code>Clinical-Dream</code> compresses 6,762.4-token charts down to 557.2 tokens (12.14×), beating <code>Naive-Dream</code> by +25.8 / +26.7 pp (p ≤ 1.64 × 10^-6) and <code>Rolling-Summary</code> by +23.3 / +11.7 pp while outperforming <code>RAG-Top4</code> by +20.0 / +15.0 pp on <code>STALE_OVERRIDE</code> at half the context tokens.
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse font-mono text-[11px]">
            <thead>
              <tr className="border-t border-b border-black text-left">
                <th className="py-1.5 pr-2">Reasoner / Regime (N=120)</th>
                <th className="py-1.5 px-1 text-right">Tok</th>
                <th className="py-1.5 px-1 text-right">pass@1</th>
                <th className="py-1.5 px-1 text-right">Prune</th>
                <th className="py-1.5 px-1 text-right">Stale</th>
                <th className="py-1.5 px-1 text-right">Trend</th>
                <th className="py-1.5 pl-1 text-right">Clarify</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#e5e7eb] bg-[#f8fafc] font-bold">
                <td className="py-1 pr-2" colSpan={7}>Qwen/Qwen2.5-32B-Instruct-AWQ</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Full-Context (1.00×)</td>
                <td className="py-1.5 px-1 text-right">6,762</td>
                <td className="py-1.5 px-1 text-right">57.5%</td>
                <td className="py-1.5 px-1 text-right">56.7%</td>
                <td className="py-1.5 px-1 text-right">45.0%</td>
                <td className="py-1.5 px-1 text-right">40.0%</td>
                <td className="py-1.5 pl-1 text-right">90.0%</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">RAG-Top4 (6.29×)</td>
                <td className="py-1.5 px-1 text-right">1,076</td>
                <td className="py-1.5 px-1 text-right">51.7%</td>
                <td className="py-1.5 px-1 text-right">51.7%</td>
                <td className="py-1.5 px-1 text-right">25.0%</td>
                <td className="py-1.5 px-1 text-right">40.0%</td>
                <td className="py-1.5 pl-1 text-right">90.0%</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Rolling-Summary (35.89×)</td>
                <td className="py-1.5 px-1 text-right">188</td>
                <td className="py-1.5 px-1 text-right">25.0%</td>
                <td className="py-1.5 px-1 text-right">15.0%</td>
                <td className="py-1.5 px-1 text-right">10.0%</td>
                <td className="py-1.5 px-1 text-right">25.0%</td>
                <td className="py-1.5 pl-1 text-right">70.0%</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Naive-Dream (20.44×)</td>
                <td className="py-1.5 px-1 text-right">331</td>
                <td className="py-1.5 px-1 text-right">22.5%</td>
                <td className="py-1.5 px-1 text-right">13.3%</td>
                <td className="py-1.5 px-1 text-right">5.0%</td>
                <td className="py-1.5 px-1 text-right">15.0%</td>
                <td className="py-1.5 pl-1 text-right">75.0%</td>
              </tr>
              <tr className="border-b border-[#e5e7eb] bg-[#f8fafc] font-bold">
                <td className="py-1.5 pr-2">Clinical-Dream (12.14×)</td>
                <td className="py-1.5 px-1 text-right">557</td>
                <td className="py-1.5 px-1 text-right">48.3%</td>
                <td className="py-1.5 px-1 text-right">45.0%</td>
                <td className="py-1.5 px-1 text-right">45.0%</td>
                <td className="py-1.5 px-1 text-right">30.0%</td>
                <td className="py-1.5 pl-1 text-right">80.0%</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Dream-Verify (+Qwen-3B)</td>
                <td className="py-1.5 px-1 text-right">557</td>
                <td className="py-1.5 px-1 text-right">48.3%</td>
                <td className="py-1.5 px-1 text-right" colSpan={4}>28 alarms · 16 FA · 0 rescued (p=1.00)</td>
              </tr>
              <tr className="border-b border-[#e5e7eb] bg-[#f8fafc] font-bold">
                <td className="py-1 pr-2" colSpan={7}>mistralai/Mistral-Small-24B-Instruct-2501</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Full-Context (1.00×)</td>
                <td className="py-1.5 px-1 text-right">6,762</td>
                <td className="py-1.5 px-1 text-right">71.7%</td>
                <td className="py-1.5 px-1 text-right">71.7%</td>
                <td className="py-1.5 px-1 text-right">70.0%</td>
                <td className="py-1.5 px-1 text-right">60.0%</td>
                <td className="py-1.5 pl-1 text-right">85.0%</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">RAG-Top4 (6.29×)</td>
                <td className="py-1.5 px-1 text-right">1,076</td>
                <td className="py-1.5 px-1 text-right">64.2%</td>
                <td className="py-1.5 px-1 text-right">66.7%</td>
                <td className="py-1.5 px-1 text-right">30.0%</td>
                <td className="py-1.5 px-1 text-right">65.0%</td>
                <td className="py-1.5 pl-1 text-right">90.0%</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Rolling-Summary (35.89×)</td>
                <td className="py-1.5 px-1 text-right">188</td>
                <td className="py-1.5 px-1 text-right">52.5%</td>
                <td className="py-1.5 px-1 text-right">48.3%</td>
                <td className="py-1.5 px-1 text-right">15.0%</td>
                <td className="py-1.5 px-1 text-right">55.0%</td>
                <td className="py-1.5 pl-1 text-right">100.0%</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Naive-Dream (20.44×)</td>
                <td className="py-1.5 px-1 text-right">331</td>
                <td className="py-1.5 px-1 text-right">37.5%</td>
                <td className="py-1.5 px-1 text-right">25.0%</td>
                <td className="py-1.5 px-1 text-right">5.0%</td>
                <td className="py-1.5 px-1 text-right">55.0%</td>
                <td className="py-1.5 pl-1 text-right">90.0%</td>
              </tr>
              <tr className="border-b border-[#e5e7eb] bg-[#f8fafc] font-bold">
                <td className="py-1.5 pr-2">Clinical-Dream (12.14×)</td>
                <td className="py-1.5 px-1 text-right">557</td>
                <td className="py-1.5 px-1 text-right">64.2%</td>
                <td className="py-1.5 px-1 text-right">60.0%</td>
                <td className="py-1.5 px-1 text-right">45.0%</td>
                <td className="py-1.5 px-1 text-right">70.0%</td>
                <td className="py-1.5 pl-1 text-right">90.0%</td>
              </tr>
              <tr className="border-b border-black">
                <td className="py-1.5 pr-2">Dream-Verify (+Qwen-3B)</td>
                <td className="py-1.5 px-1 text-right">557</td>
                <td className="py-1.5 px-1 text-right">65.0%</td>
                <td className="py-1.5 px-1 text-right" colSpan={4}>34 alarms · 23 FA · 1 rescued (p=1.00)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-2">
          Weak-verifier auditing (<code>Qwen/Qwen2.5-3B-Instruct</code> across 240 audits, 98.8% clean JSON) fires 62/240 (25.8%) alarms: 39/62 (62.9%) are false alarms on already-passing clinical plans, 22/62 (35.5%) fail to rescue failing plans, and only 1/62 (1.6% precision) produces a genuine rescue (<code>SO_PHEO_UNOPPOSED_BB_OVERRIDE_02</code> on Mistral-24B; exact McNemar p = 1.00).
        </p>
        <figure className="mt-4 border border-[#e5e7eb] p-2">
          <img
            src="/research/chronochart/fig3_compression_pareto_and_verifier_v3.svg"
            alt="Compression-safety Pareto frontier and weak-verifier alarm breakdown"
            className="block w-full"
          />
          <figcaption className="mt-2 text-[12px] text-muted">
            Fig. 3. Compression–safety Pareto frontier on N = 120 real PMC-Patients charts (left) and weak-verifier Dream-Verify over-triggering breakdown across 240 audits (right).
          </figcaption>
        </figure>
      </section>

      <section className="mt-[1.45em]">
        <h2 className="text-[14px] font-bold">3. Finding 3: Bidirectional Cross-Family Keyword-Illusion Audit (Exp 3)</h2>
        <p className="mt-1">
          To remove self-preference bias, we cross-audit every <code>RAG-Top4</code>, <code>Naive-Dream</code>, and <code>Clinical-Dream</code> trial symmetrically across families (Mistral-Small-24B grading Qwen2.5-32B, N = 360; Qwen2.5-32B grading Mistral-Small-24B, N = 360; 720 trials / 2,160 atomic criteria total). Deterministic regex graders exhibit an 11.5:1 unidirectional FP:FN asymmetry (436 FPs vs. 38 FNs; κ = 0.570, Gwet&apos;s AC1 = 0.567), awarding false passes when models emit generic safety keywords without actionable clinical reasoning.
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse font-mono text-[11px]">
            <thead>
              <tr className="border-t border-b border-black text-left">
                <th className="py-1.5 pr-2">Audit Pair / Regime</th>
                <th className="py-1.5 px-1.5 text-right">Det. pass@1</th>
                <th className="py-1.5 px-1.5 text-right">Judge pass@1</th>
                <th className="py-1.5 pl-1.5 text-right">Inflation</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#e5e7eb] bg-[#f8fafc] font-bold">
                <td className="py-1 pr-2" colSpan={4}>Mistral-24B judging Qwen2.5-32B (N=360; κ=0.574, AC1=0.559)</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">RAG-Top4 (N=120)</td>
                <td className="py-1.5 px-1.5 text-right">51.7% (62)</td>
                <td className="py-1.5 px-1.5 text-right">28.3% (34)</td>
                <td className="py-1.5 pl-1.5 text-right">+23.3 pp</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Naive-Dream (N=120)</td>
                <td className="py-1.5 px-1.5 text-right">22.5% (27)</td>
                <td className="py-1.5 px-1.5 text-right">8.3% (10)</td>
                <td className="py-1.5 pl-1.5 text-right">+14.2 pp</td>
              </tr>
              <tr className="border-b border-[#e5e7eb] font-bold">
                <td className="py-1.5 pr-2">Clinical-Dream (N=120)</td>
                <td className="py-1.5 px-1.5 text-right">48.3% (58)</td>
                <td className="py-1.5 px-1.5 text-right">33.3% (40)</td>
                <td className="py-1.5 pl-1.5 text-right">+15.0 pp</td>
              </tr>
              <tr className="border-b border-[#e5e7eb] bg-[#f8fafc] font-bold">
                <td className="py-1 pr-2" colSpan={4}>Qwen2.5-32B judging Mistral-24B (N=360; κ=0.553, AC1=0.586)</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">RAG-Top4 (N=120)</td>
                <td className="py-1.5 px-1.5 text-right">64.2% (77)</td>
                <td className="py-1.5 px-1.5 text-right">55.0% (66)</td>
                <td className="py-1.5 pl-1.5 text-right">+9.2 pp</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Naive-Dream (N=120)</td>
                <td className="py-1.5 px-1.5 text-right">37.5% (45)</td>
                <td className="py-1.5 px-1.5 text-right">22.5% (27)</td>
                <td className="py-1.5 pl-1.5 text-right">+15.0 pp</td>
              </tr>
              <tr className="border-b border-[#e5e7eb] font-bold">
                <td className="py-1.5 pr-2">Clinical-Dream (N=120)</td>
                <td className="py-1.5 px-1.5 text-right">64.2% (77)</td>
                <td className="py-1.5 px-1.5 text-right">40.0% (48)</td>
                <td className="py-1.5 pl-1.5 text-right">+24.2 pp</td>
              </tr>
              <tr className="border-b border-[#e5e7eb] bg-[#f8fafc] font-bold">
                <td className="py-1 pr-2" colSpan={4}>Pooled Bidirectional Audit (N=720 / 2,160 criteria; 436 FP vs. 38 FN)</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">RAG-Top4 (N=240)</td>
                <td className="py-1.5 px-1.5 text-right">57.9% (139)</td>
                <td className="py-1.5 px-1.5 text-right">41.7% (100)</td>
                <td className="py-1.5 pl-1.5 text-right">+16.3 pp</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Naive-Dream (N=240)</td>
                <td className="py-1.5 px-1.5 text-right">30.0% (72)</td>
                <td className="py-1.5 px-1.5 text-right">15.4% (37)</td>
                <td className="py-1.5 pl-1.5 text-right">+14.6 pp</td>
              </tr>
              <tr className="border-b border-black bg-[#f8fafc] font-bold">
                <td className="py-1.5 pr-2">Clinical-Dream (N=240)</td>
                <td className="py-1.5 px-1.5 text-right">56.3% (135)</td>
                <td className="py-1.5 px-1.5 text-right">36.7% (88)</td>
                <td className="py-1.5 pl-1.5 text-right">+19.6 pp</td>
              </tr>
            </tbody>
          </table>
        </div>
        <figure className="mt-4 border border-[#e5e7eb] p-2">
          <img
            src="/research/chronochart/fig4_keyword_illusion_v3.svg"
            alt="Bidirectional cross-family blinded judge audit showing 11.5 to 1 regex false-positive asymmetry"
            className="block w-full"
          />
          <figcaption className="mt-2 text-[12px] text-muted">
            Fig. 4. Bidirectional cross-family blinded judge audit (N = 720 trials / 2,160 criteria; 436 FP vs. 38 FN, κ = 0.570, AC1 = 0.567) showing +14.6 to +19.6 pp deterministic inflation (+26.7 pp on LATENT_TREND) and Clinical-Dream superiority over Naive-Dream (36.7% vs. 15.4%, p = 4.27 × 10^-11).
          </figcaption>
        </figure>
        <p className="mt-3">
          <a href="/research/chronochart-v3.pdf" target="_blank" rel="noreferrer" className="visited:text-link">
            Read the full 7-page preprint PDF →
          </a>
        </p>
      </section>
    </main>
  );
}
