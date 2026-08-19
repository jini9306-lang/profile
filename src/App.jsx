import React from 'react'
// import './font.css'
import './App.css'
import Header from './assets/components/Header'
import Hero from './assets/components/Hero'
import Keywords from './assets/components/Keywords'
import Works from './assets/components/Works'
import TechStack from './assets/components/TechStack'
import About from './assets/components/About'
import Contact from './assets/components/Contact'

const App = () => {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <Keywords />
        <Works />
        <TechStack />
        <About />
        <Contact />
      </main>
    </>
  )
}

export default App
