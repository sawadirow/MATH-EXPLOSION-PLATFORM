// js/firebase.js

const firebaseConfig = {
  apiKey: "AIzaSyBrCytdzezHl9zAbwXJVkAvnIXhJRDRYrc",
  authDomain: "math-explosion.firebaseapp.com",
  projectId: "math-explosion",
  storageBucket: "math-explosion.firebasestorage.app",
  messagingSenderId: "1007212631068",
  appId: "1:1007212631068:web:eb48ef907cd6c1ea32bbd9"
};

// تهيئة Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

// جعل المتغيرات متاحة في كل الملفات
window.auth = auth;
window.currentUser = null;

console.log("%cFirebase Connected Successfully", "color: #22c55e");