// Final, error-free Firebase configuration using CDN imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-analytics.js";

const firebaseConfig = {
    apiKey: "AIzaSyBIqFjHFS_83CzVtujPNlCajvsoGiPPvvc",
    authDomain: "portfolio-website-e761e.firebaseapp.com",
    projectId: "portfolio-website-e761e",
    storageBucket: "portfolio-website-e761e.firebasestorage.app",
    messagingSenderId: "1022592896635",
    appId: "1:1022592896635:web:a6ccbe2ef2944176c4dcde",
    measurementId: "G-KH992X4FGD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

// Export db to be used in script.js
export { db, analytics };