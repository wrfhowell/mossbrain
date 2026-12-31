import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import FrontierFigure from "../components/figures/FrontierFigure";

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
    slug: "/research/clinical-value-frontier",
    tag: "April 2026 · ValFrontier-v1 · 270 Trials",
    title: "The Clinical Value Frontier: Breaking the Diagnostic Over-Testing vs. Missed-Anomaly Tradeoff via Active Information Gathering",
    summary: "On 15 matched look-alike clinical pairs (byte-identical Turn-1 intake for benign routine complaints vs. life-threatening anomalies), single-turn models score 0.0% Pairwise Joint Mastery ($239.49/patient routine waste, 17.8% anomaly sensitivity) and parsimonious prompting induces deadly under-testing (6.7% on Flash-Lite). Budgeted 3-turn active clarification cuts routine waste 99.0% ($239.49 → $2.29, p = 0.0001; $0.00 on Pro) while surging anomaly sensitivity to 97.8% (p < 10^-6) and Joint Mastery to 86.7%–100.0%.",
    pdf: "/research/clinical-value-frontier.pdf",
    figure: <FrontierFigure />,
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
