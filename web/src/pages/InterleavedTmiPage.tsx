import { Link } from "react-router-dom";

export default function InterleavedTmiPage() {
  return (
    <main className="max-w-[680px] px-4 sm:px-8 pt-10 pb-24 text-left">
      <p>
        <Link to="/research">← research</Link>
      </p>

      <header className="mt-[1.45em]">
        <p className="text-muted text-[12px] font-mono">Preprint · April 2026 · TMI-DeID v1.0</p>
        <h1 className="mt-1 text-[18px] leading-snug font-normal">
          Entity-Anchored Interleaved EHR Task Model Induction Under HIPAA De-Identification
        </h1>
        <p className="mt-2 text-muted text-[13px]">
          Will Howell ·{" "}
          <a href="/research/interleaved-tmi-deid.pdf" target="_blank" rel="noreferrer" className="visited:text-link">
            download preprint (PDF)
          </a>
        </p>
      </header>

      <section className="mt-[1.45em]">
        <h2 className="text-[14px] font-bold">Abstract</h2>
        <p className="mt-1">
          Hospital operations staff rarely finish one patient chart before switching tabs—prior authorizations, medication refills, critical lab callbacks, and payer denial appeals are routinely interleaved inside a single EHR browser session. Discovering executable IF/ELSE workflow policies from real desktop traces requires HIPAA Safe Harbor de-identification, yet standard redaction pipelines force a broken tradeoff: regex/NER find-and-mask leaks protected health information (PHI), while hide-by-default video redaction destroys both patient identity continuity and the clinical variables that drive workflow branching.
        </p>
        <p className="mt-2">
          We build TMI-DeID (20 multi-patient interleaved EHR sessions, 64 patient cases, 576 grounded UI events, 8 patients aged &gt;89, SHA-256 637e466b) and evaluate four de-identification regimes crossed with Flat vs. Entity-Anchored Task Model Induction across 576 controlled LLM trials (Gemini Flash-Lite, Flash, Pro). Our Two-Path Session-Scoped Pseudonym + Safe-Harbor Clinical Fact-Card architecture achieves <strong>0.00% PHI leakage</strong> (HIPAA Safe Harbor pass) while restoring <strong>ARI = 1.000</strong>, <strong>0.0% patient-chart mixing</strong>, and <strong>0.886–0.957 Branch Recovery F1</strong> (+0.734 ARI, p = 0.00010; +0.740 Branch F1, p = 0.00098 vs. hide-by-default; statistically lossless vs. raw EHRs).
        </p>
      </section>

      <section className="mt-[1.45em]">
        <h2 className="text-[14px] font-bold">1. The Privacy–Process-Mining Collapse</h2>
        <p className="mt-1">
          On 10,728 ground-truth PHI tokens across 576 UI events, standard find-and-mask leaks <strong>2.36% of PHI tokens across 29.17% of events</strong> (HIPAA fail) while over-redacting 19.85% of clinical values (e.g., mistaking lab numbers or drug codes for dates/MRNs). Conversely, hide-by-default video redaction achieves 0.00% PHI leakage but drops clinical fact preservation to 0.00%, causing session disentanglement to collapse (ARI 0.035–0.374, 50.0%–87.1% patient-chart mixing) and IF/ELSE branch recovery to hit <strong>0.000 on Flash</strong> and <strong>0.000–0.207 on Pro</strong>.
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse font-mono text-[11px]">
            <thead>
              <tr className="border-t border-b border-black text-left">
                <th className="py-1.5 pr-2">De-ID Regime (Pro, Entity-TMI)</th>
                <th className="py-1.5 px-1.5 text-right">PHI Leak</th>
                <th className="py-1.5 px-1.5 text-right">Fact Pres.</th>
                <th className="py-1.5 px-1.5 text-right">ARI</th>
                <th className="py-1.5 px-1.5 text-right">Mix Err</th>
                <th className="py-1.5 pl-1.5 text-right">Branch F1</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Raw EHR (Illegal)</td>
                <td className="py-1.5 px-1.5 text-right">100.00%</td>
                <td className="py-1.5 px-1.5 text-right">100.0%</td>
                <td className="py-1.5 px-1.5 text-right">1.000</td>
                <td className="py-1.5 px-1.5 text-right">0.0%</td>
                <td className="py-1.5 pl-1.5 text-right">0.957</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Find-and-Mask (HIPAA Fail)</td>
                <td className="py-1.5 px-1.5 text-right">2.36%</td>
                <td className="py-1.5 px-1.5 text-right">82.95%</td>
                <td className="py-1.5 px-1.5 text-right">1.000</td>
                <td className="py-1.5 px-1.5 text-right">0.0%</td>
                <td className="py-1.5 pl-1.5 text-right">0.957</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Hide-by-Default Video</td>
                <td className="py-1.5 px-1.5 text-right">0.00%</td>
                <td className="py-1.5 px-1.5 text-right">0.0%</td>
                <td className="py-1.5 px-1.5 text-right">0.374</td>
                <td className="py-1.5 px-1.5 text-right">83.8%</td>
                <td className="py-1.5 pl-1.5 text-right">0.000</td>
              </tr>
              <tr className="border-b border-black bg-[#f8fafc] font-bold">
                <td className="py-1.5 pr-2">Two-Path Pseudonym + Fact-Card</td>
                <td className="py-1.5 px-1.5 text-right">0.00%</td>
                <td className="py-1.5 px-1.5 text-right">100.0%</td>
                <td className="py-1.5 px-1.5 text-right">1.000</td>
                <td className="py-1.5 px-1.5 text-right">0.0%</td>
                <td className="py-1.5 pl-1.5 text-right">0.957</td>
              </tr>
            </tbody>
          </table>
        </div>
        <figure className="mt-4 border border-[#e5e7eb] p-2">
          <img src="/research/tmi-deid/fig1_privacy_utility_pareto.svg" alt="Privacy-utility Pareto frontier" className="block w-full" />
          <figcaption className="mt-2 text-[12px] text-muted">
            Fig. 1. Privacy–utility Pareto frontier comparing raw EHRs, find-and-mask, hide-by-default video, and Two-Path Pseudonym + Fact-Card de-identification.
          </figcaption>
        </figure>
      </section>

      <section className="mt-[1.45em]">
        <h2 className="text-[14px] font-bold">2. Data Representation Dominates Prompt Engineering</h2>
        <p className="mt-1">
          A striking finding across model scales is that representation—bijective, session-scoped HMAC pseudonyms (<code className="font-mono text-[12px]">PT_XXXX</code>) paired with schema-allowlisted clinical fact cards and Safe Harbor &gt;89 age bucketing—accounts for nearly the entire utility recovery. On small models (Flash-Lite), Entity-Anchored TMI eliminates Flat TMI's residual 3.33% patient-chart mixing (ARI 1.000 vs. 0.984, Branch F1 0.886 vs. 0.847, Struct F1 0.819 vs. 0.643), while Flash and Pro saturate at ARI = 1.000 and Branch F1 = 0.957 as soon as clean bijective anchors exist. We also surface a subtle evaluation hazard on Flash-Lite under hide-by-default: despite 0% observable facts and 0.035–0.068 ARI, it guesses textbook medical thresholds from parametric priors (0.579–0.792 F1), underscoring why hospital process-mining evals must audit grounding alongside rule accuracy.
        </p>
        <figure className="mt-4 border border-[#e5e7eb] p-2">
          <img src="/research/tmi-deid/fig2_interleaving_ari_mixing.svg" alt="Interleaving ARI and patient mixing error" className="block w-full" />
          <figcaption className="mt-2 text-[12px] text-muted">
            Fig. 2. Multi-patient session disentanglement (ARI) and patient-chart mixing error across regimes and models.
          </figcaption>
        </figure>
        <figure className="mt-4 border border-[#e5e7eb] p-2">
          <img src="/research/tmi-deid/fig3_ifelse_branch_recovery.svg" alt="IF/ELSE branch recovery F1" className="block w-full" />
          <figcaption className="mt-2 text-[12px] text-muted">
            Fig. 3. Counterfactual IF/ELSE workflow branch recovery F1 across all four clinical revenue-cycle and triage workflows.
          </figcaption>
        </figure>
        <p className="mt-3">
          <a href="/research/interleaved-tmi-deid.pdf" target="_blank" rel="noreferrer" className="visited:text-link">
            Read the full 6-page preprint PDF →
          </a>
        </p>
      </section>
    </main>
  );
}
