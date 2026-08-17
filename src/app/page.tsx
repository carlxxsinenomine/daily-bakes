"use client";

import Image from "next/image";
import Link from "next/link";
import { recipes } from "@/data/recipes";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Daily Bakes
          </h1>
          <p className={styles.heroSubtitle}>
            Premium muffin recipes crafted with precision. Master the art of baking with our tested and perfected techniques.
          </p>
          <div className={styles.tags}>
            <span className={styles.tag}>ARTISANAL</span>
            <span className={styles.tag}>PRECISION BAKING</span>
          </div>
        </div>
        <div className={styles.heroImage}>
          <Image
            src="/muffins/hero-muffin.jpg"
            alt="Delicious baked muffins"
            width={600}
            height={600}
            priority
          />
        </div>
      </section>

      {/* Recipe List */}
      <section className={styles.recipeListSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Our Recipes</h2>
          <p className={styles.sectionSubtitle}>
            Select a recipe to view the preview. Upgrade to premium for full access to ingredients and baking methods.
          </p>

          <div className={styles.recipeGrid}>
            {recipes.map((recipe) => (
              <Link 
                key={recipe.id} 
                href={`/recipes/${recipe.id}`}
                className={styles.recipeCard}
              >
                <div className={styles.recipeImageContainer}>
                  <Image
                    src={recipe.image}
                    alt={recipe.title}
                    width={400}
                    height={300}
                    className={styles.recipeImage}
                  />
                </div>
                <div className={styles.recipeInfo}>
                  <div className={styles.recipeTags}>
                    {recipe.tags.map((tag) => (
                      <span key={tag} className={styles.recipeTag}>{tag}</span>
                    ))}
                  </div>
                  <h3 className={styles.recipeTitle}>{recipe.title}</h3>
                  <p className={styles.recipeDescription}>{recipe.description}</p>
                  <div className={styles.recipeMeta}>
                    <span className={styles.recipeYield}>Yield: {recipe.yield}</span>
                    <span className={styles.recipeBake}>Bake: {recipe.bakingInstructions}</span>
                  </div>
                  <span className={styles.viewRecipe}>View Recipe →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className={styles.aboutSection}>
        <div className={styles.container}>
          <div className={styles.aboutContent}>
            <h2 className={styles.aboutTitle}>Precision Baking</h2>
            <p className={styles.aboutText}>
              Every recipe at Daily Bakes has been meticulously tested and refined. We approach baking not as a casual hobby, 
              but as a precise architectural endeavor. Each ingredient ratio, each temperature, each timing has been calibrated 
              to deliver consistent, exceptional results.
            </p>
            <p className={styles.aboutText}>
              Our premium recipes include the full ingredient lists, step-by-step methods, and the essential techniques 
              that make the difference between a good muffin and an extraordinary one.
            </p>
          </div>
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
