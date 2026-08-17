"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import styles from "./page.module.css";

function getErrorMessage(code: string): string {
  switch (code) {
    case "invalid_credentials":
      return "Invalid email or password";
    case "user_not_found":
      return "No account found with this email";
    case "email_not_confirmed":
      return "Please confirm your email address before signing in";
    case "invalid_email":
      return "Please enter a valid email address";
    case "user_banned":
      return "This account has been banned";
    case "rate_limit_exceeded":
      return "Too many attempts. Please try again later";
    case "popup_closed_by_user":
      return "Sign-in popup was closed";
    default:
      return "An error occurred. Please try again.";
  }
}

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { user, login, signInWithGoogle, isSupabaseConfigured } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.push("/");
    }
  }, [user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    if (!email || !password) {
      setError("Please fill in all fields");
      setIsLoading(false);
      return;
    }

    try {
      await login(email, password);
      router.push("/");
    } catch (err: any) {
      setError(getErrorMessage(err?.code || ""));
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogle = async () => {
    setError("");
    setIsLoading(true);
    try {
      await signInWithGoogle();
    } catch (err: any) {
      setError(getErrorMessage(err?.code || ""));
      setIsLoading(false);
    }
  };

  if (!isSupabaseConfigured) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <div className={styles.formContainer}>
            <h1 className={styles.title}>Supabase Not Configured</h1>
            <p className={styles.subtitle}>
              Add your Supabase project URL and publishable key to <code>.env.local</code> to enable authentication.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.formContainer}>
          <h1 className={styles.title}>Welcome Back</h1>
          <p className={styles.subtitle}>Sign in to access your premium recipes</p>

          {error && <div className={styles.error}>{error}</div>}

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.inputGroup}>
              <label htmlFor="email" className={styles.label}>Email</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={styles.input}
                placeholder="your@email.com"
                disabled={isLoading}
              />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="password" className={styles.label}>Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={styles.input}
                placeholder="••••••••"
                disabled={isLoading}
              />
            </div>

            <button
              type="submit"
              className={styles.submitButton}
              disabled={isLoading}
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className={styles.divider}>
            <span className={styles.dividerText}>or</span>
          </div>

          <button
            type="button"
            onClick={handleGoogle}
            className={styles.googleButton}
            disabled={isLoading}
          >
            <svg className={styles.googleIcon} viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A11 11 0 0 0 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
            </svg>
            {isLoading ? "Signing in..." : "Continue with Google"}
          </button>

          <div className={styles.footer}>
            <p className={styles.footerText}>
              Don&apos;t have an account?{" "}
              <Link href="/signup" className={styles.footerLink}>Create one</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
