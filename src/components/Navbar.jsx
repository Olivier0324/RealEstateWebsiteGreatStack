import React, { useEffect, useState } from 'react'
import { assets } from '../assets/assets'

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow='hidden'
        }
        else {
           document.body.style.overflow='auto'   
        }

        return () => {
           document.body.style.overflow='auto'   
            
        }
    },[isOpen])
  return (
      <div className='absolute top-0 left-0 w-full'>
          <nav className='container mx-auto flex justify-between items-center px-6  py-4 md:px-20 lg:px-32 bg-transparent'>
              <img src={assets.logo} alt="" />
          <ul className='hidden md:flex gap-7 text-white'>
              <a href="#Header" className='cursor-pointer hover:text-gray-300'>Home</a>
              <a href="#About" className='cursor-pointer hover:text-gray-300'>About</a>
              <a href="#Projects" className='cursor-pointer hover:text-gray-300'>Projects</a>
              <a href="#Testimonials" className='cursor-pointer hover:text-gray-300'>Testmonials</a>
          </ul>
              <button className='hidden md:block bg-white px-8 py-2 rounded-full hover:bg-blue-400 hover:border-hidden hover:text-white cursor-pointer transition-all hover:border hover:border-white overflow-hidden'>Sign Up</button>
              <img src={assets.menu_icon} alt="" className='md:hidden w-7' onClick={() => {
                  setIsOpen(true)
              }}/>
          </nav>
          {/* ---- Menu for mobile devices--- */}
          
          <div className={`md:hidden overflow-hidden  ${isOpen?'w-full fixed ':'h-0 w-0 '} right-0 top-0 bottom-0 bg-white transition-all`}>
              <div className='flex justify-end p-6 cursor-pointer'>
                  <img src={assets.cross_icon} className='w-6' alt="" onClick={() => {
                      setIsOpen(false)
                  }} />
          </div>
            <ul className=' flex flex-col items-center mt-5 px-5 text-lg font-medium'>
              <a onClick={() => {
                      setIsOpen(false)
                  }} href="#Header" className='cursor-pointer py-2 px-4 rounded-full'>Home</a>
              <a onClick={() => {
                      setIsOpen(false)
                  }} href="#About" className='cursor-pointer py-2 px-4 rounded-full'>About</a>
              <a onClick={() => {
                      setIsOpen(false)
                  }} href="#Projects" className='cursor-pointer py-2 px-4 rounded-full'>Projects</a>
              <a onClick={() => {
                      setIsOpen(false)
                  }} href="#Contact" className='cursor-pointer py-2 px-4 rounded-full'>Testmonials</a>
          </ul>
          </div>
    </div>
  )
}

export default Navbar 