import { useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import { projectsData } from '../assets/assets'
import { motion } from "motion/react"


function Projects() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [cardsToshow, setCardsToshow] = useState(1);
    useEffect(() => {
        const updateCardsToShow = () => {
            if (window.innerWidth >= 1024) {
             setCardsToshow(projectsData.length)
            }
            else {
             setCardsToshow(1)
                
            }
             }
            updateCardsToShow()
            window.addEventListener('resize', updateCardsToShow)
            return () => {
                return  window.removeEventListener('resize', updateCardsToShow)
            }
   
},[])

    function nextProject() {
        setCurrentIndex(
            (prevIndex)=>(prevIndex+1)% projectsData.length
        )
    }
    function prevProject() {
        setCurrentIndex(
            (prevIndex)=>prevIndex === 0 ? projectsData.length -1: prevIndex -  1
        )
    }
  return (
      <motion.div
        initial={{ opacity: 0, x: -200 }}
        transition={{ duration: 1 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      
          className='w-full m-auto  p-14 md:px-20 lg:px-32 bg-blue-50 ' id='Projects'>
            <h1 className='text-2xl md:text-4xl font-bold mb-2 text-center'>Projects <span className='underline underline-offset-4 decoration-1 under font-light'>Completed</span></h1>
          <p className='text-gray-500 max-w-80 text-center mb-8 mx-auto'>Passion about Properties, Dedicated to your vison</p>
          
          {/* SLIDER BUTTON*/}
          <div className='flex items-center justify-end mb-8'>
              <button className='p-3 bg-gray-200 rounded  cursor-pointer mr-4'>
                  <img src={assets.left_arrow} alt="Previous" aria-label='Previous Project' onClick={prevProject}/>
              </button>
              <button className='p-3 bg-gray-200 rounded  cursor-pointer'> 
                  <img src={assets.right_arrow} alt="Next" aria-label='Next Project' onClick={nextProject }/>
              </button>
          </div>
          {/*Project container slider  */}
          <div className='overflow-hidden'>
              <div className='flex gap-8 transition-transform duration-600 ease-in-out'
                  style={{
                  transform:`translateX(-${(currentIndex*100/cardsToshow)}%)`
              }}
              >
                  {
                      projectsData.map((project, index) => {
                          return <div key={index} className='relative flex-shrink-0 w-full sm:w-1/4'>
                              <img src={project.image} alt={project.title} className='rounde h-auto w-full' />
                              <div className='absolute right-0 left-0 bottom-5 flex justify-center'>
                                  <div className='inline-block bg-white w-3/4 px-4 py-2 shadow-md'>
                                      <h2 className='text-xl font-bold text-gray-800'>{project.title}</h2>
                                      <p className='text-sm text-gray-500'>{project.price} <span className='px-1'>|</span>{ project.location}</p>
                                  </div>  
                              </div>

                          </div>
                      })
                  }
              </div>
          </div>

    </motion.div>
  )
}

export default Projects