import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  onAuthStateChanged,
} from "firebase/auth";

import { auth } from "./firebaseService";

// Login
export const login = (email, password) =>
  signInWithEmailAndPassword(auth, email, password);

// Register
export const register = (email, password) =>
  createUserWithEmailAndPassword(auth, email, password);

// Logout
export const logout = () =>
  signOut(auth);

// Reset Password
export const resetPassword = (email) =>
  sendPasswordResetEmail(auth, email);

// Listen for Authentication Changes
export const subscribeToAuth = (callback) =>
  onAuthStateChanged(auth, callback);