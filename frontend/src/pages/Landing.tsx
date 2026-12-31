import { useEffect, useState } from 'react'

import Nav from "../components/Nav.tsx";
import Footer from "../components/Footer.tsx";
import Hero from "../components/sections/Hero.tsx";
import Features from "../components/sections/Features.tsx";
import About from "../components/sections/About.tsx";
import TechStack from "../components/sections/TechStack.tsx";

type Theme = 'light' | 'dark'

function Landing() {

  const [theme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem('theme')
    return savedTheme === 'dark' ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
      <div className="min-h-screen bg-background text-text-primary transition-colors duration-200">

        <Nav links={[
            {href: "#features", title: "Features"},
            {href: "#about", title: "About"},
            {href: "#tech", title: "Tech Stack"}
        ]} />

        <main>

          <Hero />

          <Features />

          <About />

          <TechStack />

        </main>

        <Footer />

      </div>
  )
}

export default Landing
