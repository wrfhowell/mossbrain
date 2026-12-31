import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import RuralOpsFigure from "../components/figures/RuralOpsFigure";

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
    slug: "/research/ruralcan-liveops",
    tag: "April 2026 · RuralCan-MedBench + LiveOps · 468 Trials",
    title: "Beyond Static Guidelines: Live Operational Blindness, Staleness Degradation, and Provincial Care-Graph Grounding in Rural Western Canadian Clinical AI",
    summary: "Frontier models already score 87.8% on static Canadian rural guidelines/SI units (1.1% US leakage), yet collapse to 47.2% safe-action pass (22.2% operational hallucinations) during live BC & Alberta hospital disruptions (CT outages, overnight ED/OB diversions, freezing-rain medevac ceilings, Hwy 1/4/20/97 closures, drug stockouts). Prompting alone fails (56.9%, p = 0.119). A deployable 202-token Live Provincial Care-Graph JSON sidecar jumps safety +41.7 pp to 88.9% (p = 2.0 × 10^-8; 0.0% audited hallucinations), while stale 36h telemetry degrades safety −16.7 pp (p = 0.00183).",
    pdf: "/research/ruralcan-liveops.pdf",
    figure: <RuralOpsFigure />,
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
