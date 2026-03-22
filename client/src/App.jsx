import React from 'react'
import Navbar from "./components/Navbar/Navbar"
import HeroSection from "./components/Section/HeroSection"
import About from "./components/Section/About"
import Projects from "./components/Section/Projects"
import Experience from "./components/Section/Experience"
import Contact from "./components/Section/Contact"
import Footer from "./components/Footer/Footer"

function App() {
  return (
    <div className="bg-slate-950 min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
