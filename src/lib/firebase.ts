
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  projectId: "tandoor-treats",
  appId: "1:492462231628:web:c9b423a4b381d9d45064e9",
  storageBucket: "tandoor-treats.firebasestorage.app",
  apiKey: "AIzaSyCmWZbMjpzdg5-_BMhVhMkouxU_rTFQ6rk",
  authDomain: "tandoor-treats.firebaseapp.com",
  measurementId: "",
  messagingSenderId: "492462231628",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
