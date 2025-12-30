import React from 'react'

const About = () => {
  return (
    
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true }}
      id='about'
      className= 'py-20 bg-gray-900 '
      >
        <div className='caontainer mx-0 px-6'>

        </div>

    </motion.div>
  )
}

export default About