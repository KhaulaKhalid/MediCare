import React, { useState } from 'react'
import { auth, db } from '../../config/firebase'
import { addDoc, collection, getDocs, query, serverTimestamp, where } from 'firebase/firestore'
import { Select } from 'antd'
import { useEffect } from 'react'

const AppointmentForm = ({closeForm}) => {
    const [name, setName] = useState ("")
    const [age, setAge] = useState ("") 
    const [email, setEmail] = useState ("")   
    const [contactNo, setContactNo] = useState ("") 
    const [doctorName, setDoctorName] = useState ("") 
    const [consultation, setConsultation] = useState ("") 
    const [time, setTime] = useState ("") 
    const [day, setDay] = useState ("") 
    const [address, setAddress] = useState ("") 

    const [doctors, setDoctors] = useState([]);



      useEffect(() => {
  const fetchDoctors = async () => {
    const q = query(
      collection(db, "users"),
      where("role", "==", "Physiotherapist")
    );

    const snapshot = await getDocs(q);

    setDoctors(
      snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
    );
  };

  fetchDoctors().catch(console.error);
}, []);



    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
          const user = auth.currentUser;
          
          if (!user) {
            alert ("please login first");
            return;
          }
          
          await addDoc(collection(db, "appointments"), {
            patientId: user.uid,
            name,
            age,
            email,
            contactNo,
            doctorName: doctorName,
            consultation,
            day,
            time,
            address,

            status: "Pending",
            createdAt: serverTimestamp ()
          })
           
          alert ("Appointment Submitted Sucessfully");

          setName ("");
          setAge ("");
          setEmail ("");
          setContactNo ("");
          setDoctorName ("");
          setConsultation ("");
          setDay ("");
          setTime ("");
          setAddress ("");

          closeForm ();
        }
        catch (error){
        console.log(error);
      }
        
    }

     const handleCancel = () => {
        closeForm ();
     }

    const handleNameChange = (e) => setName (e.target.value)


  return (
    <div className='fixed inset-0 z-50 flex justify-center items-center  '>
      
      <div className='absolute inset-0 bg-black/80 '>

        
            {/* --------form----------- */}
       <div className='flex justify-center items-center mt-10 '>          
      <div className='relative w-150 h-125 bg-[#DEE8DE] p-10 border-0 rounded-2xl shadow-xl shadow-cyan-950 '>
      
        <form className='flex flex-col  '>

            <h1 className='text-center text-2xl font-bold font-sans text-cyan-950'> Book Your Appointment </h1>

             
                  
                  {/*-------------Name and Age --------------  */}

               <div className='flex mt-8  font-semibold text-lg text-cyan-950'> 

              <div>
                 <label htmlFor=""> Name: </label>
             <input onChange={handleNameChange} value={name} type="text" className='border rounded w-60 h-9 
              mt-1.5' />
              </div>
            
             <div>
              <label htmlFor=""> Age: </label>
             <input onChange={(e) => setAge (e.target.value)}   type="text" className='border rounded w-60 h-9
             mt-1.5 '  />
             </div>

             </div>
  
                     {/* -------------------Email and Contact----------- */}

            <div className='flex mt-3 gap-3 font-semibold text-lg text-cyan-950'>

             <div>
                <label htmlFor=""> Email </label>
             <input onChange={(e) => setEmail (e.target.value)} type="text" className='border rounded w-60 h-9 
              mt-1.5' />
             </div>

             <div className='ml-4'>
              <label htmlFor="">  Contact No </label>
             <input onChange={(e) => setContactNo (e.target.value)}  type="text" className='border rounded w-60 h-9 
              mt-1.5'  />

             </div>
            </div>

                   {/* -------------Consultation and day------------ */}

            <div className='flex mt-3 gap-8 font-semibold text-lg text-cyan-950'>

             <div>
              <label htmlFor=""> Consultation </label>
             
              <Select placeholder="Select Physiotherapist"  value={doctorName}
             onChange={(value) => setDoctorName(value)}
                 className='border rounded w-60 h-9 
              -mt-1.5'
                 >

              {doctors.map((doctor) => (
              
              <Select.Option  key={doctor.uid} value={doctor.name} className='border rounded w-60 h-9 
              -mb-1.5'  >
              {doctor.name}
              </Select.Option>
               ))}
               </Select>
             </div>


              <div className=' mr-7'>
                  <label htmlFor=""> Day </label>
             <input onChange={(e) => setDay (e.target.value)}  type="date"  className='border rounded w-60 h-9 
              mt-1.5' />
              </div>
           

            </div>
           
                     {/* ------------Time and address-------------- */}

             <div className='flex mt-3 gap-8 font-semibold text-lg text-cyan-950'>

              <div>
                <label htmlFor=""> Timing </label>
             <input onChange={(e) => setTime (e.target.value)}  type="time"  className='border rounded w-60 h-9 
              mt-1.5' />
              </div>

               <div>
                <label htmlFor=""> Address </label>
             <input onChange={(e) => setAddress (e.target.value)}  type="text" className='border rounded w-60 h-9 
              mt-1.5'  />
             
             </div>
             
               </div>


              <div className='flex gap-2 mt-6 justify-center font-bold'>
                <button className='w-20 h-7.5 text-cyan-950  rounded hover:bg-[#1e8f97]' type='submit' onClick={handleSubmit}> Submit </button>
             <button className='w-20 h-7.5 text-cyan-950 rounded hover:bg-[#1e8f97]' type='button' onClick={handleCancel}> Cancel </button> 
             </div>  


        </form>
      </div>
</div>

      </div>
    </div>
  )
}

export default AppointmentForm
