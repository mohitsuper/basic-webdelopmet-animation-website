import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBizKimd8wmx0xZrLjowa4X-4BtwDr4pgg",
  authDomain: "vite-firebase-b8ffa.firebaseapp.com",
  projectId: "vite-firebase-b8ffa",
  storageBucket: "vite-firebase-b8ffa.firebasestorage.app",
  messagingSenderId: "576866353465",
  appId: "1:576866353465:web:bc445eba2eb7434719a8e8",
  measurementId: "G-Y8XEG93ETV",
  databaseURL:'https://vite-firebase-b8ffa-default-rtdb.firebaseio.com',
};

export const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);