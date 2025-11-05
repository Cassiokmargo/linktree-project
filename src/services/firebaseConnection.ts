// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"
import { getAuth } from "firebase/auth"


const firebaseConfig = {
  apiKey: "AIzaSyAiSuH9iR3H6YlvZ8Kjo6aAwotRoAtQQFw",
  authDomain: "reactlinktree-aab7d.firebaseapp.com",
  projectId: "reactlinktree-aab7d",
  storageBucket: "reactlinktree-aab7d.firebasestorage.app",
  messagingSenderId: "715261361913",
  appId: "1:715261361913:web:c18ea2309131e592fc6c28",
  measurementId: "G-GY4G0BNZWJ"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };