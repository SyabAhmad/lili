"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [night, setNight] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("lili-theme") === "night";
    setNight(saved);
    document.documentElement.classList.toggle("night", saved);
  }, []);

  function toggle() {
    const nextNight = !night;
    setNight(nextNight);
    document.documentElement.classList.toggle("night", nextNight);
    try { localStorage.setItem("lili-theme", nextNight ? "night" : "day"); } catch {}
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label="Toggle night reading mode"
      aria-pressed={night}
    >
      <span className="theme-dot" aria-hidden="true" />
      {night ? "Day" : "Night"}
    </button>
  );
}
