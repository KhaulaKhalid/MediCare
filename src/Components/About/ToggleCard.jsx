import { FileTextIcon, Handshake, Hospital, LibraryBig } from 'lucide-react'
import React from 'react'

const ToggleCard = () => {
       

  return (
    <div>
      
      <div >
             
              <div className='h-70 w-115 rounded-3xl bg-gradient-to-br from-[#02606b] via-[#108585] to-[#0e5b5b] '></div>

              <div className="relative h-90 w-130 border-0 rounded-4xl -top-63 ml-10 overflow-hidden bg-gradient-to-br from-[#021d1d] via-[#083536] to-[#03191a]">

                    {/* Smoke */}
            <div className="absolute top- left-5 w-50 h-50 rounded-full bg-cyan-300/10 blur-[70px]" />
            <div className="absolute w-30 h-30 rounded-full bg-emerald-300/10 blur-[80px]" />
            <div className="absolute top-30 right-1 w-60 h-60 rounded-full bg-teal-300/10 blur-[70px]" />
              
             
            <div className=' flex flex-col gap-5 pl-15 w-100 text-white mt-18'>
               <FileTextIcon strokeWidth={0.75} className="text-[#1dacac] w-16 h-16" />
              <h1 className='text-3xl'> No Rushed Diagnoses </h1>
              <p className='text-gray-400 font-semibold text-base'> We never jump to conclusions. Your condition is carefully examined—never guessed. Precision comes from patience. </p>
            
            </div>
            </div>
               
               {/*--------card 2--------- */}
               
                <div className='-mt-57'>

              <div className="relative h-90 w-130 border-0 rounded-4xl  ml-10 overflow-hidden bg-gradient-to-br from-[#021d1d] via-[#083536] to-[#03191a]">

                    {/* Smoke */}
            <div className="absolute top- left-5 w-50 h-50 rounded-full bg-cyan-300/10 blur-[70px]" />
            <div className="absolute w-30 h-30 rounded-full bg-emerald-300/10 blur-[80px]" />
            <div className="absolute top-30 right-1 w-60 h-60 rounded-full bg-teal-300/10 blur-[70px]" />
              
             
            <div className=' flex flex-col gap-5 pl-15 w-100 text-white mt-18'>
               <Hospital strokeWidth={0.75} className="text-[#1dacac] w-16 h-16" />
              <h1 className='text-3xl'> No Cold Treatment </h1>
              <p className='text-gray-400 font-semibold text-base'> We don’t treat you like a case number. The Compassion and understanding are central to the every session.

 </p>
            
            </div>
            </div>
            
            <div className='h-70 w-115 ml-3 -mt-63 rounded-3xl bg-gradient-to-br from-[#02606b] via-[#108585] to-[#0e5b5b] '></div>
                
                </div>
                
               {/* ----------card 3 and 4 */}

               <div className='ml-138 -mt-199' >
                  <div className='h-70 w-115 ml-32 rounded-3xl bg-gradient-to-br from-[#02606b] via-[#108585] to-[#0e5b5b] '></div>

              <div className="relative h-90 w-130 border-0 rounded-4xl -top-63 ml-10 overflow-hidden bg-gradient-to-br from-[#021d1d] via-[#083536] to-[#03191a]">

                    {/* Smoke */}
            <div className="absolute top- left-5 w-50 h-50 rounded-full bg-cyan-300/10 blur-[70px]" />
            <div className="absolute w-30 h-30 rounded-full bg-emerald-300/10 blur-[80px]" />
            <div className="absolute top-30 right-1 w-60 h-60 rounded-full bg-teal-300/10 blur-[70px]" />
              
             
            <div className=' flex flex-col gap-5 pl-15 w-100 text-white mt-18'>
               <Handshake strokeWidth={0.75} className="text-[#1dacac] w-16 h-16" />
              <h1 className='text-3xl'> No Jargon Overload </h1>
              <p className='text-gray-400 font-semibold text-base'> We don’t confuse with complex terms. Every part of your treatment is explained clearly—so you always feel informed. </p>
            
            </div>
            </div>   
               </div>


                {/*  */}

                 <div className='ml-138 -mt-65'>                  

              <div className="relative h-90 w-130 border-0 rounded-4xl mt-7 ml-10 overflow-hidden bg-gradient-to-br from-[#021d1d] via-[#083536] to-[#03191a]">

                    {/* Smoke */}
            <div className="absolute top- left-5 w-50 h-50 rounded-full bg-cyan-300/10 blur-[70px]" />
            <div className="absolute w-30 h-30 rounded-full bg-emerald-300/10 blur-[80px]" />
            <div className="absolute top-30 right-1 w-60 h-60 rounded-full bg-teal-300/10 blur-[70px]" />
              
             
            <div className=' flex flex-col gap-5 pl-15 w-100 text-white mt-18'>
               <LibraryBig strokeWidth={0.75}  className="text-[#1dacac] w-16 h-16" />
              <h1 className='text-3xl'> No Missed Details </h1>
              <p className='text-gray-400 font-semibold text-base'> We never overlook your progress. Every milestone is recorded and reviewed to ensure steady, safe healing.  </p>
            
            </div>
            </div>

             <div className='h-70 w-115 ml-32 -mt-63 rounded-3xl bg-gradient-to-br from-[#02606b] via-[#108585] to-[#0e5b5b] '></div>
                 </div>
             
             
             </div>
          
             


    </div>
  )
}

export default ToggleCard
