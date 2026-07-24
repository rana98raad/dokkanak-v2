// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBaUsXet7anasqdyTlwJpmMgOChJYcJ-Gw",
  authDomain: "dukank-4e110.firebaseapp.com",
  projectId: "dukank-4e110",
  storageBucket: "dukank-4e110.firebasestorage.app",
  messagingSenderId: "494111857028",
  appId: "1:494111857028:web:664ee889be478d95fca5d1",
  measurementId: "G-MNTGSSMPT7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);