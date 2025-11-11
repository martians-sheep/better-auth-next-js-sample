import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  // Server-side session validation
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  // Redirect to sign-in if not authenticated
  if (!session) {
    redirect("/sign-in");
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Dashboard</h1>

      <div style={styles.welcomeCard}>
        <h2 style={styles.welcomeTitle}>
          Welcome, {session.user?.name || "User"}!
        </h2>
        <p style={styles.welcomeText}>
          This is a protected page. You can only see this content when you are
          signed in.
        </p>
      </div>

      <div style={styles.infoCard}>
        <h3 style={styles.cardTitle}>Session Information</h3>
        <div style={styles.infoGrid}>
          <div style={styles.infoItem}>
            <span style={styles.infoLabel}>User ID:</span>
            <span style={styles.infoValue}>{session.user?.id}</span>
          </div>
          <div style={styles.infoItem}>
            <span style={styles.infoLabel}>Email:</span>
            <span style={styles.infoValue}>
              {session.user?.email || "N/A"}
            </span>
          </div>
          <div style={styles.infoItem}>
            <span style={styles.infoLabel}>Name:</span>
            <span style={styles.infoValue}>
              {session.user?.name || "N/A"}
            </span>
          </div>
          <div style={styles.infoItem}>
            <span style={styles.infoLabel}>Email Verified:</span>
            <span style={styles.infoValue}>
              {session.user?.emailVerified ? "Yes" : "No"}
            </span>
          </div>
        </div>
      </div>

      <div style={styles.featuresCard}>
        <h3 style={styles.cardTitle}>Available Features</h3>
        <ul style={styles.featureList}>
          <li>View your profile information</li>
          <li>Manage your account settings</li>
          <li>Access protected resources</li>
          <li>Update your preferences</li>
        </ul>
        <p style={styles.comingSoon}>More features coming soon!</p>
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    maxWidth: "900px",
    margin: "0 auto",
  },
  title: {
    fontSize: "2.25rem",
    fontWeight: "bold",
    marginBottom: "2rem",
    color: "#111827",
  },
  welcomeCard: {
    backgroundColor: "white",
    padding: "2rem",
    borderRadius: "0.5rem",
    boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
    marginBottom: "1.5rem",
    borderLeft: "4px solid #3b82f6",
  },
  welcomeTitle: {
    fontSize: "1.5rem",
    fontWeight: "600",
    marginBottom: "0.5rem",
    color: "#111827",
  },
  welcomeText: {
    color: "#6b7280",
    fontSize: "1rem",
  },
  infoCard: {
    backgroundColor: "white",
    padding: "2rem",
    borderRadius: "0.5rem",
    boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
    marginBottom: "1.5rem",
  },
  cardTitle: {
    fontSize: "1.25rem",
    fontWeight: "600",
    marginBottom: "1rem",
    color: "#374151",
  },
  infoGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "1rem",
  },
  infoItem: {
    display: "flex",
    flexDirection: "column",
    gap: "0.25rem",
  },
  infoLabel: {
    fontSize: "0.875rem",
    fontWeight: "500",
    color: "#6b7280",
  },
  infoValue: {
    fontSize: "1rem",
    color: "#111827",
    wordBreak: "break-all",
  },
  featuresCard: {
    backgroundColor: "white",
    padding: "2rem",
    borderRadius: "0.5rem",
    boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
  },
  featureList: {
    listStyle: "disc",
    paddingLeft: "1.5rem",
    color: "#374151",
    marginBottom: "1rem",
  },
  comingSoon: {
    color: "#6b7280",
    fontStyle: "italic",
    fontSize: "0.875rem",
  },
};
