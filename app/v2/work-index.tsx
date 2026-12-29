import Link from "next/link";
import { projects } from "../projects/projects";

// V2's work index, beside the film: one plain list of projects with the year.
// Every row opens that project's case study.

type Row = { label: string; slug?: string; year?: string; tag?: string };

const ROWS: Row[] = [
  { label: "Kredete credit & remittance app", slug: "kredete-mobile" },
  { label: "Kredete watchOS app", slug: "kredete-watch" },
  { label: "Type Studio", slug: "type-studio" },
  { label: "Gravv payments dashboard", slug: "gravv" },
  { label: "Gravv identity system", slug: "gravv" },
  { label: "Gravv API & SDK documentation", slug: "gravv" },
  { label: "Hinstantt spend management platform", slug: "hinstantt" },
  { label: "Hinstantt corporate card & expense app", slug: "hinstantt", year: "2026", tag: "WIP" },
  { label: "Blockstale Bitcoin ATM", slug: "blockstale" },
];

// Ideas I'd build next. No case studies yet, so the rows don't link anywhere.
const CONCEPTS: Row[] = [
  { label: "Cross-border QR pay scanner" },
  { label: "Voice banking in Yoruba, Hausa & Igbo" },
  { label: "Tap to Pay for market traders" },
  { label: "Stablecoin savings vault" },
  { label: "Family remittance wallet" },
  { label: "Split bills across currencies" },
  { label: "Live FX corridor map" },
  { label: "Receipt scanner that files expenses" },
  { label: "Transfer Live Activities for iOS" },
  { label: "Cash agent app for USSD markets" },
].map((row) => ({ ...row, year: "2027" }));


// The year a project last ran, from its period ("2018 — 2021", "2024 — Present").
function yearOf(slug?: string) {
  if (!slug) return "";
  const period = projects.find((p) => p.slug === slug)?.period ?? "";
  if (/present/i.test(period)) return "Now";
  return period.match(/\d{4}/g)?.pop() ?? "";
}

function List({ rows }: { rows: Row[] }) {
  return (
    <ul className="v2-list" style={{ flexGrow: rows.length }}>
      {rows.map((row) => {
        const inner = (
          <>
            <span>{row.label}</span>
            {row.tag && <em>{row.tag}</em>}
            <time>{row.year ?? yearOf(row.slug)}</time>
          </>
        );
        return (
          <li key={row.label}>
            {row.slug ? <Link href={`/work/${row.slug}`}>{inner}</Link> : <div>{inner}</div>}
          </li>
        );
      })}
    </ul>
  );
}

export default function WorkIndex() {
  return (
    <nav className="v2-index" aria-label="Selected work">
      <p className="v2-index-label">Selected work &amp; projects</p>
      <List rows={ROWS} />
      <p className="v2-index-label">
        Concepts <span>for 2027</span>
      </p>
      <List rows={CONCEPTS} />
    </nav>
  );
}
