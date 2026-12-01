import { signInWithPopup, getIdToken } from "firebase/auth";

import { auth, googleProvider } from "../FirebaseConfig/firebase.init";

export const loginWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);

    const idToken = await getIdToken(result.user);

    return idToken;
  } catch (error) {
    console.error("Google login failed:", error);
    throw error;
  }
};
