// firebaseConfig.ts
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth"; // Import the getAuth function

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAFu-l4I_g2WaF2QyMQxq21pjecqRqbOX4",
  authDomain: "guardian-lock-sentinel.firebaseapp.com",
  databaseURL:
    "https://guardian-lock-sentinel-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "guardian-lock-sentinel",
  storageBucket: "guardian-lock-sentinel.firebasestorage.app",
  messagingSenderId: "942164385562",
  appId: "1:942164385562:web:422a17a872f6dd6fdb16a3",
  measurementId: "G-GG553PGCRP",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firebase Authentication
const auth = getAuth(app); // Initialize the auth service

// Export the auth object to use it in your components
export { app, auth, analytics }; // Export auth, app, and analytics
