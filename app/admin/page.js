import Link from "next/link";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, isValidToken } from "../../lib/admin-auth";
import { logout } from "./actions";
import LoginForm from "./LoginForm";
import PublishForm from "./PublishForm";

export const metadata = {
  title: "Lili's desk",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const cookieStore = await cookies();
  const loggedIn = isValidToken(cookieStore.get(ADMIN_COOKIE)?.value);

  return (
    <div className="admin-page">
      <header className="admin-header">
        <Link href="/" className="brand-admin">
          Lili&rsquo;s Notebook
        </Link>
        {loggedIn && (
          <form action={logout}>
            <button className="tool-btn" type="submit">
              Sign out
            </button>
          </form>
        )}
      </header>

      <main className="admin-main">
        <div className="admin-card">
          {loggedIn ? (
            <PublishForm canPublish={Boolean(process.env.GITHUB_TOKEN)} />
          ) : (
            <LoginForm configured={Boolean(process.env.ADMIN_PASSWORD)} />
          )}
        </div>
      </main>
    </div>
  );
}
