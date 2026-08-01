import { doc, getDoc } from "firebase/firestore";
import { db } from "./firebaseService";

export async function getUserProfile(uid) {
  const docRef = doc(db, "users", uid);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    throw new Error("User profile not found.");
  }

  return {
    id: docSnap.id,
    ...docSnap.data(),
  };
}