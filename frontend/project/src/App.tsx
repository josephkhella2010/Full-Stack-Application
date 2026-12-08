import { useEffect } from "react";
import RoutePage from "./pages/routes/RoutePage";
import { startAutoLogout, automaticLogout } from "./utilities/autoLogout";
function App() {
  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);

        if (parsedUser.token) {
          startAutoLogout(parsedUser.token);
        }
      } catch (error) {
        console.error("Could not read stored user:", error);
      }
    }

    const handleAuthExpired = () => {
      void automaticLogout();
    };

    window.addEventListener("auth:expired", handleAuthExpired);

    return () => {
      window.removeEventListener("auth:expired", handleAuthExpired);
    };
  }, []);
  return (
    <>
      <RoutePage />
    </>
  );
}

export default App;
