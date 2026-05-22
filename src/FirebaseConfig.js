import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Direct keys paste kar di hain taake .env ka masla na aaye
const firebaseConfig = {
  apiKey: "AIzaSyCA22Vu14YAtRGRsFqovPWBL3HAyB1cMmA",
  authDomain: "landing-page-524a2.firebaseapp.com",
  databaseURL: "https://landing-page-524a2-default-rtdb.firebaseio.com",
  projectId: "landing-page-524a2",
  storageBucket: "landing-page-524a2.firebasestorage.app",
  messagingSenderId: "441199397518",
  appId: "1:441199397518:web:c8a0f29a415d5cd5f497df",
  measurementId: "G-5PKKRCY44B"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

console.log("🔥 Firebase Direct Connected!");

export default app;