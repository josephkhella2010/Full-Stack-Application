import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import type { RootState } from "../../store/store";
import { setLogOut } from "../../store/reduxSlices/userSlice/UserSlice";
import { setGoogleLoginSuccess } from "../../store/reduxSlices/LoadingSlice/LoadingAndErrorSlice";
import MobileNavBar from "./childComponent/MobileNavBar";
import DesktopNavBar from "./childComponent/DesktopNavBar";
import { createUseStyles } from "react-jss";

const useStyles = createUseStyles({
  navContainer: {
    position: "fixed",
    top: "0px",
    left: 0,
    width: "100%",
    zIndex: 1000
  }
});
export default function NavBarSection() {
  const classes = useStyles();

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 820);

  const { error, isLoading, googleLoginSuccess } = useSelector(
    (state: RootState) => state.loadingErrorSlice
  );

  const { userStoraged, token } = useSelector(
    (state: RootState) => state.userSlice.userStore
  );

  const user = useSelector(
    (state: RootState) => state.userSlice.userStore.userStoraged
  );

  const isLoggedIn = Boolean(token && userStoraged);

  const initials = userStoraged
    ? `${userStoraged.firstname.charAt(0)}${userStoraged.lastname.charAt(0)}`.toUpperCase()
    : "";

  function navigateUrl(route: string) {
    setMobileMenuOpen(false);
    setDropdownOpen(false);

    switch (route) {
      case "home":
        navigate("/");
        break;
      case "register":
        navigate("/register");
        break;
      case "login":
        navigate("/login");
        break;
      case "books":
        navigate("/books");
        break;
      case "library":
        navigate("/my-library");
        break;
      case "loan":
        navigate("/my-loans");
        break;

      case "returned-books":
        navigate("/returned-books");
        break;

      default:
        break;
    }
  }
  useEffect(() => {
    if (googleLoginSuccess) {
      navigate("/", { replace: true });
      dispatch(setGoogleLoginSuccess(false));
    }
  }, [googleLoginSuccess, navigate, dispatch]);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 820;
      setIsMobile(mobile);

      if (!mobile) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  function handleLogout() {
    dispatch(setLogOut());
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    dispatch(setGoogleLoginSuccess(false));
    navigate("/login");
  }

  const handleDeleteAccount = () => {
    if (user?.firebaseUid) {
      dispatch({
        type: "FETCH_DELETE_USER",
        payload: {
          uid: user.firebaseUid
        }
      });

      setMobileMenuOpen(false);
      navigate("/login");
    }
  };

  const handleGoogleLogin = () => {
    dispatch({
      type: "FETCH_GOOGLE_LOGIN_USER"
    });
  };

  const handleUserInfo = () => {
    if (userStoraged) {
      navigate(`/userinfo/${userStoraged.firebaseUid}`);
      setDropdownOpen(false);
      setMobileMenuOpen(false);
    }
  };

  const handleUpdateAccount = () => {
    if (userStoraged?.firebaseUid) {
      navigate(`/update-user/${userStoraged.firebaseUid}`);
      setDropdownOpen(false);
      setMobileMenuOpen(false);
    }
  };
  const sharedProps = {
    isLoggedIn,
    userStoraged,
    initials,
    error,
    isLoading,
    dropdownOpen,
    setDropdownOpen,
    mobileMenuOpen,
    setMobileMenuOpen,
    navigateUrl,
    handleLogout,
    handleDeleteAccount,
    handleGoogleLogin,
    handleUserInfo,
    handleUpdateAccount
  };

  return (
    <>
      <div className={classes.navContainer}>
        {isMobile ? (
          <MobileNavBar {...sharedProps} />
        ) : (
          <DesktopNavBar {...sharedProps} />
        )}
      </div>
    </>
  );
}
