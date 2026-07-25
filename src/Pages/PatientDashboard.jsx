import React from 'react'
import PatientSidebar from '../Components/PatientSidebar';
import Header from '../Components/Patient/Header';
import { collection, doc, getDoc, onSnapshot, query, where } from 'firebase/firestore';
import { auth, db } from '../../config/firebase';
import { useState, useEffect } from 'react';
import Card from '../Components/Patient/Card';


const PatientDashboard = () => {
 
    const [userData, setUserData] = useState (null);
    const [appointments, setAppointments] = useState([]);



      //  for fetching patients name to dashboard//

      useEffect ( () => {
      const fetchUser = async () => {
        const user = auth.currentUser;

        if (user) {
          try{
            const userRef = doc(db, "users", user.uid);
            const userSnap = await getDoc(userRef);
            if (userSnap.exists()){
              setUserData(userSnap.data());
            }
          }
          catch (error) {
            console.log(error);    }
        }
      };
      fetchUser ()
    } , []);

      //  for upcoming appointment card//

      
      useEffect(() => {
      const user = auth.currentUser;

         if (!user) return;

          const q = query( collection(db,"appointments"),
           where("patientId","==",user.uid),
           where("status","==","Accepted")
       );

        const unsubscribe = onSnapshot(q,(snapshot)=>{

        const data = snapshot.docs.map(doc=>({ id:doc.id, ...doc.data()
        }));

        setAppointments(data);
    });

        return ()=>unsubscribe();
 
      },[]);

  return (
    <div className='bg-[#DEE8DE]' >

        {/* ------Header-------- */}

            <Header></Header>  
    

        {/* ---------SideBar------- */}

      <div className='flex  '>


         <PatientSidebar></PatientSidebar>


        {/*-------Main Content-----  */}

        <main className=' flex-1 p-6 pl-10 mt-3'>
            <h1 className='text-3xl font-bold text-[#094f54]'> Welcome Back, {userData?.name} ! </h1>
              <p className='mt-1 text-slate-500'> Your Health journey starts today </p>

              
               
               {/* Dashboard */}


               <div className='grid grid-cols-3 gap-8' >


              {/* Upcoming Appointment Card */}

              <div className=' col-span-2'>


                <h2 className="text-xl mt-10 font-semibold text-black"> Upcoming Appointments </h2>

               {appointments.map ((appointment) => (

                <div key={appointment.id} className=" rounded-2xl  shadow-md p-6 mb-2 mt-3 border-0 bg-linear-to-r
                 from-[#054141] via-[#115f61] to-[#0f4345] text-white h-40 " >
  
                     <div className="grid grid-cols-2  gap-x-60">
 
                   <div>
                    <p className='text-2xl font-bold text-white pt-2'> Doctor {appointment.doctorName} </p>
                    <p className='text-gray-300 text-sm'> Physiotherapist </p>
                   </div>

                   <div>
                    <p className=' text-white mt-4 ml-9 text-lg font-medium' > Day: {appointment.day} </p>
                   </div>
                    
                    <div>
                      <p className=' text-white mt-5 font-semibold'> Consultation: {appointment.consultation}  </p>
                     </div>
 
                   <div>
                    <p className=' text-white ml-9  text-lg font-medium -mt-2 '> Time: {appointment.time} </p>
                    </div>

                    
                    <div className=' -mt-4'>
                     <p className="font-medium text-white ml-137  flex gap-2 items-center  "> Status: <span className=" bg-[#1e8f97] text-white px-3 py-1 
                     rounded-full text-sm font-semibold"> 
                    {appointment.status} </span> </p>
                    </div> 

                     
                    </div>

                </div>
               )
              )}
              </div>

              
              {/* Profile */}

             <div className='w-70 ml-15 -mt-2'>
                <div className=  ' bg-white rounded-2xl shadow-md p-6 h-100'  >
                <div className='flex flex-col items-center'>
                  <p className='text-2xl font-bold'>   {userData?.name} </p>
                <p className='text-gray-400'> Patient Profile</p>
                <p className='text-gray-500 -mt-2'> __________________________________ </p>
                </div>
                
                <div className='flex flex-col pt-8 gap-y-5'>
                <p> Age: </p>
                <p> Height: </p>
                <p> Weight: </p>
                <p className=' flex justify-between'> My Health Records 
                  <button className='text-blue-800 mr-2'> view </button>
                </p>
                <p className='-mt-3'> ___________________________________ </p>
                <p className='-mt-1'> Current Treatment </p>
                </div>
    
              </div>
              </div>
       

                       


               {/* Cards  */}

              
                
                   <Card></Card>
                
              

            </div>
        </main>
       

      </div>


    </div>
  )
}

export default PatientDashboard;
