import React from 'react'
import { assets } from '../assets/assets'

function Footer() {
  return (
      <div className='py-10 px-4 md:px-20 lg:px-32 bg-gray-900 overflow-hidden' id='Footer'>
          <div className=' container mx-auto flex flex-col md:flex-row items-start justify-between'>
              <div className='w-full mb-8 md:w-1/3 md:mb-0'>
                  <img src={assets.logo_dark} alt="" />
              <p className='text-gray-400 mt-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto minus itaque expedita sed sunt! Nihil, totam dicta quas quam quo minus, deserunt, dolores ducimus a officia iusto architecto vero alias.</p>
              </div>
              <div>
                  <h3 className='text-white text-lg font-bold  mb-4'>Company</h3>
                  <ul className='text-gray-400 flex gap-1 flex-col'>
                      <li><a href="#Header" className='hover:text-white ease-in-out transition-colors duration-500'>Home</a></li> 
                      <li><a href="#About" className='hover:text-white ease-in-out transition-colors duration-500'>About</a></li> 
                      <li><a href="#Projects" className='hover:text-white ease-in-out transition-colors duration-500'>Projects</a></li> 
                      <li><a href="#Testimonials" className='hover:text-white ease-in-out transition-colors duration-500'>Testimonials</a></li> 
                      <li><a href="#Contact" className='hover:text-white ease-in-out transition-colors duration-500'>Contact</a></li> 
                      <li><a href="#">Privacy policy</a></li>
                   
                  </ul>
               </div>
              <div className='w-full md:w-1/3'>
                  <h3 className='text-white text-lg font-bold  mb-4'>Subscribe to our news letter</h3>
                  
                  <p className='text-gray-400 max-w-80  mb-4'>Subscribe to our news, articles and recources sent to your inbox weekly</p>
                  <div>
                      <input type="email" name="email" id="email" placeholder='Enter your email' className='bg-gray-800 text-gray-400 placeholder:text-gray-400 focus:outline-hidden py-2 px-4 rounded w-full md:w-auto md:mr-2' />
                      <button className='bg-blue-500 text-white px-4 py-2 w-full mt-4 md:w-auto md:mt-0 cursor-pointer hover:bg-blue-400 transition-all duration-500 rounded'>Subscribe</button>
                  </div>
              </div>
          </div>
          <div className='text-center text-gray-500 border-t border-gray-700 mt-10 py-4'>
              Copyright {new Date().getFullYear()} &copy; LittleTechie. All Right Reserved
        </div>
    </div>
  )
}

export default Footer