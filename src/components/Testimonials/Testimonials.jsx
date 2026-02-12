import React, { useState } from 'react'
import styles from './Testimonials.module.css'

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const testimonials = [
    {
      id: 1,
      text: "We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.",
      author: "John Smith",
      position: "Marketing Director at XYZ Corp"
    },
    {
      id: 2,
      text: "Positivus has transformed our digital marketing strategy. Their expertise and dedication have resulted in remarkable growth for our brand. The team's professionalism and innovative approach set them apart.",
      author: "Sarah Johnson",
      position: "CEO at ABC Industries"
    },
    {
      id: 3,
      text: "Working with Positivus has been an absolute game-changer for our business. Their strategic approach and attention to detail have delivered outstanding results that exceeded our expectations.",
      author: "Michael Chen",
      position: "Founder at Tech Startup"
    }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  return (
    <section className={styles.testimonials}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.sectionTitle}>
            <span className={styles.titleHighlight}>Testimonials</span>
          </h2>
          <p className={styles.sectionDescription}>
            Hear from Our Satisfied Clients: Read Our Testimonials to Learn More about Our Digital Marketing Services
          </p>
        </div>

        <div className={styles.slider}>
          <div className={styles.sliderContent}>
            <div 
              className={styles.sliderTrack}
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className={styles.slide}>
                  <div className={styles.bubble}>
                    <p className={styles.testimonialText}>"{testimonial.text}"</p>
                  </div>
                  <div className={styles.author}>
                    <p className={styles.authorName}>{testimonial.author}</p>
                    <p className={styles.authorPosition}>{testimonial.position}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.controls}>
            <button 
              className={styles.navButton} 
              onClick={prevSlide}
              aria-label="Previous testimonial"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M15 18L9 12L15 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            
            <div className={styles.dots}>
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`${styles.dot} ${currentSlide === index ? styles.active : ''}`}
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button 
              className={styles.navButton} 
              onClick={nextSlide}
              aria-label="Next testimonial"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M9 18L15 12L9 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
