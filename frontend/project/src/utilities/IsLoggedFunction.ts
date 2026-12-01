import { useSelector } from "react-redux";
import type { RootState } from "../store/store";

export const useAuth = () => {
  const { token, userStoraged } = useSelector(
    (state: RootState) => state.userSlice.userStore
  );

  const isLoggedIn = Boolean(token && userStoraged);

  return {
    token,
    user: userStoraged,
    isLoggedIn
  };
};
