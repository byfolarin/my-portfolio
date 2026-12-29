"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { setVersion, useVersion, type Version } from "./version";

const VERSIONS: { id: Version; label: string }[] = [
  { id: 1, label: "V1" },
  { id: 2, label: "V2" },
];

export default function VersionSwitch() {
  const pathname = usePathname();
  const version = useVersion();
  const home = pathname === "/";

  // The version only applies to the home page; leaving it drops the flag so
  // the nav and the rest come back on other pages.
  useEffect(() => {
    const root = document.documentElement;
    if (home) root.dataset.version = String(version);
    else delete root.dataset.version;
  }, [home, version]);

  if (!home) return null;

  return (
    <div className="version-switch" role="radiogroup" aria-label="Portfolio version">
      {VERSIONS.map((v) => (
        <button
          key={v.id}
          type="button"
          role="radio"
          aria-checked={version === v.id}
          onClick={() => setVersion(v.id)}
        >
          {v.label}
        </button>
      ))}
    </div>
  );
}
