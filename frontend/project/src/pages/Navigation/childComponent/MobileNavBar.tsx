import { createUseStyles } from "react-jss";
import type { NavBarProps } from "../../../utilities/interfaces";

const useStyles = createUseStyles({
  nav: {
    height: "60px",
    width: "100%",
    padding: "0 20px",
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
    fontSize: "23px",
    fontWeight: 800,
    letterSpacing: "-1px",
    cursor: "pointer"
  },

  menuButton: {
    width: "42px",
    height: "42px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#edf3ee",
    color: "#234b3c",
    fontSize: "25px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },

  overlay: {
    position: "fixed",
    top: "60px",
    left: 0,
    width: "100%",
    height: "calc(100dvh - 60px)",
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    opacity: 0,
    visibility: "hidden",
    transition: "opacity 0.3s ease, visibility 0.3s ease",
    zIndex: 101
  },

  overlayOpen: {
    opacity: 1,
    visibility: "visible"
  },

  drawer: {
    position: "fixed",
    top: "0px",
    right: 0,
    width: "100%",
    height: "100dvh",
    backgroundColor: "#fff",
    boxShadow: "-8px 0 25px rgba(0, 0, 0, 0.12)",
    padding: "20px",
    boxSizing: "border-box",
    overflowY: "auto",
    transform: "translateX(105%)",
    transition: "transform 0.3s ease",
    zIndex: 102,
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },

  drawerOpen: {
    transform: "translateX(0)"
  },

  drawerHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: "15px",
    borderBottom: "1px solid #e8eee8"
  },

  drawerTitle: {
    color: "#234b3c",
    fontSize: "19px",
    fontWeight: 700,
    margin: 0
  },

  closeButton: {
    width: "36px",
    height: "36px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#edf3ee",
    color: "#234b3c",
    fontSize: "23px",
    cursor: "pointer"
  },

  userDetails: {
    padding: "12px",
    backgroundColor: "#f4f7f4",
    borderRadius: "10px",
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
    margin: "4px 0",
    overflowWrap: "anywhere"
  },

  sectionTitle: {
    color: "#718077",
    fontSize: "12px",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "1px",
    margin: "12px 0 2px"
  },

  link: {
    width: "100%",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "transparent",
    color: "#385849",
    fontSize: "15px",
    fontWeight: 600,
    textAlign: "left",
    padding: "13px 12px",
    cursor: "pointer",
    transition: "background 0.2s ease",
    "&:hover": {
      backgroundColor: "#edf3ee"
    }
  },

  googleButton: {
    width: "100%",
    border: "1px solid #dce4dd",
    borderRadius: "8px",
    backgroundColor: "#fff",
    color: "#385849",
    fontSize: "15px",
    fontWeight: 600,
    textAlign: "left",
    padding: "13px 12px",
    cursor: "pointer",
    "&:hover": {
      backgroundColor: "#f4f7f4"
    },
    "&:disabled": {
      opacity: 0.6,
      cursor: "not-allowed"
    }
  },

  deleteButton: {
    color: "#b64242",
    "&:hover": {
      backgroundColor: "#fff0f0"
    }
  },

  logoutButton: {
    backgroundColor: "#315b47",
    color: "#fff",
    textAlign: "center",
    marginTop: "8px",
    "&:hover": {
      backgroundColor: "#234735",
      color: "#fff"
    }
  },

  error: {
    color: "#b64242",
    fontSize: "13px",
    margin: "0",
    padding: "0 12px"
  }
});

export default function MobileNavBar({
  isLoggedIn,
  userStoraged,
  error,
  isLoading,
  mobileMenuOpen,
  setMobileMenuOpen,
  navigateUrl,
  handleLogout,
  handleDeleteAccount,
  handleGoogleLogin,
  handleUserInfo,
  handleUpdateAccount
}: NavBarProps) {
  const classes = useStyles();

  const closeMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav className={classes.nav}>
        <div className={classes.logo} onClick={() => navigateUrl("home")}>
          BookNest
        </div>

        <button
          className={classes.menuButton}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? "×" : "☰"}
        </button>
      </nav>

      <div
        className={`${classes.overlay} ${
          mobileMenuOpen ? classes.overlayOpen : ""
        }`}
        onClick={closeMenu}
      />

      <aside
        className={`${classes.drawer} ${
          mobileMenuOpen ? classes.drawerOpen : ""
        }`}
      >
        <div className={classes.drawerHeader}>
          <h2 className={classes.drawerTitle}>Navigation</h2>

          <button
            className={classes.closeButton}
            onClick={closeMenu}
            aria-label="Close navigation menu"
          >
            ×
          </button>
        </div>

        {isLoggedIn ? (
          <>
            <div className={classes.userDetails}>
              <p className={classes.userName}>
                {userStoraged?.firstname} {userStoraged?.lastname}
              </p>

              <p className={classes.userInfo}>@{userStoraged?.username}</p>

              <p className={classes.userInfo}>{userStoraged?.email}</p>
            </div>

            <button
              className={classes.link}
              onClick={() => navigateUrl("home")}
            >
              Home
            </button>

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
            <button
              className={classes.link}
              onClick={() => navigateUrl("returned-books")}
            >
              Returned Books
            </button>

            <p className={classes.sectionTitle}>Settings</p>

            <button className={classes.link} onClick={handleUserInfo}>
              User Information
            </button>

            <button className={classes.link} onClick={handleUpdateAccount}>
              Update Account
            </button>

            <button
              className={`${classes.link} ${classes.deleteButton}`}
              onClick={handleDeleteAccount}
            >
              Delete Account
            </button>

            <button
              className={`${classes.link} ${classes.logoutButton}`}
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <button
              className={classes.link}
              onClick={() => navigateUrl("home")}
            >
              Home
            </button>

            <button
              className={classes.link}
              onClick={() => navigateUrl("login")}
            >
              Login
            </button>

            <button
              className={classes.link}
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
      </aside>
    </>
  );
}
