"use client";

import { useRef, useState } from "react";
import { CARRY_LINES } from "../lib/works";

export default function CarryLine() {
  const [idx, setIdx] = useState(0);
  const last = useRef(0);

  function giveAnother() {
    let i;
    do {
      i = Math.floor(Math.random() * CARRY_LINES.length);
    } while (i === last.current);
    last.current = i;
    setIdx(i);
  }

  return (
    <>
      <blockquote>
        <p key={idx} className="swap">{CARRY_LINES[idx]}</p>
        <cite>— Lili</cite>
      </blockquote>
      <button type="button" className="btn btn-ghost" onClick={giveAnother}>
        Give me another line
      </button>
    </>
  );
}
