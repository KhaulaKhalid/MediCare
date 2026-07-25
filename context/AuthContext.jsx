
import firebase from "firebase/compat/app";
import { useEffect } from "react";
import { useState } from "react";
import { createContext } from "react";
import { auth } from "../config/firebase";



export const AuthContext = createContext ({
    user:null,
});

const AuthContextWrapper = ( {children}) => {
       
    const [user, setUser] = useState (null)

    useEffect (()=> {
        const unsubscribe = auth.onAuthStateChanged (async (firebaseUser) =>{
            if (firebaseUser) {

            } else {
                setUser(null);
            }
        })

        return () => {
            unsubscribe ();
        }
    }, 
    [])

    return (
        <AuthContext.Provider value={{user, setUser}}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthContextWrapper