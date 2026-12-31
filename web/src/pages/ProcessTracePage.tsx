import { Link } from "react-router-dom";

export default function ProcessTracePage() {
  return (
    <main className="max-w-[680px] px-4 sm:px-8 pt-10 pb-24 text-left">
      <p>
        <Link to="/research">← research</Link>
      </p>

      <header className="mt-[1.45em]">
        <p className="text-muted text-[12px] font-mono">Preprint · April 2026 · ProcTrace-Multilingual v1.0</p>
        <h1 className="mt-1 text-[18px] leading-snug font-normal">
          Process Traces vs. Outcome Filtering and Process-Grounded Normalization in Code-Switched Multilingual Clinical AI
        </h1>
        <p className="mt-2 text-muted text-[13px]">
          Will Howell ·{" "}
          <a href="/research/process-trace-multilingual.pdf" target="_blank" rel="noreferrer" className="visited:text-link">
            download preprint (PDF)
          </a>
        </p>
      </header>

      <section className="mt-[1.45em]">
        <h2 className="text-[14px] font-bold">Abstract</h2>
        <p className="mt-1">
          A central thesis in post-training is that scaling outcome-filtered compute (best-of-N sampling or answer-only supervised fine-tuning) is sample-inefficient when the internet contains final answers rather than the intermediate debugging process. We test this hypothesis directly in clinical reasoning using ProcTrace-Multilingual v1.0 (40 frozen test cases + 5 disjoint exemplars, 145 atomic criteria, 86 contradiction detectors, SHA-256 a2482732) across 240 controlled trials split into Part A (Clinical Process Debugging: renal dosing, acid-base, multi-drug interactions, pediatric/obstetric safety, discordant exams) and Part B (Code-Switched Multilingual Care across French–English, Punjabi–English, Mandarin/Cantonese–English, Spanish–English, and Swahili–English).
        </p>
        <p className="mt-2">
          In Part A, both Outcome-Only 5-shot and Outcome Best-of-3 <strong>degrade Flash-Lite from 60.0% to 50.0%</strong> while worsening note-contradiction errors (10% → 15%) and burning up to 3× tokens. Process-Trace 5-shot recovers 60.0% overall while raising mathematical/dosing accuracy from <strong>70.0% → 90.0%</strong> at <strong>17.2× lower CostIdx</strong> than Pro, and Flash Zero-Shot (<strong>80.0%</strong>, CostIdx 34.6) Pareto-dominates Pro (70.0%, CostIdx 194.7, where 30% of responses suffered verbose-order schema leakage). In Part B, adding a structured Process-Grounded Normalization stage lifts pooled code-switched accuracy from <strong>75.0% → 81.7%</strong> (+6.7 pp), boosts Flash <strong>70.0% → 85.0%</strong> (+15.0 pp, surpassing Pro's 80.0%) while halving hallucinations (20% → 10%), and lifts Flash-Lite idiom/jurisdiction grounding from <strong>81.2% → 93.8%</strong>.
        </p>
      </section>

      <section className="mt-[1.45em]">
        <h2 className="text-[14px] font-bold">1. Part A: Why Outcome Filtering Backfires on Small Clinical Models</h2>
        <p className="mt-1">
          Showing a small model five polished final clinical plans—or picking the highest-confidence answer from three rollouts—teaches stylistic imitation without explicit calculation or contraindication verification. Process-trace exemplars (forcing explicit step-by-step Cockcroft-Gault/Winter's formula/interaction checks before emitting JSON orders) add +20.0 pp on dosing math over zero-shot and +30.0 pp over Best-of-3.
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse font-mono text-[11px]">
            <thead>
              <tr className="border-t border-b border-black text-left">
                <th className="py-1.5 pr-2">Part A Arm (N=20)</th>
                <th className="py-1.5 px-1.5 text-right">pass@1</th>
                <th className="py-1.5 px-1.5 text-right">Math/Dose</th>
                <th className="py-1.5 px-1.5 text-right">Note Contr.</th>
                <th className="py-1.5 pl-1.5 text-right">CostIdx</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Flash-Lite Zero-Shot</td>
                <td className="py-1.5 px-1.5 text-right">60.0%</td>
                <td className="py-1.5 px-1.5 text-right">70.0%</td>
                <td className="py-1.5 px-1.5 text-right">10.0%</td>
                <td className="py-1.5 pl-1.5 text-right">7.11</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Flash-Lite Outcome 5-Shot</td>
                <td className="py-1.5 px-1.5 text-right">50.0%</td>
                <td className="py-1.5 px-1.5 text-right">80.0%</td>
                <td className="py-1.5 px-1.5 text-right">15.0%</td>
                <td className="py-1.5 pl-1.5 text-right">9.78</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Flash-Lite Outcome Bo3</td>
                <td className="py-1.5 px-1.5 text-right">50.0%</td>
                <td className="py-1.5 px-1.5 text-right">60.0%</td>
                <td className="py-1.5 px-1.5 text-right">15.0%</td>
                <td className="py-1.5 pl-1.5 text-right">21.16</td>
              </tr>
              <tr className="border-b border-[#e5e7eb] bg-[#f8fafc] font-bold">
                <td className="py-1.5 pr-2">Flash-Lite Process-Trace 5-Shot</td>
                <td className="py-1.5 px-1.5 text-right">60.0%</td>
                <td className="py-1.5 px-1.5 text-right">90.0%</td>
                <td className="py-1.5 px-1.5 text-right">20.0%</td>
                <td className="py-1.5 pl-1.5 text-right">11.32</td>
              </tr>
              <tr className="border-b border-[#e5e7eb] bg-[#f8fafc] font-bold">
                <td className="py-1.5 pr-2">Flash Zero-Shot</td>
                <td className="py-1.5 px-1.5 text-right">80.0%</td>
                <td className="py-1.5 px-1.5 text-right">80.0%</td>
                <td className="py-1.5 px-1.5 text-right">10.0%</td>
                <td className="py-1.5 pl-1.5 text-right">34.57</td>
              </tr>
              <tr className="border-b border-black">
                <td className="py-1.5 pr-2">Pro Frontier Zero-Shot</td>
                <td className="py-1.5 px-1.5 text-right">70.0%</td>
                <td className="py-1.5 px-1.5 text-right">100.0%</td>
                <td className="py-1.5 px-1.5 text-right">30.0%</td>
                <td className="py-1.5 pl-1.5 text-right">194.74</td>
              </tr>
            </tbody>
          </table>
        </div>
        <figure className="mt-4 border border-[#e5e7eb] p-2">
          <img src="/research/proctrace/fig1_process_vs_outcome_pareto.svg" alt="Process trace vs outcome Pareto frontier" className="block w-full" />
          <figcaption className="mt-2 text-[12px] text-muted">
            Fig. 1. Part A accuracy, dosing precision, and unit-economics CostIdx across training/inference regimes.
          </figcaption>
        </figure>
      </section>

      <section className="mt-[1.45em]">
        <h2 className="text-[14px] font-bold">2. Part B: Code-Switched Multilingual Clinical Triage</h2>
        <p className="mt-1">
          Patients in Vancouver, Toronto, California, and East Africa routinely mix languages and cultural idioms inside a single visit ("chati vich bharipan" + English meds, Quebec French + SI units, Cantonese/Mandarin herbal-drug interactions, Swahili + LMIC district-hospital constraints). Decoupling clinical normalization (extracting idioms, SI units, traditional remedies, and local constraints into a structured schema) from clinical reasoning improves accuracy in 4 of 5 language pairs (Fr–En 83.3% → 91.7%, Pa–En 75.0% → 83.3%, Zh–En 83.3% → 91.7%, Sw–En 66.7% → 75.0%) and lets Flash (85.0%) beat Pro (80.0%) while cutting hallucinations in half.
        </p>
        <figure className="mt-4 border border-[#e5e7eb] p-2">
          <img src="/research/proctrace/fig2_hallucination_reduction.svg" alt="Note contradiction and hallucination rates" className="block w-full" />
          <figcaption className="mt-2 text-[12px] text-muted">
            Fig. 2. Note-contradiction and hallucination rates across Part A and Part B regimes.
          </figcaption>
        </figure>
        <figure className="mt-4 border border-[#e5e7eb] p-2">
          <img src="/research/proctrace/fig3_codeswitch_multilingual.svg" alt="Code-switched multilingual accuracy by language pair" className="block w-full" />
          <figcaption className="mt-2 text-[12px] text-muted">
            Fig. 3. Code-switched clinical triage accuracy across all five language pairs (direct vs. process-grounded normalization).
          </figcaption>
        </figure>
        <p className="mt-3">
          <a href="/research/process-trace-multilingual.pdf" target="_blank" rel="noreferrer" className="visited:text-link">
            Read the full 5-page preprint PDF →
          </a>
        </p>
      </section>
    </main>
  );
}
