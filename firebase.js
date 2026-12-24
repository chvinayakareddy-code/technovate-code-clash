import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyB-MVWsiB0SlrBNRqwNab2WJc8CPu2SNig",
  authDomain: "technovate-2027.firebaseapp.com",
  projectId: "technovate-2027",
  storageBucket: "technovate-2027.fire basestorage.app",
  messagingSenderId: "279135020039",
  appId: "1:279135020039:web:1f234ec8a42ecc39fc76a2"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
