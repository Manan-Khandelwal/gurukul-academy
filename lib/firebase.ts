import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAxD1fiExLYTXf3Le1iMnm1WdUb9Yn85zE",
  authDomain: "gurukul-academy-9b008.firebaseapp.com",
  projectId: "gurukul-academy-9b008",
  storageBucket: "gurukul-academy-9b008.firebasestorage.app",
  messagingSenderId: "166133020854",
  appId: "1:166133020854:web:9a60e9624ce2af1ba18e17",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);