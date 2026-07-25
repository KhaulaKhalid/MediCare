import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyC4OmRXdzMdaLXAtSgHbyqSu9VW78Oo9RM",
  authDomain: "physioconnect-38d14.firebaseapp.com",
  projectId: "physioconnect-38d14",
  storageBucket: "physioconnect-38d14.firebasestorage.app",
  messagingSenderId: "377571731988",
  appId: "1:377571731988:web:202dfb3c0d730632ce9501",
  measurementId: "G-GG6VHNJ2D8"
};


const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db = getFirestore(app);