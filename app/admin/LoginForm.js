"use client";

import { useActionState } from "react";
import { login } from "./actions";

export default function LoginForm({ configured }) {
  const [state, formAction, pending] = useActionState(login, {});

  return (
    <form action={formAction} className="admin-form">
      <p className="section-eyebrow">A private door</p>
      <h1 className="admin-title">Lili&rsquo;s desk</h1>
      <p className="admin-hint">
        This page is only for the writer. Enter the password to open it.
      </p>
      {!configured && (
        <p className="admin-note">
          Not set up yet: an <code>ADMIN_PASSWORD</code> must be added on the server.
        </p>
      )}
      <div className="admin-field">
        <label className="admin-label" htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="admin-input"
        />
      </div>
      {state?.error && <p className="admin-error" role="alert">{state.error}</p>}
      <button className="btn btn-dark" disabled={pending || !configured}>
        {pending ? "Opening…" : "Open the desk"}
      </button>
    </form>
  );
}
