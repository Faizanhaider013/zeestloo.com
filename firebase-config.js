import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getFirestore, collection, addDoc, query, orderBy, limit, onSnapshot, serverTimestamp, doc, deleteDoc, updateDoc, setDoc, getDocs, where } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

// ==========================================
// 🔥 FIREBASE CONFIGURATION NEEDED 🔥
// 1. Go to https://console.firebase.google.com/
// 2. Create a new project (it's free)
// 3. Add a Web App to your project
// 4. Copy your unique config object and replace the one below:
// 5. Go to Firestore Database -> Create Database -> Start in Test Mode
// ==========================================

const firebaseConfig = {
  apiKey: "AIzaSyClsiYrVkdUZ5Dgk3n2LwlGW9k3roiKdWM",
  authDomain: "zeestloo.firebaseapp.com",
  projectId: "zeestloo",
  storageBucket: "zeestloo.firebasestorage.app",
  messagingSenderId: "50957839258",
  appId: "1:50957839258:web:6e1624af017f6f0c6ba823",
  measurementId: "G-V1P6Z3ZXGK"
};

let app, db;

try {
  // Only initialize if the user has actually updated the API key
  if (firebaseConfig.apiKey !== "YOUR_API_KEY") {
    app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    console.log("Firebase initialized successfully!");
  } else {
    console.warn("⚠️ Firebase is NOT configured. The app will only use localStorage and will NOT sync across devices. Please update firebase-config.js with your keys.");
  }
} catch (error) {
  console.error("Error initializing Firebase:", error);
}

export { db, collection, addDoc, query, orderBy, limit, onSnapshot, serverTimestamp, doc, deleteDoc, updateDoc, setDoc, getDocs, where };
