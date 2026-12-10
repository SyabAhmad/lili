"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_COOKIE,
  COOKIE_OPTIONS,
  isValidToken,
  makeToken,
  safeEqual,
} from "../../lib/admin-auth";
import { getAllWorks } from "../../lib/works";

/* Small in-memory speed bump against password guessing. */
const attempts = new Map();
function allowed(ip) {
  const now = Date.now();
  const rec = attempts.get(ip);
  if (!rec || now > rec.resetAt) {
    attempts.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 });
    return true;
  }
  rec.count += 1;
  return rec.count <= 10;
}

export async function login(prevState, formData) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) {
    return { error: "Not set up yet — ADMIN_PASSWORD must be added on the server." };
  }
  const password = String(formData.get("password") || "");
  if (!password) return { error: "The password, please." };

  const h = await headers();
  const ip = (h.get("x-forwarded-for") || "").split(",")[0].trim() || "local";
  if (!allowed(ip)) return { error: "Too many tries. Rest a minute, then try again." };

  if (!safeEqual(password, expected)) {
    return { error: "Not quite. Try the password Lili writes with." };
  }

  const c = await cookies();
  c.set(ADMIN_COOKIE, makeToken(), COOKIE_OPTIONS);
  redirect("/admin");
}

export async function logout() {
  const c = await cookies();
  c.delete(ADMIN_COOKIE);
  redirect("/admin");
}

export async function addWork(prevState, formData) {
  const c = await cookies();
  if (!isValidToken(c.get(ADMIN_COOKIE)?.value)) {
    return { error: "Your session ended. Please sign in again." };
  }

  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPO || "SyabAhmad/lili";
  const branch = process.env.GITHUB_BRANCH || "main";
  if (!token) {
    return { error: "Publishing is not configured yet: GITHUB_TOKEN is missing." };
  }

  const title = String(formData.get("title") || "").trim().slice(0, 120);
  const type = String(formData.get("type") || "poem");
  const note = String(formData.get("note") || "").trim().slice(0, 400);
  const raw = String(formData.get("body") || "").replace(/\r\n/g, "\n").trim();

  if (!title) return { error: "Give it a title first." };
  if (!["poem", "quote", "story"].includes(type)) return { error: "Choose poem, quote or story." };
  if (!raw) return { error: "The page is empty — write something first." };
  if (raw.length > 20000) return { error: "This one is too long for the page (20,000 characters max)." };

  const body = raw.split("\n").map((line) => line.replace(/\s+$/, ""));
  const firstLines = body.filter(Boolean);
  const excerpt =
    type === "poem"
      ? firstLines.slice(0, 2).join("\n") + (firstLines.length > 2 ? "\u2026" : "")
      : type === "quote"
        ? firstLines[0]
        : (firstLines[0] || "").slice(0, 110) + ((firstLines[0] || "").length > 110 ? "\u2026" : "");

  const work = {
    title,
    type,
    year: String(new Date().getFullYear()),
    publishedAt: new Date().toISOString(),
    note,
    excerpt,
    body,
  };

  const id = uniqueId(slugify(title), getAllWorks().map((w) => w.id));
  const res = await fetch(`https://api.github.com/repos/${repo}/contents/content/works/${id}.json`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "lili-admin",
    },
    body: JSON.stringify({
      message: `New ${type}: ${title}`,
      content: Buffer.from(JSON.stringify(work, null, 2) + "\n").toString("base64"),
      branch,
    }),
  });

  if (!res.ok) {
    const detail =
      res.status === 401 || res.status === 403
        ? "The GitHub token refused the change."
        : res.status === 422
          ? "A piece with this name already exists."
          : "GitHub could not be reached just now.";
    return { error: `${detail} (${res.status})` };
  }

  return { ok: true, id, message: "Saved. Your piece will be live on the site in about a minute." };
}

function slugify(s) {
  return (
    s
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[^\w\s-]/g, "")
      .trim()
      .replace(/[\s_]+/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 60) || "untitled"
  );
}

function uniqueId(base, existing) {
  let id = base;
  let n = 2;
  while (existing.includes(id)) id = `${base}-${n++}`;
  return id;
}
