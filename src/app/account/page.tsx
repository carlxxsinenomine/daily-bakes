"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import styles from "./page.module.css";

export default function AccountPage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  if (!user) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <div className={styles.card}>
            <h1 className={styles.title}>Account Required</h1>
            <p className={styles.subtitle}>Please sign in to view your account</p>
            <Link href="/login" className={styles.loginButton}>Sign In</Link>
          </div>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.card}>
          <div className={styles.header}>
            <h1 className={styles.title}>Account</h1>
            <p className={styles.subtitle}>Manage your profile and subscription</p>
          </div>

          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Profile Information</h2>
            <div className={styles.infoGrid}>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Name</span>
                <span className={styles.infoValue}>{user.name}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Email</span>
                <span className={styles.infoValue}>{user.email}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Member Since</span>
                <span className={styles.infoValue}>{new Date().toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Subscription Status</h2>
            <div className={styles.statusBox}>
              {user.isPremium ? (
                <>
                  <div className={styles.statusBadge}>Premium</div>
                  <p className={styles.statusText}>
                    You have full access to all premium recipes and content.
                  </p>
                </>
              ) : (
                <>
                  <div className={`${styles.statusBadge} ${styles.freeBadge}`}>Free</div>
                  <p className={styles.statusText}>
                    Upgrade to premium to unlock all recipes and exclusive content.
                  </p>
                  <Link href="/payment" className={styles.upgradeButton}>
                    Upgrade to Premium
                  </Link>
                </>
              )}
            </div>
          </div>

          <div className={styles.actions}>
            <button onClick={handleLogout} className={styles.logoutButton}>
              Sign Out
            </button>
            <Link href="/" className={styles.backLink}>
              Back to Recipes
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
