import Link from "next/link";
import { projects } from "../projects/projects";

// V2's work index, beside the film: one plain list of projects with the year.
// Every row opens that project's case study.

type Row = { label: string; slug: string; year?: string; tag?: string };

const ROWS: Row[] = [
  { label: "Kredete credit & remittance app", slug: "kredete-mobile" },
  { label: "Kredete watchOS app", slug: "kredete-watch" },
  { label: "Prael voice AI app", slug: "kredete-mobile", year: "2026" },
  { label: "KREDO customer CRM", slug: "kredete-mobile", year: "2026" },
  { label: "Kredete operations back office", slug: "kredete-mobile", year: "2026" },
  { label: "Kredete Studio, design ops platform", slug: "kredete-mobile", year: "2026" },
  { label: "Type Studio", slug: "type-studio" },
  { label: "kredete.design website", slug: "kredete-mobile", year: "2026" },
  { label: "Gravv payments dashboard", slug: "gravv" },
  { label: "Gravv business onboarding (KYB)", slug: "gravv" },
  { label: "Gravv card issuing program", slug: "gravv" },
  { label: "Gravv OTC trade desk", slug: "gravv" },
  { label: "Orbit, Gravv's AI assistant", slug: "gravv" },
  { label: "Gravv identity system", slug: "gravv" },
  { label: "Gravv API & SDK documentation", slug: "gravv" },
  { label: "Hinstantt spend management platform", slug: "hinstantt" },
  { label: "Hinstantt corporate card & expense app", slug: "hinstantt", year: "2026", tag: "WIP" },
  { label: "Hinstantt payroll", slug: "hinstantt" },
  { label: "Hinstantt books & accounting", slug: "hinstantt" },
  { label: "Hinstantt travel booking", slug: "hinstantt" },
  { label: "Hint, Hinstantt's AI assistant", slug: "hinstantt" },
  { label: "Blockstale Bitcoin ATM", slug: "blockstale" },
];

// The year a project last ran, from its period ("2018 — 2021", "2024 — Present").
function yearOf(slug: string) {
  const period = projects.find((p) => p.slug === slug)?.period ?? "";
  if (/present/i.test(period)) return "Now";
  return period.match(/\d{4}/g)?.pop() ?? "";
}

export default function WorkIndex() {
  return (
    <nav className="v2-index" aria-label="Selected work">
      <p className="v2-index-label">
        Selected work &amp; projects <span>({String(ROWS.length).padStart(2, "0")})</span>
      </p>
      <ul className="v2-list">
        {ROWS.map((row) => (
          <li key={row.label}>
            <Link href={`/work/${row.slug}`}>
              <span>{row.label}</span>
              {row.tag && <em>{row.tag}</em>}
              <time>{row.year ?? yearOf(row.slug)}</time>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
