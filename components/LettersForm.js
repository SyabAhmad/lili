"use client";

import { useState } from "react";

export default function LettersForm() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  function onSubmit(e) {
    e.preventDefault();
    setMsg(
      `Welcome, dear reader. The next letter will find ${email.trim()} \u2014 quietly, and in good time.`
    );
    setEmail("");
  }

  return (
    <>
      <form className="letter-form" onSubmit={onSubmit}>
        <label className="sr-only" htmlFor="letterEmail">Email address</label>
        <input
          id="letterEmail"
          type="email"
          required
          placeholder="Your email address"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button className="btn btn-dark" type="submit">Join the letters</button>
      </form>
      <p className="letter-msg" aria-live="polite">{msg}</p>
    </>
  );
}
