import { nav } from 'framer-motion/client'
import React from 'react'
import { FaBars, FaXmark } from 'react-icons/fa6'

const Navbar = () => {
  const [showMenu, setShowMenu] = React.useState(false);
  return (
    <nav className='fixed w-full z-50 bg-dark-100/90 backdrop-blur-sm py-4 px-8 shadow-lg'>
        <div className='container mx-auto flex justify-between items-center'>
            <div>

                <a href="#" className='text-3xl font-bold text-white'>ALIF
                    <span className='text-purple-600'>Rahman</span>
                    <div className='w-4 h-4 bg-purple-600 rounded-full'>

                    </div>
                </a>
            </div>
            {/*Mobile Menu*/}
            {showMenu && (
              <div className='md:hidden mt-4 bg-dark-300 h-screen rounded-lg p-4 flex flex-col space-y-4 text-center justify-center'>
                          <a href="#home" className='relative text-white/80 transition duration-300 hover:text-purple-600 group'>
                <span>Home</span>
                <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full'></span>
              </a>

              <a href="#about" className='relative text-white/80 transition duration-300 hover:text-purple-600 group'>
                <span>About</span>
                <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full'></span>
              </a>

              <a href="#skill" className='relative text-white/80 transition duration-300 hover:text-purple-600 group'>
                <span>Skills</span>
                <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full'></span>
              </a>

              <a href="#projects" className='relative text-white/80 transition duration-300 hover:text-purple-600 group'>
                <span>Projects</span>
                <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full'></span>
              </a>

              <a href="#experiences" className='relative text-white/80 transition duration-300 hover:text-purple-600 group'>
                <span>Experiences</span>
                <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full'></span>
              </a>

              <a href="#contract" className='relative text-white/80 transition duration-300 hover:text-purple-600 group'>
                <span>Contact</span>
                <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full'></span>
              </a>

              </div>
            )
          }
            <div className='hidden md:flex space-x-10'>
              <a href="#home" className='relative text-white/80 transition duration-300 hover:text-purple-600 group'>
                <span>Home</span>
                <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full'></span>
              </a>

              <a href="#about" className='relative text-white/80 transition duration-300 hover:text-purple-600 group'>
                <span>About</span>
                <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full'></span>
              </a>

              <a href="#skill" className='relative text-white/80 transition duration-300 hover:text-purple-600 group'>
                <span>Skills</span>
                <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full'></span>
              </a>

              <a href="#projects" className='relative text-white/80 transition duration-300 hover:text-purple-600 group'>
                <span>Projects</span>
                <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full'></span>
              </a>

              <a href="#experiences" className='relative text-white/80 transition duration-300 hover:text-purple-600 group'>
                <span>Experiences</span>
                <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full'></span>
              </a>

              <a href="#contract" className='relative text-white/80 transition duration-300 hover:text-purple-600 group'>
                <span>Contact</span>
                <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all duration-300 group-hover:w-full'></span>
              </a>
            </div>
              <div className='md:hidden'>
                {
                  showMenu ? 
                    <FaBars onClick={()=>setShowMenu(!showMenu)} className='text-2xl cursor-pointer'/>:
                    <FaXmark className='text-2xl cursor-pointer' />

         }
        </div>

        </div>
     
    </nav>
  )
}

export default Navbar