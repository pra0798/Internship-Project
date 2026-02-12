import React from 'react'
import styles from './Hero.module.css'

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.title}>
            Navigating the digital landscape for success
          </h1>
          <p className={styles.description}>
            Our digital marketing agency helps businesses grow and succeed online through effective strategies and campaigns.
          </p>
          <button className={styles.ctaButton}>Book a consultation</button>
        </div>
        <div className={styles.illustration}>
          <div className={styles.illustrationPlaceholder}>
            <svg width="100%" height="100%" viewBox="0 0 600 515" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="600" height="515" fill="#F3F3F3" rx="20"/>
              <circle cx="300" cy="257" r="80" fill="#B9FF66"/>
              <path d="M260 257L285 282L340 227" stroke="#191A23" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>
      <div className={styles.brands}>
        <div className={styles.brandsContainer}>
          <div className={styles.brandLogo}>
            <span>amazon</span>
          </div>
          <div className={styles.brandLogo}>
            <span>dribble</span>
          </div>
          <div className={styles.brandLogo}>
            <span>hubspot</span>
          </div>
          <div className={styles.brandLogo}>
            <span>notion</span>
          </div>
          <div className={styles.brandLogo}>
            <span>NETFLIX</span>
          </div>
          <div className={styles.brandLogo}>
            <span>ZOOM</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
