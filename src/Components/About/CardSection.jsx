import { Switch } from 'antd'
import { FileTextIcon, Handshake, Hospital, LibraryBig } from 'lucide-react'
import React, { useState } from 'react'
import ToggleCard from './ToggleCard'
import OriginalCard from './OriginalCard'

const CardSection = () => {
      const [showToggleCard, setShowToggleCard] = useState (false);

      const onChanged = (checked) => {
         setShowToggleCard ( checked );
      }

  return (

    <div>

      {/* -------3rd Section----------- */}

         <div className='bg-[#DEE8DE] h-340'>

          <div className='flex flex-col items-center pt-20' >
            <p className='flex pt-3 text-[#37AAB2]'>
               ___________ 
               <p className='border-0 rounded-full bg-[#37AAB2] w-4 h-4 text-[#37AAB2] mt-2.5 '>-</p>
               <p className='pl-4 pt-2 text-[13px] text-gray-700 font-semibold' > Guided by Proven Methods </p>
            </p>

             <h1 className='text-[42px] text-center pt-5 '> Intentional <span className='text-[#37AAB2]'> Physiotherapy Practicing </span> What
              <br /> Heals, <span className='text-[#37AAB2]'> Avoiding What </span> Harms </h1>

             <div className='flex gap-5 mt-11 justify-center items-center boder-0 rounded-4xl bg-white w-100 h-19'>
              <p className='text-[#37AAB2] text-[18px]'> What We Are </p>
              <Switch onChange={onChanged}></Switch>
              <p> What we Are Not </p>
             </div>
         
          </div>


                {/* --------Card------  */}

             <div className='ml-46 mt-15'>

                {showToggleCard ? ( <ToggleCard/> ) : ( <OriginalCard/>)  }

             </div>
          

            
         </div>




    </div>
  )
}

export default CardSection
