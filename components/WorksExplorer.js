"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { TYPE_LABEL, ROMAN } from "../lib/labels";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "poem", label: "Poems" },
  { key: "quote", label: "Quotes" },
  { key: "story", label: "Stories & Novels" },
  { key: "fav", label: "Kept by you" },
];

export default function WorksExplorer({ works }) {
  const router = useRouter();
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [kept, setKept] = useState([]);
  const [toastMsg, setToastMsg] = useState("");

  useEffect(() => {
    try {
      setKept(JSON.parse(localStorage.getItem("lili-kept") || "[]"));
    } catch {}
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const t = setTimeout(() => setToastMsg(""), 2600);
    return () => clearTimeout(t);
  }, [toastMsg]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return works.filter((w) => {
      const ok =
        filter === "all" ? true :
        filter === "fav" ? kept.includes(w.id) :
        w.type === filter;
      if (!ok) return false;
      if (!q) return true;
      return `${w.title} ${w.excerpt} ${w.body.join(" ")}`.toLowerCase().includes(q);
    });
  }, [filter, query, kept, works]);

  function toggleKept(id) {
    setKept((prevKept) => {
      const has = prevKept.includes(id);
      const nextKept = has ? prevKept.filter((x) => x !== id) : [...prevKept, id];
      try { localStorage.setItem("lili-kept", JSON.stringify(nextKept)); } catch {}
      setToastMsg(has ? "Let go of this one." : "Kept, in your collection. \u2665");
      return nextKept;
    });
  }

  return (
    <>
      <div className="toolbar">
        <div className="filters" role="tablist" aria-label="Filter writing">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              className={`filter${filter === f.key ? " is-active" : ""}`}
              onClick={() => setFilter(f.key)}
              aria-pressed={filter === f.key}
            >
              {f.label}
            </button>
          ))}
        </div>
        <label className="search">
          <span className="sr-only">Search titles and words</span>
          <input
            type="search"
            placeholder="Search a word, a title…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
          />
        </label>
      </div>

      <p className="works-count" aria-live="polite">
        {visible.length} {visible.length === 1 ? "piece" : "pieces"} of writing
      </p>

      <div className="works-grid">
        {visible.map((w) => {
          const num = works.indexOf(w);
          const fav = kept.includes(w.id);
          return (
            <article
              key={w.id}
              className="work-card"
              tabIndex={0}
              role="button"
              aria-label={`Read: ${w.title}`}
              onClick={() => router.push(`/read/${w.id}`)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  router.push(`/read/${w.id}`);
                }
              }}
            >
              <button
                type="button"
                className={`card-fav${fav ? " is-kept" : ""}`}
                title="Keep this piece"
                aria-label={fav ? `Remove ${w.title} from kept` : `Keep ${w.title}`}
                aria-pressed={fav}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleKept(w.id);
                }}
              >
                {fav ? "\u2665" : "\u2661"}
              </button>
              <span className="card-top">
                <span className="card-no">No. {ROMAN[num] || num + 1}</span>
                <span className="card-type">{TYPE_LABEL[w.type]}</span>
              </span>
              <h3 className="card-title">{w.title}</h3>
              <p className="card-excerpt">{w.excerpt}</p>
              <span className="card-foot">
                <span className="card-year">{w.year}</span>
                <span className="card-read">Read in full &rarr;</span>
              </span>
            </article>
          );
        })}
      </div>

      {visible.length === 0 && (
        <p className="empty-state">
          Nothing found on this page yet.<br />
          <em>Try another word — poetry is patient.</em>
        </p>
      )}

      {toastMsg && (
        <div className="toast" role="status" aria-live="polite">
          {toastMsg}
        </div>
      )}
    </>
  );
}
