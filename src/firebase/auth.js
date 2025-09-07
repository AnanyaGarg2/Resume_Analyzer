import { auth } from "./firebase";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  updatePassword,
  signOut,
} from "firebase/auth";

// Create new user
export const doCreateUserWithEmailAndPassword = async (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

// Email/Password login
export const doSignInWithEmailAndPassword = async (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};

// Google login
export const doSignInWithGoogle = async () => {
  const provider = new GoogleAuthProvider();
  const result = await signInWithPopup(auth, provider);
  return result.user;
};

// Logout
export const doSignOut = async () => {
  return signOut(auth);
};

// Password reset
export const doPasswordReset = async (email) => {
  return sendPasswordResetEmail(auth, email);
};

// Change current password
export const doPasswordChangePassword = async (password) => {
  return updatePassword(auth.currentUser, password);
};

// Send verification email
export const doEmailVerification = async () => {
  return sendEmailVerification(auth.currentUser, {
    url: `${window.location.origin}/home`,
  });
};
