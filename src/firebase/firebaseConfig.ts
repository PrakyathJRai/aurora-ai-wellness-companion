import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyC-OUug8QR1Qt6zomrs-Tx77GKcU4VqVhg",
  authDomain: "aurora-health-companion-4c1ca.firebaseapp.com",
  projectId: "aurora-health-companion-4c1ca",
  storageBucket: "aurora-health-companion-4c1ca.firebasestorage.app",
  messagingSenderId: "562364589771",
  appId: "1:562364589771:web:5fe8caba7f1a3e06855d4e",
  measurementId: "G-DRQF9R373T"
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;