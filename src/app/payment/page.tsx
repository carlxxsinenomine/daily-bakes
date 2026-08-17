"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import styles from "./page.module.css";

export default function PaymentPage() {
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { user, upgradeToPremium } = useAuth();
  const router = useRouter();

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
      return parts.join(" ");
    } else {
      return value;
    }
  };

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    if (v.length >= 2) {
      return v.substring(0, 2) + "/" + v.substring(2, 4);
    }
    return v;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    if (!cardNumber || !expiryDate || !cvv || !name) {
      setError("Please fill in all fields");
      setIsLoading(false);
      return;
    }

    if (cardNumber.replace(/\s/g, "").length < 16) {
      setError("Please enter a valid card number");
      setIsLoading(false);
      return;
    }

    if (expiryDate.length < 5) {
      setError("Please enter a valid expiry date");
      setIsLoading(false);
      return;
    }

    if (cvv.length < 3) {
      setError("Please enter a valid CVV");
      setIsLoading(false);
      return;
    }

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Upgrade user to premium
      upgradeToPremium();
      
      setIsSuccess(true);
      
      // Redirect to home after 2 seconds
      setTimeout(() => {
        router.push("/");
      }, 2000);
    } catch (err) {
      setError("Payment failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (!user) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <div className={styles.formContainer}>
            <h1 className={styles.title}>Account Required</h1>
            <p className={styles.subtitle}>Please sign in or create an account to access premium content</p>
            <div className={styles.authButtons}>
              <Link href="/login" className={styles.loginButton}>Sign In</Link>
              <Link href="/signup" className={styles.signupButton}>Create Account</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (user.isPremium) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <div className={styles.formContainer}>
            <h1 className={styles.title}>Already Premium</h1>
            <p className={styles.subtitle}>You already have full access to all recipes</p>
            <Link href="/" className={styles.backButton}>Back to Recipes</Link>
          </div>
        </div>
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <div className={styles.formContainer}>
            <div className={styles.successIcon}>✓</div>
            <h1 className={styles.title}>Payment Successful!</h1>
            <p className={styles.subtitle}>You now have full access to all premium recipes</p>
            <p className={styles.redirectText}>Redirecting you to the homepage...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.formContainer}>
          <h1 className={styles.title}>Get Full Access</h1>
          <p className={styles.subtitle}>Unlock all premium recipes for just $4.99</p>

          <div className={styles.priceBox}>
            <div className={styles.priceLabel}>One-time payment</div>
            <div className={styles.price}>$4.99</div>
            <div className={styles.priceNote}>Lifetime access to all recipes</div>
          </div>

          {error && <div className={styles.error}>{error}</div>}

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.inputGroup}>
              <label htmlFor="name" className={styles.label}>Name on Card</label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={styles.input}
                placeholder="John Doe"
                disabled={isLoading}
              />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="cardNumber" className={styles.label}>Card Number</label>
              <input
                type="text"
                id="cardNumber"
                value={cardNumber}
                onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                className={styles.input}
                placeholder="1234 5678 9012 3456"
                maxLength={19}
                disabled={isLoading}
              />
            </div>

            <div className={styles.row}>
              <div className={styles.inputGroup}>
                <label htmlFor="expiryDate" className={styles.label}>Expiry Date</label>
                <input
                  type="text"
                  id="expiryDate"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(formatExpiryDate(e.target.value))}
                  className={styles.input}
                  placeholder="MM/YY"
                  maxLength={5}
                  disabled={isLoading}
                />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="cvv" className={styles.label}>CVV</label>
                <input
                  type="text"
                  id="cvv"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value.replace(/\D/g, ""))}
                  className={styles.input}
                  placeholder="123"
                  maxLength={4}
                  disabled={isLoading}
                />
              </div>
            </div>

            <button 
              type="submit" 
              className={styles.submitButton}
              disabled={isLoading}
            >
              {isLoading ? "Processing..." : "Pay $4.99"}
            </button>
          </form>

          <div className={styles.secureNote}>
            <span className={styles.lockIcon}>🔒</span>
            <span>Secure payment powered by Stripe</span>
          </div>

          <div className={styles.footer}>
            <p className={styles.footerText}>
              Already have an account?{" "}
              <Link href="/login" className={styles.footerLink}>Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
