import { signOut } from "firebase/auth";
import { auth } from "../FirebaseConfig/firebase.init";

let logoutTimer: ReturnType<typeof setTimeout> | undefined;
let isLoggingOut = false;

export const automaticLogout = async () => {
  if (isLoggingOut) {
    return;
  }

  isLoggingOut = true;

  if (logoutTimer) {
    clearTimeout(logoutTimer);
    logoutTimer = undefined;
  }

  localStorage.removeItem("user");
  localStorage.removeItem("token");

  try {
    await signOut(auth);
  } catch (error) {
    console.error("Firebase logout failed:", error);
  }

  window.location.replace("/login");
};

export const startAutoLogout = (token: string) => {
  if (logoutTimer) {
    clearTimeout(logoutTimer);
  }

  isLoggingOut = false;

  try {
    const payload = JSON.parse(atob(token.split(".")[1]));

    const expirationTime = payload.exp * 1000;
    const timeRemaining = expirationTime - Date.now();

    if (timeRemaining <= 0) {
      void automaticLogout();
      return;
    }

    logoutTimer = setTimeout(() => {
      void automaticLogout();
    }, timeRemaining);

    console.log("Automatic logout scheduled for token expiration.");
  } catch (error) {
    console.error("Could not read Firebase token:", error);
  }
};
