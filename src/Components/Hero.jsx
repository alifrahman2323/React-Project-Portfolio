import React from 'react'
import { motion } from 'framer-motion'
import {assets} from '../assets/assets'

const Hero = () => {
  return (
    <motion.section
      id="home"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true }}
      className="min-h-screen flex items-center pt-20 pb-20"
    >
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between">

        {/* Text */}
        <div className="md:w-1/2 mb-10 md:mb-0 space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white">
            Hi, I'm <span className="text-purple-600">ALIF RAHMAN</span>
          </h1>

          <h2 className="text-2xl md:text-4xl font-semibold mb-6 text-white ">
            <span className="typewriter text-white">
              Full Stack Developer
            </span>
          </h2>

          <p className="text-white/70 text-lg leading-relaxed max-w-xl">
            I create stunning web experiences with modern technologies and innovative design.
          </p>
          <div className='flex space-x-4 gap-4 pt-4'>
            <a href="#projects" className='px-6 py-3 bg-purple-600 rounded-lg font-medium hover:bg-purple-700 transition duration-300'>View work</a>
            <a href="#contact" className='px-6 py-3 border border-purple-600 rounded-lg font-medium hover:bg-purple-700 transition decoration-purple-300'>Contact Me</a>
          </div>
        </div>
        {/* right side image */}
        <div className='md:w-1/2 flex justify-center'>
        <div className='relative w-64 h-64 md:w-80 md:h-80'>
          <div className='abasolute inset-0 rounded-full bg-linear-to-r from-purple-600 to-pink-500 animate-pulse-slow opacity-70'>
            <motion.img
            animate = {{y:[0, -20, 0]}} 
            transition={{
              duration: 4,
              repeat: Infinity,
              repeatType: 'loop',
              ease: 'easeInOut'

            }}
            className='relativ rounded-full w-64 h-64 md:w-80 md:h-80 object-cover z-10 animate-float'
            src={assets.profileImg} alt='Profile'/>


          </div>

        </div>

        </div>

    

      </div>
    </motion.section>
  )
}

export default Hero
