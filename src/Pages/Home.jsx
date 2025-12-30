import React from 'react'
import Hero from '../Components/Hero.jsx'
import { div } from 'framer-motion/client'
import About from '../Components/About.jsx'

const Home = () => {
  return (
    <div>
      <Hero />
      <About />
    </div>
  )
}

export default Home