import React, { useState } from 'react'
import styles from './WorkingProcess.module.css'

const WorkingProcess = () => {
  const [activeIndex, setActiveIndex] = useState(0)

  const processes = [
    {
      id: 1,
      number: '01',
      title: 'Consultation',
      description: 'During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.'
    },
    {
      id: 2,
      number: '02',
      title: 'Research and Strategy Development',
      description: 'We conduct in-depth research and develop a comprehensive strategy tailored to your business needs and market opportunities.'
    },
    {
      id: 3,
      number: '03',
      title: 'Implementation',
      description: 'Our team executes the strategy with precision, utilizing the latest tools and techniques to maximize results.'
    },
    {
      id: 4,
      number: '04',
      title: 'Monitoring and Optimization',
      description: 'We continuously monitor performance and optimize campaigns to ensure the best possible outcomes.'
    },
    {
      id: 5,
      number: '05',
      title: 'Reporting and Communication',
      description: 'Regular reporting keeps you informed of progress, with transparent communication throughout the entire process.'
    },
    {
      id: 6,
      number: '06',
      title: 'Continual Improvement',
      description: 'We believe in ongoing refinement and adaptation to keep your marketing efforts ahead of the curve.'
    }
  ]

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? -1 : index)
  }

  return (
    <section className={styles.workingProcess} id="process">
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.titleHighlight}>Our Working Process</span>
          </h2>
          <p className={styles.sectionDescription}>
            Step-by-Step Guide to Achieving Your Business Goals
          </p>
        </div>

        <div className={styles.accordion}>
          {processes.map((process, index) => (
            <div 
              key={process.id}
              className={`${styles.accordionItem} ${activeIndex === index ? styles.active : ''}`}
            >
              <button 
                className={styles.accordionHeader}
                onClick={() => toggleAccordion(index)}
              >
                <div className={styles.headerLeft}>
                  <span className={styles.number}>{process.number}</span>
                  <h3 className={styles.processTitle}>{process.title}</h3>
                </div>
                <div className={styles.iconWrapper}>
                  <svg 
                    width="58" 
                    height="59" 
                    viewBox="0 0 58 59" 
                    fill="none"
                    className={styles.icon}
                  >
                    <circle cx="29" cy="29.5" r="29" fill={activeIndex === index ? '#B9FF66' : '#F3F3F3'}/>
                    <path 
                      d={activeIndex === index ? "M19 29.5H39" : "M29 19.5V39.5M19 29.5H39"} 
                      stroke="#191A23" 
                      strokeWidth="3" 
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </button>
              <div className={styles.accordionContent}>
                <div className={styles.contentInner}>
                  <div className={styles.divider}></div>
                  <p className={styles.description}>{process.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WorkingProcess
