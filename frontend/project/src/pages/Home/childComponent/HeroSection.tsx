import { Link } from "react-router-dom";
import { createUseStyles } from "react-jss";
import { useAuth } from "../../../utilities/IsLoggedFunction";

const useStyles = createUseStyles({
  container: {
    minHeight: "650px",
    display: "flex",
    alignItems: "center",
    padding: "80px 8%",
    background: `
      linear-gradient(
        90deg,
        rgba(20, 35, 29, 0.92),
        rgba(20, 35, 29, 0.55)
      ),
      url("https://images.unsplash.com/photo-1507842217343-583bb7270b66")
      center/cover no-repeat
    `,
    color: "#ffffff"
  },

  content: {
    maxWidth: "650px",
    width: "100%"
  },

  title: {
    fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
    fontWeight: 700,
    lineHeight: 1.15,
    marginBottom: "25px",
    letterSpacing: "-1.5px",
    color: "#70a776"
  },

  description: {
    fontSize: "1.15rem",
    lineHeight: 1.8,
    color: "#e5e7eb",
    maxWidth: "550px",
    marginBottom: "35px"
  },

  buttons: {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "16px"
  },

  button: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "14px 28px",
    minWidth: "145px",
    borderRadius: "8px",
    backgroundColor: "#d6a75c",
    color: "#17251e",
    fontSize: "1rem",
    fontWeight: 600,
    textDecoration: "none",
    transition: "all 0.3s ease",

    "&:hover": {
      backgroundColor: "#efc77f",
      transform: "translateY(-3px)"
    }
  },

  "@media (max-width: 600px)": {
    container: {
      minHeight: "550px",
      padding: "60px 6%"
    },

    title: {
      fontSize: "2.5rem"
    },

    description: {
      fontSize: "1rem"
    },

    buttons: {
      flexDirection: "column",
      alignItems: "stretch"
    },

    button: {
      width: "100%",
      boxSizing: "border-box"
    }
  }
});

function HeroSection() {
  const classes = useStyles();
  const { isLoggedIn } = useAuth();

  return (
    <section className={classes.container}>
      <div className={classes.content}>
        <h1 className={classes.title}>Discover Your Next Favorite Book</h1>

        <p className={classes.description}>
          Welcome to our online library. Explore books, borrow your favorites
          and manage your personal collection in one place.
        </p>

        <div className={classes.buttons}>
          {isLoggedIn ? (
            <>
              <Link className={classes.button} to="/books">
                Browse Library
              </Link>
              <Link className={classes.button} to="/my-library">
                My Library
              </Link>
            </>
          ) : (
            <>
              <Link className={classes.button} to="/login">
                Login
              </Link>
              <Link className={classes.button} to="/register">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
