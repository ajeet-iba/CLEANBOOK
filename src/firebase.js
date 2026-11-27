// 📁 FILE: src/firebase.js

import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCRNGx1qIloJXnW8QvUrNETZNLFmhJza2Q",
  authDomain: "cleanup-iba.firebaseapp.com",
  databaseURL: "https://cleanup-iba-default-rtdb.firebaseio.com",
  projectId: "cleanup-iba",
  storageBucket: "cleanup-iba.firebasestorage.app",
  messagingSenderId: "1094450983889",
  appId: "1:1094450983889:web:dac026f97428f412d3a6f0"
};

const app = initializeApp(firebaseConfig);

export const db   = getFirestore(app);
export const auth = getAuth(app);