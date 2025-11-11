"use client";

import { authClient } from "@/lib/auth-client";
import Link from "next/link";

export default function Header() {
  const { data: session, isPending } = authClient.useSession();

  const handleSignOut = async () => {
    await authClient.signOut();
  };

  return (
    <header style={styles.header}>
      <nav style={styles.nav}>
        <div style={styles.logo}>
          <Link href="/" style={styles.link}>
            BetterAuth Sample
          </Link>
        </div>
        <div style={styles.menu}>
          <Link href="/" style={styles.link}>
            Home
          </Link>
          <Link href="/dashboard" style={styles.link}>
            Dashboard
          </Link>
          {isPending ? (
            <span>Loading...</span>
          ) : session ? (
            <div style={styles.userInfo}>
              <span style={styles.userName}>
                {session.user?.name || session.user?.email}
              </span>
              <button onClick={handleSignOut} style={styles.button}>
                Sign out
              </button>
            </div>
          ) : (
            <Link href="/sign-in" style={styles.linkButton}>
              Sign in
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  header: {
    borderBottom: "1px solid #e5e7eb",
    padding: "1rem 2rem",
    backgroundColor: "#ffffff",
  },
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  logo: {
    fontSize: "1.25rem",
    fontWeight: "bold",
  },
  menu: {
    display: "flex",
    alignItems: "center",
    gap: "1.5rem",
  },
  link: {
    color: "#374151",
    textDecoration: "none",
  },
  linkButton: {
    color: "#3b82f6",
    textDecoration: "none",
    padding: "0.5rem 1rem",
    border: "1px solid #3b82f6",
    borderRadius: "0.375rem",
  },
  userInfo: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
  },
  userName: {
    color: "#374151",
    fontSize: "0.875rem",
  },
  button: {
    backgroundColor: "#ef4444",
    color: "white",
    border: "none",
    padding: "0.5rem 1rem",
    borderRadius: "0.375rem",
    cursor: "pointer",
  },
};
