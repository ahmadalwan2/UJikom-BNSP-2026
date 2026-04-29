import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDlZc5DMftqhJ0ErA2_25UvoXcfYr0R-n8",
  authDomain: "ujikom-bnsp.firebaseapp.com",
  projectId: "ujikom-bnsp",
  storageBucket: "ujikom-bnsp.firebasestorage.app",
  messagingSenderId: "100821004191",
  appId: "1:100821004191:web:74d11ba803ee709e65d7aa",
  measurementId: "G-BSJNR8RY7J"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
