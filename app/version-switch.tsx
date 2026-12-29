"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { setVersion, useVersion, versionKey, VERSIONS as IDS } from "./version";

const VERSIONS = IDS.map((id) => ({ id, label: `V${id}` }));

export default function VersionSwitch() {
  const pathname = usePathname();
  const version = useVersion();
  const key = versionKey(pathname);

  // The version applies to the home page and the project pages; anywhere
  // else the flags are dropped so the nav and the rest come back.
  useEffect(() => {
    const root = document.documentElement;
    delete root.dataset.version;
    delete root.dataset.case;
    if (key) root.dataset[key] = String(version);
  }, [key, version]);

  if (!key) return null;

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
