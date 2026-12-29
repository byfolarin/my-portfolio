import Link from "next/link";
import { projects } from "../projects/projects";

// V2's work index, beside the film: each company's name and one line, its
// projects listed next to it with the year. Every row
// opens that project's case study.

type Row = { label: string; slug: string; year?: string; tag?: string };
type Group = { name: string; line: string; slug: string; rows: Row[] };

const GROUPS: Group[] = [
  {
    name: "Kredete",
    line: "Credit and money across borders.",
    slug: "kredete-mobile",
    rows: [
      { label: "Kredete Mobile", slug: "kredete-mobile" },
      { label: "Kredete for Apple Watch", slug: "kredete-watch" },
      { label: "Type Studio", slug: "type-studio" },
    ],
  },
  {
    name: "Gravv",
    line: "Stablecoin payments for businesses.",
    slug: "gravv",
    rows: [
      { label: "Dashboard redesign", slug: "gravv" },
      { label: "Brand identity", slug: "gravv" },
      { label: "Developer docs", slug: "gravv" },
    ],
  },
  {
    name: "Hinstantt",
    line: "Spend management for finance teams.",
    slug: "hinstantt",
    rows: [
      { label: "Web platform", slug: "hinstantt" },
      { label: "HDS design system", slug: "hinstantt" },
      { label: "Mobile app", slug: "hinstantt", year: "2026", tag: "WIP" },
    ],
  },
  {
    name: "Selah",
    line: "A calm church app for scripture and community.",
    slug: "selah",
    rows: [
      { label: "Church app", slug: "selah" },
      { label: "Admin dashboard", slug: "selah" },
      { label: "Website", slug: "selah" },
    ],
  },
  {
    name: "Blockstale",
    line: "West Africa's first Bitcoin ATM.",
    slug: "blockstale",
    rows: [
      { label: "Bitcoin ATM kiosk", slug: "blockstale" },
      { label: "Language selection", slug: "blockstale" },
    ],
  },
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
      {GROUPS.map((g) => (
        <div className="v2-group" key={g.name}>
          <Link href={`/work/${g.slug}`} className="v2-card">
            <span className="v2-card-text">
              <strong>{g.name}</strong>
              {g.line}
            </span>
          </Link>
          <ul>
            {g.rows.map((row) => (
              <li key={row.label}>
                <Link href={`/work/${row.slug}`}>
                  <span>{row.label}</span>
                  {row.tag && <em>{row.tag}</em>}
                  <time>{row.year ?? yearOf(row.slug)}</time>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
