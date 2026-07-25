import { signOut } from "firebase/auth";
import { LogOut } from "lucide-react";
import { auth } from "../../config/firebase";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import {AuthContext} from '../../context/AuthContext'



const PatientSidebar = () => {

      const navigate = useNavigate ();
      const {setUser} = useContext (AuthContext)

     const handleLogout = async () => {
       try{
         await signOut(auth);
         setUser (null);
         navigate ("/login")
       }
       catch (error) {
        console.log (error)
       }
     }


  return (
    <div className= " flex flex-col bg-[#063e3e] w-50 h-screen mt-0.4 shrink-0 justify-between ">
       

        <div className="flex flex-col gap-7 mt-10 p-5 text-slate-200 font-medium pl-5 ">

        <p className="hover:bg-[#1e8f97] rounded pl-2"> Dashboard </p>
        <p className="hover:bg-[#1e8f97] rounded pl-2"> My appointments </p>
        <p className="hover:bg-[#1e8f97] rounded pl-2"> Find Professionals </p>
        <p className="hover:bg-[#1e8f97] rounded pl-2"> Favourites </p>
        <p className="hover:bg-[#1e8f97] rounded pl-2"> Messages </p>
        <p className="hover:bg-[#1e8f97] rounded pl-2"> Notifications </p>
        <p className="hover:bg-[#1e8f97] rounded pl-2"> Medical Records </p>
        <p className="hover:bg-[#1e8f97] rounded pl-2"> My Profile </p>
        </div>
         
         <button
        onClick={handleLogout}
        className="flex items-center space-x-1.5 text-white hover:text-sky-800 pl-7 mb-5 rounded-lg  "
      >
        <LogOut size={18} /> <span>Logout</span>
      </button>

    </div>
  )
}

export default PatientSidebar;

