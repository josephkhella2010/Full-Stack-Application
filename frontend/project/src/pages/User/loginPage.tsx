import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import { useAuth } from "../../utilities/IsLoggedFunction";
import { Link, useNavigate } from "react-router-dom";
import { createUseStyles } from "react-jss";

const useStyles = createUseStyles({
  page: {
    minHeight: "100vh",
    display: "grid",
    gridTemplateColumns: "1.05fr 1fr",
    "@media (max-width: 900px)": {
      gridTemplateColumns: "1fr"
    }
  },

  brandPanel: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "120px 8% 60px",
    color: "#ffffff",
    background: `
      linear-gradient(rgba(20, 53, 43, 0.88), rgba(20, 53, 43, 0.8)),
      url("https://images.unsplash.com/photo-1507842217343-583bb7270b66")
      center/cover no-repeat
    `,
    "@media (max-width: 900px)": {
      display: "none"
    }
  },

  brandLogo: {
    fontSize: "26px",
    fontWeight: 800,
    marginBottom: "28px"
  },

  brandTitle: {
    fontSize: "2.4rem",
    lineHeight: 1.2,
    color: "#70a776",
    margin: "0 0 18px"
  },

  brandText: {
    fontSize: "1.05rem",
    lineHeight: 1.8,
    color: "#dfe6e1",
    maxWidth: "440px"
  },

  formSide: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "110px 20px 60px",
    background:
      "radial-gradient(#e6dec9 1.2px, transparent 1.2px), linear-gradient(135deg, #f4f1e8, #e8eee8)",
    backgroundSize: "22px 22px, 100% 100%",
    boxSizing: "border-box"
  },

  loginCard: {
    width: "100%",
    maxWidth: "430px",
    padding: "40px",
    backgroundColor: "#ffffff",
    borderRadius: "18px",
    boxShadow: "0 12px 35px rgba(24, 55, 45, 0.12)",
    boxSizing: "border-box",
    "@media (max-width: 480px)": {
      padding: "28px 22px"
    }
  },

  title: {
    color: "#234b3c",
    fontSize: "30px",
    fontWeight: 700,
    textAlign: "center",
    margin: "0 0 10px"
  },

  subtitle: {
    color: "#78847d",
    fontSize: "14px",
    textAlign: "center",
    margin: "0 0 32px",
    lineHeight: 1.6
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "22px"
  },

  field: {
    display: "flex",
    flexDirection: "column",
    gap: "9px"
  },

  label: {
    color: "#344c40",
    fontSize: "14px",
    fontWeight: 600
  },

  input: {
    width: "100%",
    padding: "13px 15px",
    border: "1px solid #dce4dd",
    borderRadius: "9px",
    outline: "none",
    fontSize: "15px",
    color: "#263c31",
    backgroundColor: "#fbfcfa",
    boxSizing: "border-box",
    transition: "border-color 0.2s, box-shadow 0.2s",
    "&:focus": {
      borderColor: "#47765d",
      boxShadow: "0 0 0 3px rgba(71, 118, 93, 0.12)"
    },
    "&::placeholder": {
      color: "#a2ada5"
    }
  },

  button: {
    width: "100%",
    padding: "14px",
    marginTop: "8px",
    border: "none",
    borderRadius: "9px",
    backgroundColor: "#315b47",
    color: "#ffffff",
    fontSize: "16px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "background-color 0.2s, transform 0.2s",
    "&:hover": {
      backgroundColor: "#234735",
      transform: "translateY(-2px)"
    },
    "&:disabled": {
      backgroundColor: "#9aafa1",
      cursor: "not-allowed",
      transform: "none"
    }
  },

  switchText: {
    marginTop: "22px",
    textAlign: "center",
    fontSize: "14px",
    color: "#78847d"
  },

  switchLink: {
    color: "#315b47",
    fontWeight: 600,
    textDecoration: "none",
    "&:hover": {
      textDecoration: "underline"
    }
  }
});

function Login() {
  const classes = useStyles();
  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { isLoading, error } = useSelector(
    (state: RootState) => state.loadingErrorSlice
  );
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isLoggedIn) {
      navigate("/", { replace: true });
    }
  }, [isLoggedIn, navigate]);

  // Email and password login
  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    dispatch({
      type: "FETCH_LOGIN_USER",
      payload: {
        email,
        password
      }
    });
  };

  return (
    <div className={classes.page}>
      <aside className={classes.brandPanel}>
        <div className={classes.brandLogo}>BookNest</div>
        <h2 className={classes.brandTitle}>Welcome back to your library</h2>
        <p className={classes.brandText}>
          Log in to borrow books, keep track of your loans and manage your
          personal collection, all in one place.
        </p>
      </aside>

      <div className={classes.formSide}>
        <div className={classes.loginCard}>
          <h2 className={classes.title}>Welcome Back</h2>
          <p className={classes.subtitle}>
            Log in to your account and continue exploring your library.
          </p>

          <form className={classes.form} onSubmit={handleLogin}>
            <div className={classes.field}>
              <label className={classes.label} htmlFor="email">
                Email
              </label>
              <input
                className={classes.input}
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className={classes.field}>
              <label className={classes.label} htmlFor="password">
                Password
              </label>
              <input
                className={classes.input}
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>

            <button
              className={classes.button}
              type="submit"
              disabled={isLoading && !error}
            >
              {isLoading && !error ? "Logging in..." : "Log in"}
            </button>
          </form>

          <p className={classes.switchText}>
            Don&apos;t have an account?{" "}
            <Link className={classes.switchLink} to="/register">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
