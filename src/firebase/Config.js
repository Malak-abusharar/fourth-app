// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCcjKNFGqe2qjQiRBinyVUHfysAfuXuhSI",
  authDomain: "third-app-920f8.firebaseapp.com",
  projectId: "third-app-920f8",
  storageBucket: "third-app-920f8.firebasestorage.app",
  messagingSenderId: "871759748222",
  appId: "1:871759748222:web:0a32069d79fa708a1e8c2f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
