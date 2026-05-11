import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getFirestore, collection, addDoc, query, orderBy, limit, onSnapshot, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

// ==========================================
// 🔥 FIREBASE CONFIGURATION NEEDED 🔥
// 1. Go to https://console.firebase.google.com/
// 2. Create a new project (it's free)
// 3. Add a Web App to your project
// 4. Copy your unique config object and replace the one below:
// 5. Go to Firestore Database -> Create Database -> Start in Test Mode
// ==========================================

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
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

export { db, collection, addDoc, query, orderBy, limit, onSnapshot, serverTimestamp };
