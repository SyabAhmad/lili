import crypto from "node:crypto";

export const ADMIN_COOKIE = "lili-admin";
const THIRTY_DAYS = 60 * 60 * 24 * 30;

function hmac(payload) {
  const key = process.env.ADMIN_PASSWORD || "";
  return crypto.createHmac("sha256", key).update(payload).digest("hex");
}

/** Constant-time password comparison. */
export function safeEqual(a, b) {
  const ha = crypto.createHash("sha256").update(String(a)).digest();
  const hb = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

/** Signed session token: expiry.hmac(expiry). Rotating the password logs everyone out. */
export function makeToken() {
  const expires = String(Date.now() + THIRTY_DAYS * 1000);
  return `${expires}.${hmac(expires)}`;
}

export function isValidToken(token) {
  if (!token || !process.env.ADMIN_PASSWORD) return false;
  const [expires, sig] = String(token).split(".");
  if (!expires || !sig || Number(expires) < Date.now()) return false;
  const expected = hmac(expires);
  const a = Buffer.from(sig, "hex");
  const b = Buffer.from(expected, "hex");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: THIRTY_DAYS,
};
