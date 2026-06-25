
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDAPrpSAJQU3f2AJoJlrvEM6-QVUPD21VU",
  authDomain: "auth-1708.firebaseapp.com",
  projectId: "auth-1708",
  storageBucket: "auth-1708.firebasestorage.app",
  messagingSenderId: "454328868565",
  appId: "1:454328868565:web:9308238256b93f320a4c5c",
  measurementId: "G-JD3QP6DMZ7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export default app;