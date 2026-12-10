"use client";

import { useActionState } from "react";
import { addWork } from "./actions";

export default function PublishForm({ canPublish }) {
  const [state, formAction, pending] = useActionState(addWork, {});

  return (
    <form action={formAction} className="admin-form" key={state?.ok ? state.id : "form"}>
      <p className="section-eyebrow">The desk</p>
      <h1 className="admin-title">A new page, Lili</h1>
      <p className="admin-hint">
        Write it here, publish it, and it appears on the site in about a minute.
      </p>
      {!canPublish && (
        <p className="admin-note">
          Publishing is not connected yet: a <code>GITHUB_TOKEN</code> must be added on the server.
        </p>
      )}

      <div className="admin-row">
        <div className="admin-field">
          <label className="admin-label" htmlFor="title">Title</label>
          <input id="title" name="title" className="admin-input" required maxLength={120} />
        </div>
        <div className="admin-field">
          <label className="admin-label" htmlFor="type">Kind</label>
          <select id="type" name="type" className="admin-input" defaultValue="poem">
            <option value="poem">Poem</option>
            <option value="quote">Quote</option>
            <option value="story">Story / novel excerpt</option>
          </select>
        </div>
      </div>

      <div className="admin-field">
        <label className="admin-label" htmlFor="body">The writing</label>
        <textarea
          id="body"
          name="body"
          className="admin-input"
          rows={12}
          required
          placeholder={"One line per verse.\n\nLeave an empty line between stanzas."}
        />
      </div>

      <div className="admin-field">
        <label className="admin-label" htmlFor="note">A note (optional)</label>
        <input id="note" name="note" className="admin-input" maxLength={400} placeholder="Where it came from, or who it is for…" />
      </div>

      {state?.error && <p className="admin-error" role="alert">{state.error}</p>}
      {state?.ok && (
        <p className="admin-success">
          ✓ {state.message} <a href="/">See the site</a>
        </p>
      )}

      <button className="btn btn-dark" disabled={pending || !canPublish}>
        {pending ? "Saving…" : "Publish"}
      </button>
    </form>
  );
}
