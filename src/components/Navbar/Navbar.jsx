import React, { useState } from 'react'
import styles from './Navbar.module.css'

const Navbar = ({ onStyleGuideClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="18" cy="18" r="18" fill="#B9FF66"/>
            <circle cx="18" cy="18" r="12" fill="#191A23"/>
          </svg>
          <span className={styles.logoText}>Positivus</span>
        </div>

        <button className={styles.hamburger} onClick={toggleMenu} aria-label="Toggle menu">
          <span className={`${styles.line} ${isMenuOpen ? styles.open : ''}`}></span>
          <span className={`${styles.line} ${isMenuOpen ? styles.open : ''}`}></span>
          <span className={`${styles.line} ${isMenuOpen ? styles.open : ''}`}></span>
        </button>

        <ul className={`${styles.navLinks} ${isMenuOpen ? styles.active : ''}`}>
          <li><a href="#about">About us</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#process">Use Cases</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#blog">Blog</a></li>
          <li>
            <button className={styles.requestButton}>Request a quote</button>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
