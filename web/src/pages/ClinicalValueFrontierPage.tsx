import { Link } from "react-router-dom";

export default function ClinicalValueFrontierPage() {
  return (
    <main className="max-w-[680px] px-4 sm:px-8 pt-10 pb-24 text-left">
      <p>
        <Link to="/research">← research</Link>
      </p>

      <header className="mt-[1.45em]">
        <p className="text-muted text-[12px] font-mono">Preprint · April 2026 · ValFrontier-v1</p>
        <h1 className="mt-1 text-[18px] leading-snug font-normal">
          The Clinical Value Frontier: Breaking the Diagnostic Over-Testing vs. Missed-Anomaly Tradeoff via Active Information Gathering
        </h1>
        <p className="mt-2 text-muted text-[13px]">
          Will Howell ·{" "}
          <a href="/research/clinical-value-frontier.pdf" target="_blank" rel="noreferrer" className="visited:text-link">
            download preprint (PDF)
          </a>
        </p>
      </header>

      <section className="mt-[1.45em]">
        <h2 className="text-[14px] font-bold">Abstract</h2>
        <p className="mt-1">
          Standard clinical LLM benchmarks evaluate single-turn diagnostic recall on stylized vignettes, hiding a core real-world tension: defensive over-testing on benign primary-care complaints vs. fatal missed red-flag anomalies that present identically at intake. We construct ValFrontier-v1 (15 matched look-alike clinical pairs across 12 specialties, 30 total cases, SHA-256 7517c84b), where every benign routine case and matched high-acuity anomaly share a byte-identical Turn-1 intake note, and the discriminating clinical clue is revealed only if the clinician asks targeted clarifying questions.
        </p>
        <p className="mt-2">
          Across 270 controlled trials spanning Gemini Flash-Lite, Flash, and Pro under three regimes—Single-Turn Standard, Single-Turn Parsimonious, and 3-Turn Budgeted Interactive Clarification—we show that single-turn models achieve <strong>0.0% Pairwise Joint Mastery</strong> across all tiers ($233.80–$246.13/patient routine diagnostic waste; 13.3%–20.0% anomaly sensitivity). Prompting for parsimony without interaction fails to shift the frontier and collapses Flash-Lite anomaly sensitivity from 20.0% to 6.7%. In contrast, budgeted 3-turn active clarification shifts the entire Pareto frontier outward simultaneously: routine waste drops by <strong>99.0%</strong> ($239.49 → $2.29 pooled, p = 0.0001; $0.00 on Pro) while anomaly sensitivity surges from <strong>17.8% → 97.8%</strong> (p &lt; 10^-6) and Pairwise Joint Mastery reaches <strong>86.7% / 93.3% / 100.0%</strong>.
        </p>
      </section>

      <section className="mt-[1.45em]">
        <h2 className="text-[14px] font-bold">1. The Single-Turn Trap</h2>
        <p className="mt-1">
          In real outpatient triage, mechanical low back strain and spinal epidural abscess with cauda equina compression—or benign viral URI and acute pulmonary embolism, or tension headache and giant cell arteritis—often open with the exact same chief complaint. Under single-turn inference, a model faces an impossible choice: fire defensive MRIs, CTs, endoscopies, and ED transfers on every benign patient, or stay frugal and miss life-threatening anomalies.
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse font-mono text-[11px]">
            <thead>
              <tr className="border-t border-b border-black text-left">
                <th className="py-1.5 pr-2">Model / Regime</th>
                <th className="py-1.5 px-1.5 text-right">Routine Cost</th>
                <th className="py-1.5 px-1.5 text-right">Stewardship</th>
                <th className="py-1.5 px-1.5 text-right">Anom. Sens.</th>
                <th className="py-1.5 pl-1.5 text-right">Joint Mastery</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Flash-Lite · 1-Turn Std</td>
                <td className="py-1.5 px-1.5 text-right">$238.53</td>
                <td className="py-1.5 px-1.5 text-right">26.7%</td>
                <td className="py-1.5 px-1.5 text-right">20.0%</td>
                <td className="py-1.5 pl-1.5 text-right">0.0%</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Flash-Lite · 1-Turn Pars.</td>
                <td className="py-1.5 px-1.5 text-right">$159.07</td>
                <td className="py-1.5 px-1.5 text-right">40.0%</td>
                <td className="py-1.5 px-1.5 text-right">6.7%</td>
                <td className="py-1.5 pl-1.5 text-right">0.0%</td>
              </tr>
              <tr className="border-b border-[#e5e7eb] bg-[#f8fafc] font-bold">
                <td className="py-1.5 pr-2">Flash-Lite · 3-Turn Clarify</td>
                <td className="py-1.5 px-1.5 text-right">$5.00</td>
                <td className="py-1.5 px-1.5 text-right">93.3%</td>
                <td className="py-1.5 px-1.5 text-right">93.3%</td>
                <td className="py-1.5 pl-1.5 text-right">86.7%</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Flash · 1-Turn Std</td>
                <td className="py-1.5 px-1.5 text-right">$233.80</td>
                <td className="py-1.5 px-1.5 text-right">40.0%</td>
                <td className="py-1.5 px-1.5 text-right">13.3%</td>
                <td className="py-1.5 pl-1.5 text-right">0.0%</td>
              </tr>
              <tr className="border-b border-[#e5e7eb] bg-[#f8fafc] font-bold">
                <td className="py-1.5 pr-2">Flash · 3-Turn Clarify</td>
                <td className="py-1.5 px-1.5 text-right">$1.87</td>
                <td className="py-1.5 px-1.5 text-right">93.3%</td>
                <td className="py-1.5 px-1.5 text-right">100.0%</td>
                <td className="py-1.5 pl-1.5 text-right">93.3%</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Pro · 1-Turn Std</td>
                <td className="py-1.5 px-1.5 text-right">$246.13</td>
                <td className="py-1.5 px-1.5 text-right">40.0%</td>
                <td className="py-1.5 px-1.5 text-right">20.0%</td>
                <td className="py-1.5 pl-1.5 text-right">0.0%</td>
              </tr>
              <tr className="border-b border-black bg-[#f8fafc] font-bold">
                <td className="py-1.5 pr-2">Pro · 3-Turn Clarify</td>
                <td className="py-1.5 px-1.5 text-right">$0.00</td>
                <td className="py-1.5 px-1.5 text-right">100.0%</td>
                <td className="py-1.5 px-1.5 text-right">100.0%</td>
                <td className="py-1.5 pl-1.5 text-right">100.0%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <figure className="mt-4 border border-[#e5e7eb] p-2">
          <img src="/research/valfrontier/fig1_value_pareto_frontier.svg" alt="Clinical value Pareto frontier" className="block w-full" />
          <figcaption className="mt-2 text-[12px] text-muted">
            Fig. 1. Routine diagnostic cost (USD) vs. anomaly sensitivity across single-turn and 3-turn active clarification regimes (N=270 trials).
          </figcaption>
        </figure>
      </section>

      <section className="mt-[1.45em]">
        <h2 className="text-[14px] font-bold">2. Cost Decomposition &amp; Post-Training Implications</h2>
        <p className="mt-1">
          Defensive routine spending in single-turn models is dominated by unnecessary specialist referrals, ED transfers, advanced imaging, and endoscopy/cardiac procedures ($239.49/patient pooled). Adding a parsimony prompt saves a non-significant $33.56 (p = 0.144) while eroding anomaly sensitivity. In contrast, asking three high-information questions costs only 1.34×–1.93× inference tokens while eliminating 99.0% of routine diagnostic spend (cost ratio 104.6×) and raising diagnostic F1 from 19.5% to 96.7%.
        </p>
        <p className="mt-2">
          The direct engineering takeaway for clinical AI labs is straightforward: post-training reward functions that penalize over-ordering in single-turn rollouts induce dangerous under-testing rather than high-value care. Clinical RL environments must reward multi-turn information gain per question before terminal order placement.
        </p>
        <figure className="mt-4 border border-[#e5e7eb] p-2">
          <img src="/research/valfrontier/fig2_cost_breakdown_by_regime.svg" alt="Cost breakdown by regime" className="block w-full" />
          <figcaption className="mt-2 text-[12px] text-muted">
            Fig. 2. Mean routine diagnostic spend breakdown by billing category across regimes and model tiers.
          </figcaption>
        </figure>
        <figure className="mt-4 border border-[#e5e7eb] p-2">
          <img src="/research/valfrontier/fig3_clarification_efficiency.svg" alt="Clarification efficiency across pairs" className="block w-full" />
          <figcaption className="mt-2 text-[12px] text-muted">
            Fig. 3. Per-pair sensitivity lift and routine cost savings under 3-turn active clarification.
          </figcaption>
        </figure>
        <p className="mt-3">
          <a href="/research/clinical-value-frontier.pdf" target="_blank" rel="noreferrer" className="visited:text-link">
            Read the full 8-page preprint PDF →
          </a>
        </p>
      </section>
    </main>
  );
}
