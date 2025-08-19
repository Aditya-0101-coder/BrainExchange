// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD-2EgtshuXBeMjjjHbixrTv6yXma9rmjI",
  authDomain: "brainexchange-1451c.firebaseapp.com",
  projectId: "brainexchange-1451c",
  storageBucket: "brainexchange-1451c.firebasestorage.app",
  messagingSenderId: "558681994522",
  appId: "1:558681994522:web:35db85112d479cb04068a3",
  measurementId: "G-K2TQJ6YZV8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth();
const provider = new GoogleAuthProvider();

export { auth, provider };