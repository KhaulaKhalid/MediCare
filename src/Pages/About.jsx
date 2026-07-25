import React from 'react'
import doctor1 from "../assets/doctor1.png"
import physio from "../assets/physio.jpg"
import nursing1 from "../assets/nursing1.png"
import physio2 from "../assets/physio2.png"
import tape from "../assets/tape.jpg"
import nurse1 from "../assets/nurse1.jpg"
import { Slider, Switch } from 'antd'
import { FileTextIcon } from 'lucide-react'
import CardSection from '../Components/About/CardSection'
import Footer from '../Components/LandingPage/Footer'
import "../About.css"
import NavBar from '../Components/About/NavBar'



const About = () => {
  return (
    
<div>
        
        <NavBar/>

      {/* ---------- ABOUT ----------- */}

             <div className='relative h-60 overflow-hidden bg-gradient-to-br from-[#021d1d] via-[#083536] to-[#03191a]'>
              
              {/*----------Glow-----  */}
              <div className='absolute -mt-40 -right-32 w-[700px] h-[700px] rounded full bg-cyan-300/10 blur-[90px]' />

              {/* -----smoke----- */}
              
              <div className='absolute mt-10 ml-20 w-80 h-80 rounded-full bg-cyan-300/10 blur-[80px]' />
              <div className="absolute bottom-0 right-40 w-96 h-96 rounded-full bg-emerald-300/10 blur-[90px]" />
               <div className="absolute top-20 right-10 w-60 h-60 rounded-full bg-teal-300/10 blur-[70px]" />

               <div className=' flex h-full flex-col justify-center items-center text-white'>
                <h1 className="text-6xl font-bold">  About Us </h1>
                <p className="mt-3 text-lg text-gray-200"> Home / About Us </p>
               </div>

             </div>
               

       
       {/*--------1st Section--------  */}

       <div className='flex bg-[#DEE8DE] h-180'>
         
        {/* ---------Pictures Section------- */}

        <div className='grid grid-cols-3 grid-rows-2 pl-13 mt-24 '>
         
         <div className='col-span-2 row-span-2 ml-15' >
          <img src={doctor1} className=' h-130 w-100 border-0 rounded-3xl' /> 
          </div>

          <div className='flex flex-col gap-5 -ml-7 '>
          <img src={physio} className=' w-78 h-70 border-0 rounded-3xl' /> 
          <img src={nursing1} className='w-78 h-59 border-0 rounded-3xl' />
          </div>

          <div className='w-40 h-40 pt-5 border-16 border-[#DEE8DE] rounded-full bg-[#063434] flex flex-col text-center text-white
          -mt-32 -ml-30'>
            <h1 > 18+  </h1>
            <p> Years of Experience </p>
          </div>

          
        </div>

        {/*-----------Description----------   */}

        <div className='w-1/2 pl-15 pr-27 mt-27' >
             
             <p className='flex pt-3 text-[#37AAB2]'>
               ___________ 
               <p className='border-0 rounded-full bg-[#37AAB2] w-4 h-4 text-sky-700 mt-2.5 '>-</p>
               <p className='pl-4 pt-2 text-[13px] text-gray-700 font-semibold' > OUR TRUSTED SUPPORT </p>
            </p>

          <h1 className='text-[42px]  pt-5'> Passionate About <span className='text-[#37AAB2]'> Providing Expert Care </span> And Support </h1>

           <p className='font-medium text-gray-500 pt-7'>
            Behind every successful recovery is a physiotherapist’s passion for care,
             relentless support, and expert guidance relieving pain, and changing lives beyond treatment.
           </p>
          
           <p className='font-bold text-[16px] text-gray-700 pt-7'>
            True Healing Comes From More Than Treatments—It’s Built On Trust, Patience, And Compassion, 
            Reflected In Each Small Victory And Ongoing Encouragement.Effective Care Goes Beyond Treatment.
           </p>

           <button className='bg-[#33A9B1] h-12 w-40 mt-10 rounded-4xl text-white text-[17px] '> Learn More </button>
        </div>

       </div>


                 {/* ---------Middle Section--------- */}
                 <div>
                    <div className='relative h-205 overflow-hidden bg-gradient-to-br from-[#021d1d] via-[#083536] to-[#03191a]'>
              
              {/*----------Glow-----  */}
              <div className='absolute -mt-40 -right-32 w-[700px] h-[700px] rounded full bg-cyan-300/10 blur-[90px]' />

              {/* -----smoke----- */}
              
              <div className='absolute mt-10 ml-20 w-80 h-80 rounded-full bg-cyan-300/10 blur-[80px]' />
              <div className="absolute bottom-0 right-40 w-96 h-96 rounded-full bg-emerald-300/10 blur-[90px]" />
               <div className="absolute top-20 right-10 w-60 h-60 rounded-full bg-teal-300/10 blur-[70px]" />
          

               <div className='flex '>
                
               {/*-------picture-------*/}

               <div className='w-1/2 ml-29 mt-26 '>
               <div className='flex flex-row gap-5 ' >
                <img src={physio2} className='h-90 w-80 border-0 rounded-2xl'/>
                <img src={tape} className='h-90 w-80 border-0 rounded-2xl ' />
               </div>
               <div>
                <img src={nurse1} className='h-60 w-165 object-cover border-0 rounded-2xl mt-5'  />
               </div>
               </div>

               {/* -------Written------ */}
 
                <div className='w-1/2 pl-15 pr-27 mt-22 text-white'>
                  <p className='flex pt-3 text-[#37AAB2]'>
               ___________ 
               <p className='border-0 rounded-full bg-[#37AAB2] w-4 h-4 text-[#37AAB2] mt-2.5 '>-</p>
               <p className='pl-4 pt-2 text-[13px] text-white font-semibold' > EXCELLENCE IN CARE </p>
            </p>

              <h1 className='text-[40px] pt-3'> Why Our <span className='text-[#37AAB2]'> Physiotherapy & Nursing Clinic </span> Stands Out </h1>
               <p className='font-semibold pt-4'>
              We’re Committed To Delivering More Than Just Care — We Focus On Personalized Healing </p>

             
                   {/*-------slider------  */}

                    <div className='flex flex-col gap-1 mt-12 text-white text-[24px]'>

                  <p> Care & Patience </p>
                  <Slider defaultValue={93} className='w-150' />

                  <p className='pt-4 '> Honest Conversation </p>
                  <Slider defaultValue={95} className='w-150' />

                  <p className='pt-4'> Specialized Experience </p>
                  <Slider defaultValue={96} className='w-150' />

                  <button className='w-55 h-12 mt-7 border text-base font-semibold border-white rounded-4xl'> Book This Service </button>
                  
                </div>
             
                </div>
                 


               </div>

             </div>
                 </div>
  
               {/*------------Card Section--------  */}
                 <CardSection></CardSection>

                 {/* testimonials

                 <Testimonials></Testimonials> */}

                 <Footer></Footer>

    </div>

  )
}

export default About
