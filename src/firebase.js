import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAVmheLFP3opH4LZIUX3N8gxGAEXh0bkHw",
  authDomain: "movie-app-89f6f.firebaseapp.com",
  projectId: "movie-app-89f6f",
  storageBucket: "movie-app-89f6f.appspot.com",
  messagingSenderId: "15053692000",
  appId: "1:15053692000:web:b47f90a1871bff9aeff705",
  measurementId: "G-ME7CW5N0JF"
};

const app = initializeApp(firebaseConfig);
console.log("FIREBASE LOADED:", app.options);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
