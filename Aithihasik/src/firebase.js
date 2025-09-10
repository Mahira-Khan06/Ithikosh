// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
const firebaseConfig = {
  apiKey: "AIzaSyB-FqD_GsjKo6SgMJohOqAuCKLD4Q1s7uU",
  authDomain: "ithikosh.firebaseapp.com",
  projectId: "ithikosh",
  storageBucket: "ithikosh.firebasestorage.app",
  messagingSenderId: "139966131020",
  appId: "1:139966131020:web:f6a315d0af78cbb83efde9",
  measurementId: "G-7T0XSTT2MY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);
const storage=getStorage(app);
export { auth, db,storage };    
