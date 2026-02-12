import React, { useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Services from './components/Services/Services'
import WorkingProcess from './components/WorkingProcess/WorkingProcess'
import Testimonials from './components/Testimonials/Testimonials'
import Footer from './components/Footer/Footer'
import StyleGuide from './pages/StyleGuide/StyleGuide'
import styles from './App.module.css'

function App() {
  const [showStyleGuide, setShowStyleGuide] = useState(false)

  if (showStyleGuide) {
    return <StyleGuide onBack={() => setShowStyleGuide(false)} />
  }

  return (
    <div className={styles.app}>
      <Navbar onStyleGuideClick={() => setShowStyleGuide(true)} />
      <main>
        <Hero />
        <Services />
        <WorkingProcess />
        <Testimonials />
      </main>
      <Footer />
    </div>
  )
}

export default App
