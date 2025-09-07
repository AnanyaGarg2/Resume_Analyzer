// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCSNKnoPMY4MAQ7WNqaV5EK89ciQsUBkCQ",
  authDomain: "myawesomeproject-71ddb.firebaseapp.com",
  projectId: "myawesomeproject-71ddb",
  storageBucket: "myawesomeproject-71ddb.firebasestorage.app",
  messagingSenderId: "1014719701728",
  appId: "1:1014719701728:web:b9b4a37cb720aafe566685",
  measurementId: "G-Q9CC0XCH6Z"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
const auth = getAuth(app);
export { app, auth };