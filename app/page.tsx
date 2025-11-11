"use client";

import { authClient } from "@/lib/auth-client";
import Link from "next/link";

export default function Home() {
  const { data: session, isPending } = authClient.useSession();

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Welcome to BetterAuth Next.js Sample</h1>

      <div style={styles.card}>
        <h2 style={styles.cardTitle}>Authentication Status</h2>
        {isPending ? (
          <p>Loading session...</p>
        ) : session ? (
          <div>
            <p style={styles.successText}>You are signed in!</p>
            <div style={styles.userDetails}>
              <p>
                <strong>Name:</strong> {session.user?.name || "N/A"}
              </p>
              <p>
                <strong>Email:</strong> {session.user?.email || "N/A"}
              </p>
              <p>
                <strong>User ID:</strong> {session.user?.id}
              </p>
            </div>
            <Link href="/dashboard" style={styles.primaryButton}>
              Go to Dashboard
            </Link>
          </div>
        ) : (
          <div>
            <p style={styles.infoText}>You are not signed in.</p>
            <Link href="/sign-in" style={styles.primaryButton}>
              Sign in to continue
            </Link>
          </div>
        )}
      </div>

      <div style={styles.features}>
        <h2 style={styles.sectionTitle}>Features</h2>
        <ul style={styles.featureList}>
          <li>Email/Password authentication</li>
          <li>GitHub OAuth integration</li>
          <li>Protected routes with middleware</li>
          <li>Server-side session validation</li>
          <li>Prisma + SQLite database</li>
        </ul>
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    maxWidth: "800px",
    margin: "0 auto",
  },
  title: {
    fontSize: "2rem",
    fontWeight: "bold",
    marginBottom: "2rem",
    color: "#111827",
  },
  card: {
    backgroundColor: "white",
    padding: "2rem",
    borderRadius: "0.5rem",
    boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
    marginBottom: "2rem",
  },
  cardTitle: {
    fontSize: "1.5rem",
    fontWeight: "600",
    marginBottom: "1rem",
    color: "#374151",
  },
  successText: {
    color: "#10b981",
    fontWeight: "600",
    marginBottom: "1rem",
  },
  infoText: {
    color: "#6b7280",
    marginBottom: "1rem",
  },
  userDetails: {
    backgroundColor: "#f9fafb",
    padding: "1rem",
    borderRadius: "0.375rem",
    marginBottom: "1rem",
  },
  primaryButton: {
    display: "inline-block",
    backgroundColor: "#3b82f6",
    color: "white",
    padding: "0.75rem 1.5rem",
    borderRadius: "0.375rem",
    textDecoration: "none",
    fontWeight: "500",
    marginTop: "1rem",
  },
  features: {
    backgroundColor: "white",
    padding: "2rem",
    borderRadius: "0.5rem",
    boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
  },
  sectionTitle: {
    fontSize: "1.25rem",
    fontWeight: "600",
    marginBottom: "1rem",
    color: "#374151",
  },
  featureList: {
    listStyle: "disc",
    paddingLeft: "1.5rem",
    color: "#6b7280",
  },
};
