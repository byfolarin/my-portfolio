import Link from "next/link";
import { projects } from "../projects/projects";

// V2's work index, beside the film: one plain list of projects with the year.
// Every row opens that project's case study.

type Row = { label: string; slug: string; year?: string; tag?: string };

const ROWS: Row[] = [
  { label: "Kredete Mobile", slug: "kredete-mobile" },
  { label: "Kredete for Apple Watch", slug: "kredete-watch" },
  { label: "Type Studio", slug: "type-studio" },
  { label: "Gravv dashboard", slug: "gravv" },
  { label: "Gravv brand identity", slug: "gravv" },
  { label: "Gravv developer docs", slug: "gravv" },
  { label: "Hinstantt web platform", slug: "hinstantt" },
  { label: "HDS design system", slug: "hinstantt" },
  { label: "Hinstantt mobile app", slug: "hinstantt", year: "2026", tag: "WIP" },
  { label: "Blockstale Bitcoin ATM", slug: "blockstale" },
  { label: "Selah church app", slug: "selah" },
  { label: "Selah admin dashboard", slug: "selah" },
  { label: "Selah website", slug: "selah" },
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
      <p className="v2-index-label">Selected work &amp; projects</p>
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
