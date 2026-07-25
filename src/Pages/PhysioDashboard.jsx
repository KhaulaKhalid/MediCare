import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'
import { auth, db } from '../../config/firebase';
import { collection, doc, getDoc, getDocs, onSnapshot, query, updateDoc, where } from 'firebase/firestore';

const PhysioDashboard = () => {

    const [doctor, setDoctor] = useState (null);
    const [appointments, setAppointments] = useState ([]);

  
        // fetchingg doctors data from logged in


    useEffect(() => {
  const fetchDoctor = async () => {
    const user = auth.currentUser;

    if (!user) {
      console.log("No user logged in");
      return;
    }

    try {
      const docRef = doc(db, "users", user.uid);
      const snapshot = await getDoc(docRef);

      if (snapshot.exists()) {
        setDoctor(snapshot.data());
      } else {
        console.log("Doctor document not found");
      }
    } catch (error) {
      console.log(error);
    }
  };

  fetchDoctor();
}, []);

      // fetching appointments of relative doctor

    useEffect (() => {
      if (!doctor) return;

      const q = query (
        collection(db, "appointments"),
        where ("doctorName", "==", doctor.name )
      );

        const unsubscribe = onSnapshot (q, (snapshot) => {
          const data = snapshot.docs.map ((doc) => ( {
            id: doc.id,
            ...doc.data ()
          }))
          setAppointments(data);
        })

        return () => unsubscribe ()
    }, [doctor])

    // handle Accept button//

     const handleAccept = async (id) => {
       try{
         const appointmentRef = doc(db, "appointments", id);

         await updateDoc (appointmentRef, {
          status: "Accepted",
         })
       }
       catch (error) {
        console.log (error);
       }
     }

      //  handle Decline button //

      const handleDecline = async (id) => {
       try{
        const appointmentRef = doc(db, "appointments", id);

        await updateDoc (appointmentRef, {
          status: "Declined"
        })
       }
       catch (error) { 
        console.log (error);
       }
      }


  return (
    <div>

      <div>
        {appointments.map ((appointment) => ( 

          <div key={appointment.id} className="border rounded-lg p-5 shadow">
 
          <h2>{appointment.name}</h2>
          <p> Age: {appointment.age} </p>
          <p> Email: {appointment.email} </p>
          <p> ContactNo: {appointment.contactNo} </p>
          <p> Consultation: {appointment.consultation} </p>
          <p> Day: {appointment.day} </p>
          <p> Time: {appointment.time} </p>
          <p> Address: {appointment.address} </p>
          <p> Status: <span> {appointment.status} </span> </p>

          <button onClick={() => handleAccept(appointment.id)}> Accept </button>
          <button onClick={() => handleDecline(appointment.id)}> Decline </button>            


          </div>
        ))}
      </div>

    </div>
  )
}

export default PhysioDashboard
