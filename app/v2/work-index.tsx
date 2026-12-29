"use client";

import { useState } from "react";
import Link from "next/link";
import { projects } from "../projects/projects";

// V2's work index, beside the film: one list of projects with the year, and a
// quiet filter in the header for the kind of work (product, dev, brand). Rows
// with a case study open it. Everything made at Kredete (Kredete, Gravv,
// Hinstantt) is marked Private and doesn't open.

type Kind = "Product" | "Dev" | "Brand";
type Row = { label: string; kind: Kind; slug?: string; year?: string; tag?: string };

export const ROWS: Row[] = [
  { label: "Kredete credit & remittance app", kind: "Product", slug: "kredete-mobile", tag: "Private" },
  { label: "Kredete watchOS app", kind: "Product", slug: "kredete-watch", tag: "Private" },
  { label: "Type Studio", kind: "Brand", slug: "type-studio" },
  { label: "Gravv payments dashboard", kind: "Product", slug: "gravv", tag: "Private" },
  { label: "Gravv identity system", kind: "Brand", slug: "gravv", tag: "Private" },
  { label: "Gravv API & SDK documentation", kind: "Dev", slug: "gravv", tag: "Private" },
  { label: "Hinstantt spend management platform", kind: "Product", slug: "hinstantt", tag: "Private" },
  { label: "Hinstantt corporate card & expense app", kind: "Product", slug: "hinstantt", year: "2026", tag: "Private" },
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

const opens = (row: Row) => Boolean(row.slug) && row.tag !== "Private";

// The case studies V2 lets people open, in list order (for Previous / Next).
export const OPEN_SLUGS = [...new Set(ROWS.filter(opens).map((r) => r.slug!))];

// The year a project last ran, from its period ("2018 — 2021", "2024 — Present").
function yearOf(slug?: string) {
  if (!slug) return "";
  const period = projects.find((p) => p.slug === slug)?.period ?? "";
  if (/present/i.test(period)) return "Now";
  return period.match(/\d{4}/g)?.pop() ?? "";
}

// What the film shows while a row is pointed at (V6): the project's own
// colour, or none (black and white) for work that isn't built or can't be shown.
export type Point = { label: string; note: string; tint: string | null };

function pointOf(row: Row): Point {
  const project = row.slug ? projects.find((p) => p.slug === row.slug) : undefined;
  const year = row.year ?? yearOf(row.slug);
  if (!project) {
    const note = row.tag === "Private" ? `Private · ${year}` : `Not built yet · ${year}`;
    return { label: row.label, note, tint: null };
  }
  return { label: row.label, note: row.tag ? `${row.tag} · ${year}` : year, tint: project.tint };
}

function List({ rows, onPoint }: { rows: Row[]; onPoint?: (p: Point | null) => void }) {
  return (
    <ul
      className="v2-list"
      style={{ flexGrow: rows.length }}
      onMouseLeave={() => onPoint?.(null)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) onPoint?.(null);
      }}
    >
      {rows.map((row) => {
        const inner = (
          <>
            <span>{row.label}</span>
            {row.tag && <em data-tag={row.tag}>{row.tag}</em>}
            <time>{row.year ?? yearOf(row.slug)}</time>
          </>
        );
        return (
          <li
            key={row.label}
            onMouseEnter={() => onPoint?.(pointOf(row))}
            onFocus={() => onPoint?.(pointOf(row))}
          >
            {opens(row) ? <Link href={`/work/${row.slug}`}>{inner}</Link> : <div>{inner}</div>}
          </li>
        );
      })}
    </ul>
  );
}

const KINDS: (Kind | "All")[] = ["All", "Product", "Dev", "Brand"];

export default function WorkIndex({ onPoint }: { onPoint?: (p: Point | null) => void }) {
  const [kind, setKind] = useState<Kind | "All">("All");
  const rows = kind === "All" ? ROWS : ROWS.filter((r) => r.kind === kind);

  return (
    <nav className="v2-index" aria-label="Selected work">
      <div className="v2-index-head">
        <p className="v2-index-label">Selected work &amp; projects</p>
        <div className="v2-kinds" role="radiogroup" aria-label="Kind of work">
          {KINDS.map((k) => (
            <button
              key={k}
              type="button"
              role="radio"
              aria-checked={kind === k}
              onClick={() => setKind(k)}
            >
              {k}
            </button>
          ))}
        </div>
      </div>
      <List rows={rows} onPoint={onPoint} />
    </nav>
  );
}
