import React from 'react'
import { assets, testimonialsData } from '../assets/assets'
import { motion } from 'motion/react'

function Testimonoials() {
  return (
    <motion.div
        initial={{ opacity: 0, x: 100 }}
        transition={{ duration: 1 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      
      className=' container mx-auto p-14 md:px-20 lg:px-32 w-full overflow-hidden' id='Testimonials'>
          <h1 className='text-2xl md:text-4xl font-bold mb-2 text-center'>Customers <span className='underline underline-offset-4 decoration-1 under font-light'>Testmonials</span></h1>
      <p className='text-gray-500 max-w-80 text-center mx-auto mb-8'>Real stories from those who found home with us</p>
      <div className='flex flex-wrap gap-8 justify-center'>
        {testimonialsData.map((testimonial,index) => {
          return (
            <div key={index} className='max-w-[320px] shadow-gray-300 shadow-lg roundend px-8 py-12 text-center'>
              <img src={testimonial.image} alt={testimonial.alt} className='mx-auto' />
              <h2 className='text-xl text-gray-700 font-medium'>{testimonial.name}</h2>
              <p>{testimonial.title}</p>
              <div className='flex justify-center gap-1 text-red-500 mb-4'>
                {
                 Array.from({length:testimonial.rating},(item,index)=>(<img key={index} src={assets.star_icon} alt='' className='text-center' />))
                }
              </div>
              <p className='text-gray-600'>{ testimonial.text}</p>

            </div>
          )
        })}
      </div>
    </motion.div>
  )
}

export default Testimonoials