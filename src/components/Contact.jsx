import React from 'react'
import { motion } from "motion/react"

function Contact() {
  return (
    <motion.div
        initial={{ opacity: 0, x: -200 }}
        transition={{ duration: 1 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      
      className='text-center p-6 py-20 lg:px-32 w-full overflow-hidden bg-blue-50' id='Contact'>
      <h1 className='text-2xl md:text-4xl font-bold mb-2 text-center'>Contact <span className='underline underline-offset-4 decoration-1 under font-light'>With us</span></h1>
      <p className='text-gray-500 max-w-80 text-center mx-auto mb-8'>Ready to Make a Move? Let's Build Your Future Together</p>
      <form >
        <div className='flex flex-wrap gap-y-4 w-full'>
          <div className='w-full md:w-1/2 text-left'>
            <label htmlFor="name" className='block'>Your Name</label>
            <input className='w-full  border border-gray-300 py-3 px-4 rounded mt-3 focus:outline-hidden' type="text" name="name" id="name" required placeholder='Enter Your name' autoComplete='off'/>
          </div>
          <div className='w-full md:w-1/2 text-left md:pl-4'>
            <label htmlFor="email" className='block'>Your Email</label>
            <input className='w-full border border-gray-300 py-3 px-4 rounded mt-3 focus:outline-hidden' type="email" name="name" id="name" required placeholder='Enter Your Email' autoComplete='off'/>
          </div>
          <div className='w-full  text-left'>
            <label htmlFor="message" className='block'>Your Message</label>
            <textarea name="message" id="message" className='w-full border min-h-4 border-gray-300 py-3 px-4 rounded mt-3 focus:outline-hidden '></textarea>
          </div>
        </div>
        <button className='bg-blue-600 text-white py-2 px-12 mb-10 rounded mt-4 '>Send Message</button>
      </form>
    </motion.div>
  )
}

export default Contact