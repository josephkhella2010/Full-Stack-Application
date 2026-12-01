import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import type { RootState } from "../../store/store";
import { setLogOut } from "../../store/reduxSlices/userSlice/UserSlice";
import { setGoogleLoginSuccess } from "../../store/reduxSlices/LoadingSlice/LoadingAndErrorSlice";

export default function NavBar() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Get logged-in user and token from Redux
  const { error, isLoading, googleLoginSuccess } = useSelector(
    (state: RootState) => state.loadingErrorSlice
  );

  const { userStoraged, token } = useSelector(
    (state: RootState) => state.userSlice.userStore
  );
  const user = useSelector(
    (state: RootState) => state.userSlice.userStore.userStoraged
  );

  // Check if user is logged in
  const isLoggedIn = Boolean(token && userStoraged);

  // Get first letter of firstname and lastname
  const initials = userStoraged
    ? `${userStoraged.firstname.charAt(0)}${userStoraged.lastname.charAt(0)}`.toUpperCase()
    : "";

  function navigateUrl(route: string) {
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

  // Logout function
  function handleLogout() {
    dispatch(setLogOut());
    setDropdownOpen(false);
    dispatch(setGoogleLoginSuccess(false));
    navigate("/login");
  }
  //delete user
  const handleDeleteAccount = () => {
    if (user?.firebaseUid) {
      dispatch({
        type: "FETCH_DELETE_USER",
        payload: {
          uid: user.firebaseUid
        }
      });
    }
  };
  // Google login
  const handleGoogleLogin = () => {
    dispatch({
      type: "FETCH_GOOGLE_LOGIN_USER"
    });
  };

  console.log("token", token);
  return (
    <nav>
      <ul>
        <p onClick={() => navigateUrl("home")}>Home</p>

        {!isLoggedIn ? (
          <>
            <li onClick={() => navigateUrl("register")}>Register</li>

            <li onClick={() => navigateUrl("login")}>Login</li>
            {/* Google login */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={isLoading}
            >
              {isLoading ? "Please wait..." : "Sign in with Google"}
            </button>

            {/* Error message */}
            {error && <p className="error-message">{error}</p>}
          </>
        ) : (
          <div className="user-menu">
            <li onClick={() => navigateUrl("books")}>Books</li>
            <li onClick={() => navigateUrl("library")}>My Library</li>
            <li onClick={() => navigateUrl("loan")}>My Loans Book</li>

            <button
              type="button"
              className="user-avatar"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              {initials}
            </button>
            {dropdownOpen && userStoraged && (
              <div>
                <div className="user-dropdown">
                  <h3>
                    {userStoraged.firstname} {userStoraged.lastname}
                  </h3>

                  <p>@{userStoraged.username}</p>
                  <p>{userStoraged.email}</p>
                  <button
                    onClick={() => {
                      if (userStoraged) {
                        navigate(`/userinfo/${userStoraged.firebaseUid}`);
                        setDropdownOpen(false);
                      }
                    }}
                  >
                    User Information
                  </button>

                  <button
                    onClick={() => {
                      if (user?.firebaseUid) {
                        navigate(`/update-user/${userStoraged.firebaseUid}`);
                      }
                    }}
                  >
                    update Account
                  </button>
                  <button onClick={handleDeleteAccount}>Delete Account</button>
                  <hr />
                  <button type="button" onClick={handleLogout}>
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </ul>
    </nav>
  );
}
