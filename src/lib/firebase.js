import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBoVLgyWzW0y_IWtAyYOf6SNB9mrVzFgqE",
  authDomain: "transitiq-436ae.firebaseapp.com",
  databaseURL: "https://transitiq-436ae-default-rtdb.firebaseio.com/",
  projectId: "transitiq-436ae",
  storageBucket: "transitiq-436ae.firebasestorage.app",
  messagingSenderId: "949996540168",
  appId: "1:949996540168:web:eaa1a0e7480b06e4719cbd",
};

const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);