// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyApXW_JMtLxXTlhw-psfAeaYRGs_spsg-8",
  authDomain: "rizve-1cd1e.firebaseapp.com",
  databaseURL: "https://rizve-1cd1e-default-rtdb.firebaseio.com",
  projectId: "rizve-1cd1e",
  storageBucket: "rizve-1cd1e.firebasestorage.app",
  messagingSenderId: "1026010085830",
  appId: "1:1026010085830:web:b88e32267561685fd55ac7",
  measurementId: "G-BLJKES430Q"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };