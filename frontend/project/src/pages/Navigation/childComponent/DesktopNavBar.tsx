import { createUseStyles } from "react-jss";
import type { NavBarProps } from "../../../utilities/interfaces";

const useStyles = createUseStyles({
  nav: {
    width: "100%",
    minHeight: "70px",
    padding: "0 6%",
    backgroundColor: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    boxShadow: "0 2px 12px rgba(35, 75, 60, 0.08)",
    boxSizing: "border-box",
    position: "relative",
    zIndex: 100
  },

  logo: {
    color: "#234b3c",
    fontSize: "25px",
    fontWeight: 800,
    letterSpacing: "-1px",
    cursor: "pointer",
    whiteSpace: "nowrap"
  },

  links: {
    display: "flex",
    alignItems: "center",
    gap: "12px"
  },

  link: {
    border: "none",
    background: "transparent",
    color: "#385849",
    fontSize: "15px",
    fontWeight: 600,
    padding: "10px 13px",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "all 0.2s ease",
    "&:hover": {
      backgroundColor: "#edf3ee",
      color: "#234b3c"
    }
  },

  primaryLink: {
    backgroundColor: "#315b47",
    color: "#fff",
    "&:hover": {
      backgroundColor: "#234735",
      color: "#fff"
    }
  },

  googleButton: {
    border: "1px solid #dce4dd",
    backgroundColor: "#fff",
    color: "#385849",
    fontSize: "14px",
    fontWeight: 600,
    padding: "10px 15px",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "all 0.2s ease",
    "&:hover": {
      backgroundColor: "#f4f7f4",
      borderColor: "#315b47"
    },
    "&:disabled": {
      opacity: 0.6,
      cursor: "not-allowed"
    }
  },

  profileWrapper: {
    position: "relative"
  },

  avatar: {
    width: "43px",
    height: "43px",
    borderRadius: "50%",
    border: "none",
    backgroundColor: "#315b47",
    color: "#fff",
    fontSize: "16px",
    fontWeight: 700,
    cursor: "pointer",
    transition: "background 0.2s ease",
    "&:hover": {
      backgroundColor: "#234735"
    }
  },

  dropdown: {
    position: "absolute",
    top: "55px",
    right: 0,
    width: "270px",
    backgroundColor: "#fff",
    border: "1px solid #e1e9e2",
    borderRadius: "12px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
    padding: "16px",
    display: "flex",
    flexDirection: "column",
    gap: "7px",
    zIndex: 200
  },

  userDetails: {
    padding: "5px 5px 13px",
    borderBottom: "1px solid #e8eee8",
    marginBottom: "5px"
  },

  userName: {
    color: "#234b3c",
    fontSize: "16px",
    fontWeight: 700,
    margin: "0 0 5px"
  },

  userInfo: {
    color: "#718077",
    fontSize: "13px",
    margin: "3px 0",
    overflowWrap: "anywhere"
  },

  dropdownButton: {
    width: "100%",
    textAlign: "left",
    padding: "10px",
    border: "none",
    borderRadius: "7px",
    backgroundColor: "transparent",
    color: "#385849",
    fontSize: "14px",
    fontWeight: 500,
    cursor: "pointer",
    transition: "background 0.2s ease",
    "&:hover": {
      backgroundColor: "#edf3ee"
    }
  },

  deleteButton: {
    color: "#b64242",
    "&:hover": {
      backgroundColor: "#fff0f0"
    }
  },

  logoutButton: {
    color: "#fff",
    backgroundColor: "#315b47",
    textAlign: "center",
    fontWeight: 600,
    "&:hover": {
      backgroundColor: "#234735",
      color: "#fff"
    }
  },

  error: {
    color: "#b64242",
    fontSize: "12px",
    margin: "0",
    maxWidth: "150px"
  }
});

export default function DesktopNavBar({
  isLoggedIn,
  userStoraged,
  initials,
  error,
  isLoading,
  dropdownOpen,
  setDropdownOpen,
  navigateUrl,
  handleLogout,
  handleDeleteAccount,
  handleGoogleLogin,
  handleUserInfo,
  handleUpdateAccount
}: NavBarProps) {
  const classes = useStyles();

  return (
    <nav className={classes.nav}>
      <div className={classes.logo} onClick={() => navigateUrl("home")}>
        BookNest
      </div>

      <div className={classes.links}>
        <button className={classes.link} onClick={() => navigateUrl("home")}>
          Home
        </button>

        {isLoggedIn ? (
          <>
            <button
              className={classes.link}
              onClick={() => navigateUrl("books")}
            >
              Books
            </button>

            <button
              className={classes.link}
              onClick={() => navigateUrl("library")}
            >
              My Library
            </button>

            <button
              className={classes.link}
              onClick={() => navigateUrl("loan")}
            >
              My Loans
            </button>
            <button className={classes.link} onClick={() => navigateUrl("returned-books")}>
              Returned Books
            </button>

            <div className={classes.profileWrapper}>
              <button
                className={classes.avatar}
                onClick={() => setDropdownOpen(!dropdownOpen)}
                aria-label="Open account settings"
                aria-expanded={dropdownOpen}
              >
                {initials}
              </button>

              {dropdownOpen && (
                <div className={classes.dropdown}>
                  <div className={classes.userDetails}>
                    <p className={classes.userName}>
                      {userStoraged?.firstname} {userStoraged?.lastname}
                    </p>

                    <p className={classes.userInfo}>
                      @{userStoraged?.username}
                    </p>

                    <p className={classes.userInfo}>{userStoraged?.email}</p>
                  </div>

                  <button
                    className={classes.dropdownButton}
                    onClick={handleUserInfo}
                  >
                    User Information
                  </button>

                  <button
                    className={classes.dropdownButton}
                    onClick={handleUpdateAccount}
                  >
                    Update Account
                  </button>

                  <button
                    className={`${classes.dropdownButton} ${classes.deleteButton}`}
                    onClick={handleDeleteAccount}
                  >
                    Delete Account
                  </button>

                  <button
                    className={`${classes.dropdownButton} ${classes.logoutButton}`}
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            <button
              className={classes.link}
              onClick={() => navigateUrl("login")}
            >
              Login
            </button>

            <button
              className={`${classes.link} ${classes.primaryLink}`}
              onClick={() => navigateUrl("register")}
            >
              Register
            </button>

            <button
              className={classes.googleButton}
              onClick={handleGoogleLogin}
              disabled={isLoading}
            >
              {isLoading ? "Signing in..." : "Google Sign In"}
            </button>

            {error && <p className={classes.error}>{error}</p>}
          </>
        )}
      </div>
    </nav>
  );
}
