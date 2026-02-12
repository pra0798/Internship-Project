import React from 'react'
import styles from './Services.module.css'

const Services = () => {
  const services = [
    {
      id: 1,
      title: 'Search engine optimization',
      bgColor: '#F3F3F3',
      titleBg: '#B9FF66',
      iconBg: '#B9FF66'
    },
    {
      id: 2,
      title: 'Pay-per-click advertising',
      bgColor: '#B9FF66',
      titleBg: '#FFFFFF',
      iconBg: '#FFFFFF'
    },
    {
      id: 3,
      title: 'Social Media Marketing',
      bgColor: '#191A23',
      titleBg: '#FFFFFF',
      iconBg: '#B9FF66',
      isDark: true
    },
    {
      id: 4,
      title: 'Email Marketing',
      bgColor: '#F3F3F3',
      titleBg: '#B9FF66',
      iconBg: '#B9FF66'
    },
    {
      id: 5,
      title: 'Content Creation',
      bgColor: '#B9FF66',
      titleBg: '#FFFFFF',
      iconBg: '#FFFFFF'
    },
    {
      id: 6,
      title: 'Analytics and Tracking',
      bgColor: '#191A23',
      titleBg: '#B9FF66',
      iconBg: '#B9FF66',
      isDark: true
    }
  ]

  return (
    <section className={styles.services} id="services">
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.titleHighlight}>Services</span>
          </h2>
          <p className={styles.sectionDescription}>
            At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:
          </p>
        </div>

        <div className={styles.servicesGrid}>
          {services.map((service) => (
            <div 
              key={service.id} 
              className={styles.serviceCard}
              style={{ backgroundColor: service.bgColor }}
            >
              <div className={styles.serviceHeader}>
                <h3 
                  className={styles.serviceTitle}
                  style={{ 
                    backgroundColor: service.titleBg,
                    color: service.isDark ? '#FFFFFF' : '#000000'
                  }}
                >
                  {service.title}
                </h3>
              </div>
              <div className={styles.serviceContent}>
                <div 
                  className={styles.serviceIcon}
                  style={{ backgroundColor: service.iconBg }}
                >
                  <svg width="41" height="41" viewBox="0 0 41 41" fill="none">
                    <path d="M20.5 30.75L30.75 20.5L20.5 10.25M10.25 30.75L20.5 20.5L10.25 10.25" 
                      stroke={service.isDark && service.iconBg === '#B9FF66' ? '#000000' : (service.isDark ? '#B9FF66' : '#000000')} 
                      strokeWidth="3" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <a 
                  href="#" 
                  className={styles.learnMore}
                  style={{ color: service.isDark ? '#FFFFFF' : '#000000' }}
                >
                  <span>Learn more</span>
                  <svg width="21" height="20" viewBox="0 0 21 20" fill="none">
                    <path d="M1.25 13L7.25 7L11.25 11L19.25 3M19.25 3H13.25M19.25 3V9" 
                      stroke={service.isDark ? '#B9FF66' : '#000000'} 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
