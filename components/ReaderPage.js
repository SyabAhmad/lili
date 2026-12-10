"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { TYPE_LABEL, ROMAN, WORKS } from "../lib/works";
import CherryTree from "./CherryTree";

/**
 * A poem's own page: cherry tree on the left, the writing on the right
 * in a bordered letter frame. Opened from the collection cards.
 */
export default function ReaderPage({ work, prev, next }) {
  const router = useRouter();
  const poemRef = useRef(null);
  const [kept, setKept] = useState([]);
  const [fontScale, setFontScale] = useState(1);
  const [toastMsg, setToastMsg] = useState("");

  const num = WORKS.findIndex((w) => w.id === work.id);
  const isKept = kept.includes(work.id);

  useEffect(() => {
    try {
      setKept(JSON.parse(localStorage.getItem("lili-kept") || "[]"));
      const saved = parseFloat(localStorage.getItem("lili-fontscale") || "1");
      if (saved >= 0.85 && saved <= 1.4) setFontScale(saved);
    } catch {}
  }, []);

  useEffect(() => {
    if (poemRef.current) poemRef.current.scrollTop = 0;
  }, [work.id]);

  useEffect(() => {
    if (!toastMsg) return;
    const t = setTimeout(() => setToastMsg(""), 2600);
    return () => clearTimeout(t);
  }, [toastMsg]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") router.push(`/read/${next.id}`);
      if (e.key === "ArrowLeft") router.push(`/read/${prev.id}`);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [router, prev.id, next.id]);

  function toggleKept() {
    setKept((prevKept) => {
      const has = prevKept.includes(work.id);
      const nextKept = has
        ? prevKept.filter((x) => x !== work.id)
        : [...prevKept, work.id];
      try { localStorage.setItem("lili-kept", JSON.stringify(nextKept)); } catch {}
      setToastMsg(has ? "Let go of this one." : "Kept, in your collection. \u2665");
      return nextKept;
    });
  }

  function adjustFont(dir) {
    const v = Math.min(1.4, Math.max(0.85, +(fontScale + dir * 0.1).toFixed(2)));
    setFontScale(v);
    try { localStorage.setItem("lili-fontscale", String(v)); } catch {}
  }

  async function copyWork() {
    const text = `${work.title}\n\n${work.body.filter(Boolean).join("\n")}\n\n\u2014 Lili`;
    try {
      await navigator.clipboard.writeText(text);
      setToastMsg("Copied \u2014 carry it with you.");
    } catch {
      setToastMsg("Copying is not available here.");
    }
  }

  return (
    <div className="read-page">
      <header className="read-header">
        <Link href="/#works" className="back-link">
          ← All writing
        </Link>
        <span className="reader-meta">
          No. {ROMAN[num] || num + 1} · {work.year}
        </span>
        <div className="reader-tools">
          <button
            type="button"
            className={`tool-btn${isKept ? " is-kept" : ""}`}
            aria-pressed={isKept}
            onClick={toggleKept}
          >
            {isKept ? "\u2665 Kept" : "\u2661 Keep"}
          </button>
          <button
            type="button"
            className="tool-btn"
            onClick={() => adjustFont(-1)}
            title="Smaller text"
            aria-label="Decrease text size"
          >
            A&#8722;
          </button>
          <button
            type="button"
            className="tool-btn"
            onClick={() => adjustFont(1)}
            title="Larger text"
            aria-label="Increase text size"
          >
            A&#43;
          </button>
          <button type="button" className="tool-btn" onClick={copyWork}>
            Copy
          </button>
        </div>
      </header>

      <main className="read-split">
        <aside className="reader-tree">
          <CherryTree />
        </aside>

        <article className="reader-poem read-poem" ref={poemRef}>
          <p className="reader-type">{TYPE_LABEL[work.type]}</p>
          <h1 className="reader-title" id="readerTitle">{work.title}</h1>

          <div
            className={`reader-body${work.type === "quote" ? " is-quote" : work.type === "story" ? " is-story" : ""}`}
            style={{ fontSize: `${19 * fontScale}px` }}
          >
            {work.type === "poem"
              ? work.body.map((line, i) =>
                  line === "" ? (
                    <div key={i} className="stanza-gap" />
                  ) : (
                    <p key={i}>{line}</p>
                  )
                )
              : work.body.map((para, i) => <p key={i}>{para}</p>)}
          </div>

          {work.note && <p className="reader-note">{work.note}</p>}

          <nav className="reader-nav" aria-label="More writing">
            <Link href={`/read/${prev.id}`} className="btn btn-ghost">
              ← {prev.title}
            </Link>
            <Link href={`/read/${next.id}`} className="btn btn-ghost">
              {next.title} →
            </Link>
          </nav>
        </article>
      </main>

      {toastMsg && (
        <div className="toast" role="status" aria-live="polite">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
