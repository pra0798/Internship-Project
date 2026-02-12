import React from 'react'
import styles from './StyleGuide.module.css'

const StyleGuide = ({ onBack }) => {
  return (
    <div className={styles.styleGuide}>
      <div className={styles.container}>
        <button className={styles.backButton} onClick={onBack}>
          ← Back to Home
        </button>

        <h1 className={styles.pageTitle}>Style Guide</h1>

        {/* Typography Section */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>
              <span className={styles.highlight}>Typography</span>
            </h2>
          </div>

          <div className={styles.categoryLabel}>Desktop</div>
          <div className={styles.typographyGrid}>
            <div className={styles.typeItem}>
              <div className={styles.typeLabel}>Positivus</div>
              <h1 className={styles.h1Desktop}>Positivus</h1>
              <div className={styles.typeSpecs}>Space Grotesk • 60px</div>
            </div>
          </div>

          <div className={styles.categoryLabel}>Mobile</div>
          <div className={styles.typographyGrid}>
            <div className={styles.typeItem}>
              <div className={styles.typeLabel}>Positivus</div>
              <h1 className={styles.h1Mobile}>Positivus</h1>
              <div className={styles.typeSpecs}>Space Grotesk • 43px</div>
            </div>
          </div>
        </section>

        {/* Colors Section */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>
              <span className={styles.highlight}>Colors</span>
            </h2>
          </div>

          <div className={styles.colorsGrid}>
            <div className={styles.colorCard}>
              <div className={styles.colorSwatch} style={{ backgroundColor: '#B9FF66' }}></div>
              <div className={styles.colorInfo}>
                <div className={styles.colorName}>Primary Green</div>
                <div className={styles.colorCode}>#B9FF66</div>
              </div>
            </div>

            <div className={styles.colorCard}>
              <div className={styles.colorSwatch} style={{ backgroundColor: '#191A23' }}></div>
              <div className={styles.colorInfo}>
                <div className={styles.colorName}>Dark</div>
                <div className={styles.colorCode}>#191A23</div>
              </div>
            </div>

            <div className={styles.colorCard}>
              <div className={styles.colorSwatch} style={{ backgroundColor: '#F3F3F3' }}></div>
              <div className={styles.colorInfo}>
                <div className={styles.colorName}>Light Gray</div>
                <div className={styles.colorCode}>#F3F3F3</div>
              </div>
            </div>
          </div>
        </section>

        {/* Illustrations Section */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>
              <span className={styles.highlight}>Illustrations</span>
            </h2>
          </div>

          <div className={styles.illustrationsGrid}>
            <div className={styles.illustrationCard}>
              <div className={styles.illustrationPlaceholder}>
                <svg width="100%" height="100%" viewBox="0 0 400 400" fill="none">
                  <rect width="400" height="400" fill="#F3F3F3" rx="20"/>
                  <circle cx="200" cy="200" r="60" fill="#B9FF66"/>
                  <path d="M170 200L190 220L230 180" stroke="#191A23" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>

            <div className={styles.illustrationCard}>
              <div className={styles.illustrationPlaceholder}>
                <svg width="100%" height="100%" viewBox="0 0 400 400" fill="none">
                  <rect width="400" height="400" fill="#F3F3F3" rx="20"/>
                  <circle cx="200" cy="200" r="60" fill="#191A23"/>
                  <circle cx="200" cy="200" r="40" fill="#B9FF66"/>
                </svg>
              </div>
            </div>

            <div className={styles.illustrationCard}>
              <div className={styles.illustrationPlaceholder}>
                <svg width="100%" height="100%" viewBox="0 0 400 400" fill="none">
                  <rect width="400" height="400" fill="#F3F3F3" rx="20"/>
                  <path d="M150 250L200 150L250 250Z" fill="#B9FF66"/>
                  <circle cx="200" cy="220" r="20" fill="#191A23"/>
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* Buttons Section */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>
              <span className={styles.highlight}>Buttons</span>
            </h2>
          </div>

          <div className={styles.buttonsGrid}>
            <div className={styles.buttonExample}>
              <div className={styles.buttonLabel}>Primary Button</div>
              <button className={styles.primaryButton}>Get Started</button>
            </div>

            <div className={styles.buttonExample}>
              <div className={styles.buttonLabel}>Secondary Button</div>
              <button className={styles.secondaryButton}>Learn More</button>
            </div>

            <div className={styles.buttonExample}>
              <div className={styles.buttonLabel}>Outline Button</div>
              <button className={styles.outlineButton}>Contact Us</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default StyleGuide
