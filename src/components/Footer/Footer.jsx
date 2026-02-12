import React, { useState } from 'react'
import styles from './Footer.module.css'

const Footer = () => {
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Newsletter subscription:', email)
    setEmail('')
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.newsletter}>
          <div className={styles.newsletterContent}>
            <h3 className={styles.newsletterTitle}>Contact us:</h3>
            <p className={styles.newsletterDescription}>
              Email: info@positivus.com
            </p>
            <p className={styles.newsletterDescription}>
              Phone: 555-567-8901
            </p>
            <p className={styles.newsletterDescription}>
              Address: 1234 Main St<br />
              Moonstone City, Stardust State 12345
            </p>
          </div>
          <form className={styles.newsletterForm} onSubmit={handleSubmit}>
            <input 
              type="email" 
              placeholder="Email"
              className={styles.emailInput}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className={styles.subscribeButton}>
              Subscribe to news
            </button>
          </form>
        </div>

        <div className={styles.footerMain}>
          <div className={styles.footerTop}>
            <div className={styles.brand}>
              <div className={styles.logo}>
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="18" cy="18" r="18" fill="#B9FF66"/>
                  <circle cx="18" cy="18" r="12" fill="#191A23"/>
                </svg>
                <span className={styles.logoText}>Positivus</span>
              </div>
            </div>

            <nav className={styles.footerNav}>
              <a href="#about">About us</a>
              <a href="#services">Services</a>
              <a href="#process">Use Cases</a>
              <a href="#pricing">Pricing</a>
              <a href="#blog">Blog</a>
            </nav>

            <div className={styles.social}>
              <a href="#" className={styles.socialLink} aria-label="LinkedIn">
                <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                  <path d="M25.6055 0H4.39453C1.97159 0 0 1.97159 0 4.39453V25.6055C0 28.0284 1.97159 30 4.39453 30H25.6055C28.0284 30 30 28.0284 30 25.6055V4.39453C30 1.97159 28.0284 0 25.6055 0ZM9.68555 24.6914H5.58984V11.1914H9.68555V24.6914ZM7.63477 9.50391C6.33398 9.50391 5.28516 8.45508 5.28516 7.16016C5.28516 5.86523 6.33398 4.81641 7.63477 4.81641C8.92969 4.81641 9.97852 5.86523 9.97852 7.16016C9.97852 8.45508 8.93555 9.50391 7.63477 9.50391ZM24.7148 24.6914H20.625V18.1289C20.625 16.6055 20.5957 14.6367 18.4805 14.6367C16.3359 14.6367 16.0137 16.2891 16.0137 18.0117V24.6914H11.9238V11.1914H15.8555V13.0078H15.9082C16.4648 12.0234 17.7773 10.9805 19.7402 10.9805C23.877 10.9805 24.7148 13.6758 24.7148 17.2266V24.6914Z" fill="white"/>
                </svg>
              </a>
              <a href="#" className={styles.socialLink} aria-label="Facebook">
                <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                  <path d="M30 15C30 6.71573 23.2843 0 15 0C6.71573 0 0 6.71573 0 15C0 22.4869 5.48528 28.6925 12.6562 29.8177V19.3359H8.84766V15H12.6562V11.6953C12.6562 7.93594 14.8957 5.85938 18.3222 5.85938C19.9631 5.85938 21.6797 6.15234 21.6797 6.15234V9.84375H19.7883C17.925 9.84375 17.3438 11.0001 17.3438 12.1875V15H21.5039L20.8389 19.3359H17.3438V29.8177C24.5147 28.6925 30 22.4869 30 15Z" fill="white"/>
                </svg>
              </a>
              <a href="#" className={styles.socialLink} aria-label="Twitter">
                <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                  <path d="M30 5.64844C28.8984 6.13125 27.7172 6.45 26.4844 6.59531C27.7406 5.85 28.7109 4.66406 29.1703 3.24844C27.9891 3.94219 26.6859 4.44375 25.3031 4.72031C24.1875 3.53906 22.6078 2.8125 20.8594 2.8125C17.5078 2.8125 14.7984 5.52188 14.7984 8.87344C14.7984 9.35625 14.8547 9.82031 14.9625 10.2656C9.78281 10.0078 5.20312 7.60781 2.12344 3.93281C1.59375 4.80938 1.28906 5.85 1.28906 6.95625C1.28906 9.04219 2.34375 10.8984 3.95625 11.9766C2.97188 11.9484 2.03906 11.6766 1.21875 11.2172V11.2875C1.21875 14.2406 3.31875 16.7016 6.09844 17.2641C5.58281 17.4094 5.03906 17.4844 4.47656 17.4844C4.08281 17.4844 3.70312 17.4469 3.32812 17.3766C4.10625 19.7953 6.34219 21.5719 9.00938 21.6234C6.92344 23.2828 4.29375 24.2766 1.43906 24.2766C0.94375 24.2766 0.459375 24.2484 0 24.1922C2.69531 25.9406 5.89219 26.9531 9.35625 26.9531C20.8406 26.9531 27.1172 17.5781 27.1172 9.58594C27.1172 9.32344 27.1125 9.06094 27.1031 8.79844C28.3031 7.94531 29.3531 6.87656 30 5.64844Z" fill="white"/>
                </svg>
              </a>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <div className={styles.copyright}>
              <p>© 2023 Positivus. All Rights Reserved.</p>
            </div>
            <div className={styles.legal}>
              <a href="#privacy">Privacy Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
