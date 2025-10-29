// config/firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyA4o_hLDaWwFnCO6AnoBKuh7WKZwpRvNTM",
  authDomain: "megamallify.firebaseapp.com",
  projectId: "megamallify",
  storageBucket: "megamallify.appspot.com",
  messagingSenderId: "352669337900",
  appId: "1:352669337900:web:79ed6f17a1efef95a90489",
  measurementId: "G-0C9HY72FF4"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;