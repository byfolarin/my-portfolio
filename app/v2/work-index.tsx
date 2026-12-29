import Link from "next/link";
import { projects } from "../projects/projects";

// V2's work index, beside the film: one list of projects, each with what kind
// of work it is (product, dev or brand) and the year. Rows with a case study
// open it.

type Kind = "Product" | "Dev" | "Brand";
type Row = { label: string; kind: Kind; slug?: string; year?: string; tag?: string };

const ROWS: Row[] = [
  { label: "Kredete credit & remittance app", kind: "Product", slug: "kredete-mobile" },
  { label: "Kredete watchOS app", kind: "Product", slug: "kredete-watch" },
  { label: "Type Studio", kind: "Brand", slug: "type-studio" },
  { label: "Gravv payments dashboard", kind: "Product", slug: "gravv" },
  { label: "Gravv identity system", kind: "Brand", slug: "gravv" },
  { label: "Gravv API & SDK documentation", kind: "Dev", slug: "gravv" },
  { label: "Hinstantt spend management platform", kind: "Product", slug: "hinstantt" },
  { label: "Hinstantt corporate card & expense app", kind: "Product", slug: "hinstantt", year: "2026", tag: "WIP" },
  // private: no link until it can be shown
  { label: "Revenue intelligence, analytics workspace", kind: "Product", year: "2026", tag: "Private" },
  { label: "Blockstale Bitcoin ATM", kind: "Product", slug: "blockstale" },
  // next: no case studies yet, so these rows don't link anywhere
  { label: "Cross-border QR pay scanner", kind: "Dev", year: "2027" },
  { label: "Voice banking in Yoruba, Hausa & Igbo", kind: "Dev", year: "2027" },
  { label: "Tap to Pay for market traders", kind: "Dev", year: "2027" },
  { label: "Stablecoin savings vault", kind: "Product", year: "2027" },
  { label: "Family remittance wallet", kind: "Product", year: "2027" },
  { label: "Split bills across currencies", kind: "Product", year: "2027" },
  { label: "Live FX corridor map", kind: "Brand", year: "2027" },
  { label: "Receipt scanner that files expenses", kind: "Dev", year: "2027" },
  { label: "Transfer Live Activities for iOS", kind: "Dev", year: "2027" },
  { label: "Cash agent app for USSD markets", kind: "Product", year: "2027" },
];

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
            {row.tag && <em data-tag={row.tag}>{row.tag}</em>}
            <small>{row.kind}</small>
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
    </nav>
  );
}
