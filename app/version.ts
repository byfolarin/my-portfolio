"use client";

import { useSyncExternalStore } from "react";

// Two versions of the home page live side by side. The switch in the
// bottom-right corner picks one; it's remembered, and ?v=1 / ?v=2 opens a
// version directly. The home page and the project pages have a second
// version; on the home page the choice sits on <html data-version>, on a
// project page on <html data-case>, so each page's CSS picks its own.

export type Version = 1 | 2 | 3 | 4 | 5 | 6;
export const VERSIONS: Version[] = [1, 2, 3, 4, 5, 6];

const KEY = "portfolio-version";
const listeners = new Set<() => void>();

function read(): Version {
  try {
    const param = new URLSearchParams(location.search).get("v");
    if (param && /^[1-6]$/.test(param)) return Number(param) as Version;
    const saved = localStorage.getItem(KEY) ?? "";
    return /^[1-6]$/.test(saved) ? (Number(saved) as Version) : 1;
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
  const key = versionKey(location.pathname);
  if (key) document.documentElement.dataset[key] = String(version);
  listeners.forEach((listener) => listener());
}

export function useVersion(): Version {
  return useSyncExternalStore(subscribe, read, () => 1);
}

// Runs before paint (inlined in the layout) so a reload never flashes the
// other version.
export const VERSION_SCRIPT =
  '(function(){try{var a=location.pathname,k=a==="/"?"version":a.indexOf("/work/")===0?"case":"";if(!k)return;var p=new URLSearchParams(location.search).get("v");var s=localStorage.getItem("portfolio-version")||"",v=/^[1-6]$/.test(p||"")?p:/^[1-6]$/.test(s)?s:"1";document.documentElement.dataset[k]=v}catch(e){}})()';

// Which flag a page carries: the home page, a project page, or neither.
export function versionKey(pathname: string): "version" | "case" | null {
  if (pathname === "/") return "version";
  if (pathname.startsWith("/work/")) return "case";
  return null;
}
