"use client";

import { useEffect, useState } from "react";
import { useVersion } from "../version";
import Film from "./film";
import WorkIndex, { type Point } from "./work-index";

// V2 home: one screen, no scrolling. A thin header, the moving picture with
// the work index beside it, then four columns — a title, three paragraphs.

function useDohaTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Qatar",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function HomeV2() {
  const version = useVersion();
  const time = useDohaTime();
  // V6: the row being pointed at grades the film and is named in its corner
  const [point, setPoint] = useState<Point | null>(null);
  const [shown, setShown] = useState<Point | null>(null);
  const live = version === 6;
  const pointAt = (p: Point | null) => {
    setPoint(p);
    if (p) setShown(p);
  };

  return (
    <div className="v2" data-variant={version} aria-hidden={version === 1}>
      <header className="v2-head">
        <span>01</span>
        <p>
          Folarin Folarin
          <br />
          Multidisciplinary designer
        </p>
        <span className="v2-time">
          Doha <time>{time || "00:00"}</time>
        </span>
      </header>

      <div className="v2-main">
        <figure className="v2-hero">
          <Film playing={version !== 1} grade={live && point ? point.tint : undefined} />
          {live && (
            <figcaption className="v2-caption" data-on={point ? true : undefined} aria-hidden>
              <span>{shown?.label}</span>
              <span>{shown?.note}</span>
            </figcaption>
          )}
        </figure>
        <WorkIndex onPoint={live ? pointAt : undefined} />
      </div>

      <section className="v2-cols">
        <h1>
          Director of Design, Kredete
          <br />
          Design Engineer
        </h1>
        <p>
          I lead design at Kredete, across Kredete Mobile, Gravv, Hinstantt and
          Prael. Apps and platforms that move money across borders, issue
          cards, pay teams and settle in stablecoins.
        </p>
        <p>
          I care about type that sits right, numbers you can read at a glance,
          and screens that feel considered rather than assembled. Most of the
          work is deciding what to leave out.
        </p>
        <p>
          I start from real products and real data, then think around them,
          from the first sketch to the system underneath to the shipped detail.
          Based in Doha. Reach me at hello@folarin.design.
        </p>
      </section>
    </div>
  );
}
