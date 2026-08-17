"use client";

import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const { user, logout } = useAuth();

  const closeMenu = () => {
    const checkbox = document.getElementById(
      "mobile-menu-toggle"
    ) as HTMLInputElement | null;
    if (checkbox) checkbox.checked = false;
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoText}>Daily Bakes</span>
        </Link>

        <input
          type="checkbox"
          id="mobile-menu-toggle"
          className={styles.menuToggle}
        />
        <label
          htmlFor="mobile-menu-toggle"
          className={styles.menuButton}
          aria-label="Toggle menu"
        ></label>

        <div className={styles.navLinks}>
          <Link href="/" className={styles.navLink} onClick={closeMenu}>
            Recipes
          </Link>

          <div className={styles.authButtons}>
            {user ? (
              <>
                <Link href="/account" className={styles.accountLink} onClick={closeMenu}>
                  Account
                </Link>
                <button
                  onClick={() => {
                    logout();
                    closeMenu();
                  }}
                  className={styles.logoutButton}
                >
                  Logout
                </button>
              </>
            ) : (
              <Link href="/login" className={styles.loginButton} onClick={closeMenu}>
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}