"use client";

import { useRef, useState } from "react";

export default function CarryLine({ lines }) {
  const [idx, setIdx] = useState(0);
  const last = useRef(0);

  if (!lines || lines.length === 0) return null;

  function giveAnother() {
    if (lines.length < 2) return;
    let i;
    do {
      i = Math.floor(Math.random() * lines.length);
    } while (i === last.current);
    last.current = i;
    setIdx(i);
  }

  return (
    <>
      <blockquote>
        <p key={idx} className="swap">{lines[idx]}</p>
        <cite>— Lili</cite>
      </blockquote>
      <button type="button" className="btn btn-ghost" onClick={giveAnother}>
        Give me another line
      </button>
    </>
  );
}
