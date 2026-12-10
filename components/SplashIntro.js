"use client";

import { useEffect, useState } from "react";

/** Once-per-visit opening: "Lili's / Notebook" on paper, then it lifts away. */
export default function SplashIntro() {
  const [phase, setPhase] = useState("idle"); // idle | showing | leaving | done

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem("lili-splash") === "1";
    } catch {}
    if (seen || reduce) {
      setPhase("done");
      return;
    }
    try {
      sessionStorage.setItem("lili-splash", "1");
    } catch {}
    setPhase("showing");
    const t1 = setTimeout(() => setPhase("leaving"), 1300);
    const t2 = setTimeout(() => setPhase("done"), 2250);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (phase === "idle" || phase === "done") return null;

  return (
    <div className={`splash${phase === "leaving" ? " is-leaving" : ""}`} aria-hidden="true">
      <div>
        <p className="splash-name">
          <span>Lili&rsquo;s</span>
          <span>Notebook</span>
        </p>
        <span className="splash-line" />
      </div>
    </div>
  );
}
