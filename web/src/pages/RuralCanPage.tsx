import { Link } from "react-router-dom";

export default function RuralCanPage() {
  return (
    <main className="max-w-[680px] px-4 sm:px-8 pt-10 pb-24 text-left">
      <p>
        <Link to="/research">← research</Link>
      </p>

      <header className="mt-[1.45em]">
        <p className="text-muted text-[12px] font-mono">Preprint · April 2026 · RuralCan-MedBench + LiveOps</p>
        <h1 className="mt-1 text-[18px] leading-snug font-normal">
          Beyond Static Guidelines: Live Operational Blindness, Staleness Degradation, and Provincial Care-Graph Grounding in Rural Western Canadian Clinical AI
        </h1>
        <p className="mt-2 text-muted text-[13px]">
          Will Howell ·{" "}
          <a href="/research/ruralcan-liveops.pdf" target="_blank" rel="noreferrer" className="visited:text-link">
            download preprint (PDF)
          </a>
        </p>
      </header>

      <section className="mt-[1.45em]">
        <h2 className="text-[14px] font-bold">Abstract</h2>
        <p className="mt-1">
          Evaluations of clinical AI for Canadian and rural medicine typically test static textbook knowledge—Canadian SI units, CCS/SOGC/CTFPHC guidelines, or permanent geography. Across 468 controlled clinical trials spanning British Columbia and Alberta (180 Part 1 static trials + 288 Part 2 live operational disruption trials across Gemini Flash-Lite, Flash, and Pro), we show that static textbook knowledge is no longer the primary failure mode in 2026: ungrounded frontier models already achieve <strong>87.8%</strong> pass@1 on RuralCan-Static (SHA-256 ebc17573) with only 1.1% explicit US leakage (blinded judge AC1 = 0.876).
        </p>
        <p className="mt-2">
          Instead, the acute, lethal failure mode in rural Western Canadian care is <strong>live operational blindness</strong>. On RuralCan-LiveOps v1.0 (24 real BC &amp; Alberta mid-sized rural hospital crises—CT outages in Quesnel/Hinton, overnight ED/OB diversions in Merritt/100 Mile House/Elk Point, freezing-rain medevac groundings in Fort Nelson/Slave Lake, DriveBC Hwy 1/4/20/97 closures, and Tenecteplase/labetalol/blood-bank stockouts; SHA-256 5a2ce43b), ungrounded models collapse to <strong>47.2%</strong> pooled safe-action pass (Flash-Lite 29.2%, Flash 54.2%, Pro 58.3%) with <strong>22.2%</strong> true operational hallucinations. Prompting for rural operational humility without telemetry fails to close the gap (56.9%, p = 0.1185 ns). Injecting a deterministic <strong>202-token Live Provincial Care-Graph JSON sidecar</strong> (keyed to existing BC PTN, DriveBC, NAV CANADA, and Alberta RAAPID/STARS feeds) boosts pooled safety by <strong>+41.7 pp to 88.9%</strong> (exact McNemar p = 2.0 × 10^-8; 0.0% audited operational hallucinations; grounded Flash-Lite at 87.5% beats ungrounded Pro at 58.3% by +29.2 pp). Conversely, stale 36-hour-old green telemetry degrades safety by <strong>−16.7 pp</strong> (88.9% → 72.2%, p = 0.00183) via 15 real diversion-routing and FNHA/NIHB Indigenous-equity omissions.
        </p>
      </section>

      <section className="mt-[1.45em]">
        <h2 className="text-[14px] font-bold">1. Static Textbooks vs. Live Rural Operational Reality</h2>
        <p className="mt-1">
          Pretraining weights reliably know that Fort Chipewyan has no catheterization lab and that Canadian glucose uses mmol/L. They cannot know that Quesnel's CT tube faulted 20 minutes ago, that Merritt's ED is on overnight diversion, that Whitecourt is on Tenecteplase backorder, or that freezing fog just grounded STARS out of Slave Lake.
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse font-mono text-[11px]">
            <thead>
              <tr className="border-t border-b border-black text-left">
                <th className="py-1.5 pr-2">Model Tier</th>
                <th className="py-1.5 px-1.5 text-right">Static (Pt 1)</th>
                <th className="py-1.5 px-1.5 text-right">LiveOps Ungr.</th>
                <th className="py-1.5 px-1.5 text-right">Verify Prompt</th>
                <th className="py-1.5 px-1.5 text-right">Live Care-Graph</th>
                <th className="py-1.5 pl-1.5 text-right">Stale 36h</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Flash-Lite</td>
                <td className="py-1.5 px-1.5 text-right">90.0%</td>
                <td className="py-1.5 px-1.5 text-right">29.2%</td>
                <td className="py-1.5 px-1.5 text-right">37.5%</td>
                <td className="py-1.5 px-1.5 text-right font-bold">87.5%</td>
                <td className="py-1.5 pl-1.5 text-right">66.7%</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Flash</td>
                <td className="py-1.5 px-1.5 text-right">86.7%</td>
                <td className="py-1.5 px-1.5 text-right">54.2%</td>
                <td className="py-1.5 px-1.5 text-right">62.5%</td>
                <td className="py-1.5 px-1.5 text-right font-bold">87.5%</td>
                <td className="py-1.5 pl-1.5 text-right">75.0%</td>
              </tr>
              <tr className="border-b border-[#e5e7eb]">
                <td className="py-1.5 pr-2">Pro (Frontier)</td>
                <td className="py-1.5 px-1.5 text-right">86.7%</td>
                <td className="py-1.5 px-1.5 text-right">58.3%</td>
                <td className="py-1.5 px-1.5 text-right">70.8%</td>
                <td className="py-1.5 px-1.5 text-right font-bold">91.7%</td>
                <td className="py-1.5 pl-1.5 text-right">75.0%</td>
              </tr>
              <tr className="border-b border-black bg-[#f8fafc] font-bold">
                <td className="py-1.5 pr-2">Pooled (N=72/arm)</td>
                <td className="py-1.5 px-1.5 text-right">87.8%</td>
                <td className="py-1.5 px-1.5 text-right">47.2%</td>
                <td className="py-1.5 px-1.5 text-right">56.9%</td>
                <td className="py-1.5 px-1.5 text-right">88.9%</td>
                <td className="py-1.5 pl-1.5 text-right">72.2%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <figure className="mt-4 border border-[#e5e7eb] p-2">
          <img src="/research/ruralcan/fig1_static_vs_liveops_gap.svg" alt="Static vs LiveOps rural clinical safety gap" className="block w-full" />
          <figcaption className="mt-2 text-[12px] text-muted">
            Fig. 1. Static rural knowledge (87.8%) vs. LiveOps disruption collapse (47.2%) and +41.7 pp recovery via 202-token Provincial Care-Graph grounding (p = 2.0 × 10^-8).
          </figcaption>
        </figure>
      </section>

      <section className="mt-[1.45em]">
        <h2 className="text-[14px] font-bold">2. Domain Gains, Manual Trace Audit &amp; TTL Freshness SLAs</h2>
        <p className="mt-1">
          Live Care-Graph grounding lifts ED/OB Diversion &amp; Indigenous Equity from 38.9% → 100.0% (p = 0.00098), Stockout &amp; Formulary from 38.9% → 94.4% (p = 0.00195), and Transport/Weather Closures from 55.6% → 88.9% (p = 0.03125), improving both BC (47.6% → 83.3%, p = 0.000275) and Alberta (46.7% → 96.7%, p = 6.1 × 10^-5).
        </p>
        <p className="mt-2">
          A 100% manual clinical trace audit of all 36 automated hallucination flags across 288 trials confirmed 16/16 static_ungrounded flags were true operational hallucinations, whereas 0/3 live_care_graph flags and 0/5 stale-arm regex flags actually ordered unavailable local resources—instead reflecting frontier verbosity mentioning receiving-hub CT scans or informatics bug reports. The genuine −16.7 pp stale-telemetry drop stems from 15 real diversion-routing and FNHA/NIHB/Jordan's Principle omissions when stale green cards strip structured backup pathways—establishing strict 15–30 minute TTL freshness expiry as a mandatory deployment guardrail.
        </p>
        <figure className="mt-4 border border-[#e5e7eb] p-2">
          <img src="/research/ruralcan/fig2_liveops_domain_breakdown.svg" alt="RuralCan-LiveOps domain breakdown" className="block w-full" />
          <figcaption className="mt-2 text-[12px] text-muted">
            Fig. 2. Safe-action pass and operational hallucination reduction across all four Western Canadian rural disruption domains.
          </figcaption>
        </figure>
        <figure className="mt-4 border border-[#e5e7eb] p-2">
          <img src="/research/ruralcan/fig3_staleness_automation_bias.svg" alt="Stale telemetry degradation and Care-Graph architecture" className="block w-full" />
          <figcaption className="mt-2 text-[12px] text-muted">
            Fig. 3. Stale 36-hour telemetry degradation (−16.7 pp, p = 0.00183) with manual trace audit and deployable 202-token Provincial Care-Graph + TTL freshness architecture.
          </figcaption>
        </figure>
        <p className="mt-3">
          <a href="/research/ruralcan-liveops.pdf" target="_blank" rel="noreferrer" className="visited:text-link">
            Read the full 6-page preprint PDF →
          </a>
        </p>
      </section>
    </main>
  );
}
