import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyArkgVdc-Wp38ctxwTrXweStRruZOo4NbU",
  authDomain: "currypoint-ca66a.firebaseapp.com",
  projectId: "currypoint-ca66a",
  storageBucket: "currypoint-ca66a.firebasestorage.app",
  messagingSenderId: "844067926657",
  appId: "1:844067926657:web:6013c476209bb046a79380"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);