import React from 'react'
import SearchDoctor from '../Components/LandingPage/SearchDoctor'
import ServicesPage from './ServicesPage'
import Footer from '../Components/LandingPage/Footer'
import Hero from '../Components/LandingPage/Hero'
import WhyChooseUs from '../Components/LandingPage/Whychooseus'
import Testimonials from '../Components/LandingPage/Testimonial'
import { useNavigate } from 'react-router-dom'
import NavBar from '../Components/About/NavBar'



const Home = () => {
 
  const navigate = useNavigate();
    
  const handleClick = () => {
    navigate ("/Login")
  }

  return (
    <div>
      {/* <div className='bg-blue-400 h-13 flex justify-between items-center text-white font-bold'>
        <p className=' text-2xl pl-7'> MediCare </p>
        <button className='border-2 rounded-2xl w-17 h-9 mr-10' onClick={handleClick} > Login  </button>
      </div> */}

            <NavBar/>
            <Hero />
            <SearchDoctor />
            <ServicesPage />
            <WhyChooseUs />
            <Testimonials />
            <Footer />
    </div>
  )
}

export default Home
 