"use client";

import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { getRecipeById } from "@/data/recipes";
import styles from "./page.module.css";

export default function RecipePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const recipe = getRecipeById(id);
  const { user } = useAuth();
  const router = useRouter();
  const isPremium = user?.isPremium;

  if (!recipe) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <div className={styles.notFound}>
            <h1>Recipe Not Found</h1>
            <p>The recipe you&apos;re looking for doesn&apos;t exist.</p>
            <Link href="/" className={styles.backLink}>Back to Recipes</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <Link href="/" className={styles.backButton}>← Back to Recipes</Link>
          <h1 className={styles.heroTitle}>{recipe.title}</h1>
          <p className={styles.heroSubtitle}>{recipe.description}</p>
          <div className={styles.tags}>
            {recipe.tags.map((tag) => (
              <span key={tag} className={styles.tag}>{tag}</span>
            ))}
          </div>
          <div className={styles.meta}>
            <span className={styles.yield}>Yield: {recipe.yield}</span>
            <span className={styles.bake}>Bake: {recipe.bakingInstructions}</span>
          </div>
        </div>
        <div className={styles.heroImage}>
          <Image
            src={recipe.image}
            alt={recipe.title}
            width={600}
            height={600}
            priority
          />
        </div>
      </section>

      {/* Ingredients and Method */}
      <section className={styles.recipeSection}>
        <div className={styles.container}>
          <div className={styles.recipeGrid}>
            {/* Ingredients */}
            <div className={styles.ingredients}>
              <h2 className={styles.sectionTitle}>Ingredients</h2>
              
              <div className={styles.ingredientGroup}>
                <h3 className={styles.groupTitle}>Dry</h3>
                <ul className={styles.ingredientList}>
                  {recipe.dryIngredients.map((ing, index) => (
                    <li key={index} className={styles.ingredientItem}>
                      <span>{ing.name}</span>
                      <span>{ing.amount}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.ingredientGroup}>
                <h3 className={styles.groupTitle}>Wet</h3>
                <ul className={styles.ingredientList}>
                  {recipe.wetIngredients.map((ing, index) => (
                    <li key={index} className={styles.ingredientItem}>
                      <span>{ing.name}</span>
                      <span>{ing.amount}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Method */}
            <div className={styles.method}>
              <h2 className={styles.sectionTitle}>Method</h2>
              <div className={styles.methodSteps}>
                {recipe.method.slice(0, recipe.previewSteps).map((step) => (
                  <div key={step.step} className={styles.methodStep}>
                    <div className={styles.stepNumber}>
                      {String(step.step).padStart(2, "0")}
                    </div>
                    <div className={styles.stepContent}>
                      <h3 className={styles.stepTitle}>{step.title}</h3>
                      <p className={styles.stepText}>{step.content}</p>
                    </div>
                  </div>
                ))}

                {!isPremium && (
                  <div className={styles.lockedContent}>
                    <div className={styles.lockIcon}>🔒</div>
                    <h3>Unlock the Secret</h3>
                    <p>The remaining steps and essential techniques are reserved for our premium members.</p>
                    <Link href="/payment" className={styles.getAccessButton}>
                      GET FULL ACCESS - $4.99
                    </Link>
                    <Link href="/login" className={styles.loginLink}>
                      LOGIN TO YOUR ACCOUNT
                    </Link>
                  </div>
                )}

                {isPremium && (
                  <>
                    {recipe.method.slice(recipe.previewSteps).map((step) => (
                      <div key={step.step} className={styles.methodStep}>
                        <div className={styles.stepNumber}>
                          {String(step.step).padStart(2, "0")}
                        </div>
                        <div className={styles.stepContent}>
                          <h3 className={styles.stepTitle}>{step.title}</h3>
                          <p className={styles.stepText}>{step.content}</p>
                        </div>
                      </div>
                    ))}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* More Recipes */}
      <section className={styles.moreRecipes}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>More Recipes</h2>
          <Link href="/" className={styles.viewAllLink}>View All Recipes →</Link>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContainer}>
          <div className={styles.footerLogo}>Daily Bakes</div>
          <div className={styles.footerLinks}>
            <Link href="/" className={styles.footerLink}>Recipes</Link>
            <Link href="/account" className={styles.footerLink}>Account</Link>
            <Link href="/terms" className={styles.footerLink}>Terms</Link>
          </div>
          <div className={styles.footerCopyright}>
            © 2026 DAILY BAKES. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>
    </div>
  );
}
