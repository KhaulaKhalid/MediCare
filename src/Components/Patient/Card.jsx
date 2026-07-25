import React from 'react'
import appointment from '../../assets/appointment.png'
import pending from '../../assets/pending.png'
import completed from '../../assets//completed.png'

const Card = () => {
   
const cardData = [
    {
        name: "Appointments",
        src: appointment,
    },
    {
        name: "Pending",
        src: appointment ,  
    },
    {
        name: "Completed",
         src: appointment ,
    },
]
     
  return (
    <div className='flex flex-row gap-8 justify-center ml-20 w-155 h-30 -mt-30 '>   
        {cardData.map ((data) =>  (

          <div className='bg-white rounded-2xl shadow-md hover:shadow-xl p-6 w-40 flex flex-col items-center 
          border border-gray-100'>
          
            <img src={data.src} className="w-10 h- object-contain mb-4" />
            <p className="text-medium font-semibold text-gray-800"> {data.name} </p>
             
          </div>
        )
        )}
      
    </div>
  )
}

export default Card

   
