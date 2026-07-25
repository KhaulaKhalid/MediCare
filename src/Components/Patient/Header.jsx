import React, { useState } from 'react'
import AppointmentForm from '../AppointmentForm'

const Header = () => {

   const [showForm, setShowForm] = useState (false)

   const openForm = () => {
     setShowForm (true);
   }
    
   const closeForm = () => {
    setShowForm (false);
   }

  return (
    <div>
      <div className='bg-[#063e3e]  h-18 flex gap-260 items-center text-white'>
               <h1 className="text-3xl font-bold ml-8 mt-2"> MediCare </h1>
            <button  onClick={openForm}  className="text-lg font-semibold hover:bg-[#1e8f97] w-50
             h-10 border-0 rounded-2xl  "> Book Appointments </button>
        </div>
       
      {showForm && <AppointmentForm closeForm= {closeForm} ></AppointmentForm> }
        
    </div>
  )
}

export default Header
