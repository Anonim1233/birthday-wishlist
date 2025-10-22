// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// ⚠️ Вставь свои данные из Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyC3JF9X-2eTHtErd8gm-haUdVURclERDRw",
  authDomain: "hb25-ba1e4.firebaseapp.com",
  projectId: "hb25-ba1e4",
  storageBucket: "hb25-ba1e4.firebasestorage.app",
  messagingSenderId: "628327577299",
  appId: "1:628327577299:web:7d9b0ae4a761cde3040626",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
