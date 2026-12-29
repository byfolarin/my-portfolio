"use client";

import { useSyncExternalStore } from "react";

// Two versions of the home page live side by side. The switch in the
// bottom-right corner picks one; it's remembered, and ?v=1 / ?v=2 opens a
// version directly. Only the home page has a second version for now.

export type Version = 1 | 2;

const KEY = "portfolio-version";
const listeners = new Set<() => void>();

function read(): Version {
  try {
    const param = new URLSearchParams(location.search).get("v");
    if (param === "1" || param === "2") return Number(param) as Version;
    return localStorage.getItem(KEY) === "2" ? 2 : 1;
  } catch {
    return 1;
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setVersion(version: Version) {
  try {
    localStorage.setItem(KEY, String(version));
    const url = new URL(location.href);
    if (url.searchParams.has("v")) {
      url.searchParams.delete("v");
      history.replaceState(history.state, "", url);
    }
  } catch {}
  document.documentElement.dataset.version = String(version);
  listeners.forEach((listener) => listener());
}

export function useVersion(): Version {
  return useSyncExternalStore(subscribe, read, () => 1);
}

// Runs before paint (inlined in the layout) so a reload never flashes the
// other version.
export const VERSION_SCRIPT =
  '(function(){try{if(location.pathname!=="/")return;var p=new URLSearchParams(location.search).get("v");var v=p==="1"||p==="2"?p:localStorage.getItem("portfolio-version")==="2"?"2":"1";document.documentElement.dataset.version=v}catch(e){}})()';
