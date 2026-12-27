import { Link } from "react-router-dom";
import { createUseStyles } from "react-jss";
import { useAuth } from "../../../utilities/IsLoggedFunction";

const useStyles = createUseStyles({
  container: {
    padding: "110px 8%",
    background: `
      linear-gradient(rgba(20, 53, 43, 0.9), rgba(20, 53, 43, 0.82)),
      url("https://images.unsplash.com/photo-1507842217343-583bb7270b66")
      center/cover no-repeat
    `,
    color: "#fff",
    textAlign: "center"
  },
  heading: {
    fontSize: "2.5rem",
    marginBottom: "20px",
    color: "#70a776"
  },
  description: {
    color: "#d1d5db",
    fontSize: "1.1rem",
    lineHeight: 1.8,
    maxWidth: "650px",
    margin: "0 auto 35px"
  },
  button: {
    display: "inline-block",
    padding: "15px 32px",
    backgroundColor: "#d6a75c",
    color: "#17251e",
    borderRadius: "8px",
    fontWeight: 700,
    textDecoration: "none",
    transition: "all .3s ease",
    "&:hover": {
      backgroundColor: "#efc77f",
      transform: "translateY(-3px)"
    }
  }
});

function JoinLibrary() {
  const classes = useStyles();
  const { isLoggedIn } = useAuth();

  return (
    <section className={classes.container}>
      <h2 className={classes.heading}>Your Next Favorite Book Is Waiting</h2>

      <p className={classes.description}>
        Join our online library, explore exciting books and make reading part of
        your everyday life.
      </p>

      {isLoggedIn ? (
        <Link to="/books" className={classes.button}>
          Browse Books
        </Link>
      ) : (
        <Link to="/register" className={classes.button}>
          Join Our Library
        </Link>
      )}
    </section>
  );
}

export default JoinLibrary;
