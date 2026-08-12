// js/firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.4/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.4/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.4/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBsYrI7-6k3tZ4pQz68qNiljuLJ6_vkGcE",
  authDomain: "tnp-portal-d63a9.firebaseapp.com",
  projectId: "tnp-portal-d63a9",
  storageBucket: "tnp-portal-d63a9.firebasestorage.app",
  messagingSenderId: "514130205304",
  appId: "1:514130205304:web:76bb2b31b04ffa75152b8d"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
