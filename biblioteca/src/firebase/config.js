import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBPhkXo9Mu6VrP9D_CVIjRQqFY3gRwgaso",
  authDomain: "prueba-c083b.firebaseapp.com",
  projectId: "prueba-c083b",
  storageBucket: "prueba-c083b.firebasestorage.app",
  messagingSenderId: "1081351639662",
  appId: "1:1081351639662:web:7b497d3ce887926cdc8c7f"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);