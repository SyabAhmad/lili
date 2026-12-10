"use client";

import { useEffect, useState } from "react";

/** Falling cherry-blossom petals. Randomised after mount (no hydration issues). */
export default function Petals({ count = 24 }) {
  const [petals, setPetals] = useState([]);

  useEffect(() => {
    const rand = (min, max) => min + Math.random() * (max - min);
    setPetals(
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: rand(0, 100),
        size: rand(8, 17),
        duration: rand(9, 19),
        delay: -rand(0, 20),
        drift: rand(-46, 46),
        opacity: rand(0.5, 0.95),
      }))
    );
  }, [count]);

  return (
    <div className="petal-field" aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          className="petal"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size * 0.82}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            "--drift": `${p.drift}px`,
            "--petal-op": p.opacity,
          }}
        />
      ))}
    </div>
  );
}
