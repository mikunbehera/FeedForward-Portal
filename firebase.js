// firebase.js

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-firestore.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-auth.js";

// 🔥 Your config (same as you sent)
  const firebaseConfig = {
    apiKey: "AIzaSyC4AAnTaEjJ45OgttBGjBlghpQxPkueS-8",
    authDomain: "feed-forward-portal.firebaseapp.com",
    projectId: "feed-forward-portal",
    storageBucket: "feed-forward-portal.firebasestorage.app",
    messagingSenderId: "930710823964",
    appId: "1:930710823964:web:437ceb8b3acb6391556bd9"
  };

// 🔥 Initialize
const app = initializeApp(firebaseConfig);

// 🔥 EXPORT SERVICES
export const db = getFirestore(app);
export const auth = getAuth(app);