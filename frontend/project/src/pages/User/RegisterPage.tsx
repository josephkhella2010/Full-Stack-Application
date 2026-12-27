import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createUseStyles } from "react-jss";
import { Link } from "react-router-dom";

import type { RootState, AppDispatch } from "../../store/store";

const useStyles = createUseStyles({
  page: {
    minHeight: "100vh",
    display: "grid",
    gridTemplateColumns: "1fr 1.05fr",
    "@media (max-width: 900px)": {
      gridTemplateColumns: "1fr"
    }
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

  registerCard: {
    width: "100%",
    maxWidth: "480px",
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
    margin: "0 0 30px",
    lineHeight: 1.6
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "17px"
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

function RegisterPage() {
  const classes = useStyles();
  const dispatch = useDispatch<AppDispatch>();

  const { isLoading, error } = useSelector(
    (state: RootState) => state.loadingErrorSlice
  );

  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    username: "",
    email: "",
    password: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleRegister = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    dispatch({
      type: "FETCH_REGISTER_USER",
      payload: formData
    });
  };

  return (
    <div className={classes.page}>
      <div className={classes.formSide}>
        <div className={classes.registerCard}>
          <h1 className={classes.title}>Create an Account</h1>

          <p className={classes.subtitle}>
            Join our library and start discovering your next favorite book.
          </p>

          <form className={classes.form} onSubmit={handleRegister}>
            <input
              className={classes.input}
              type="text"
              name="firstname"
              placeholder="First name"
              value={formData.firstname}
              onChange={handleChange}
              minLength={2}
              required
            />

            <input
              className={classes.input}
              type="text"
              name="lastname"
              placeholder="Last name"
              value={formData.lastname}
              onChange={handleChange}
              minLength={2}
              required
            />

            <input
              className={classes.input}
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
              pattern="[a-zA-Z0-9_]+"
              required
            />

            <input
              className={classes.input}
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              className={classes.input}
              type="password"
              name="password"
              placeholder="Password (at least 6 characters)"
              value={formData.password}
              onChange={handleChange}
              minLength={6}
              required
            />

            <button
              className={classes.button}
              type="submit"
              disabled={isLoading && !error}
            >
              {isLoading && !error ? "Registering..." : "Register"}
            </button>
          </form>

          <p className={classes.switchText}>
            Already have an account?{" "}
            <Link className={classes.switchLink} to="/login">
              Log in
            </Link>
          </p>
        </div>
      </div>

      <aside className={classes.brandPanel}>
        <div className={classes.brandLogo}>BookNest</div>
        <h2 className={classes.brandTitle}>Join BookNest today</h2>
        <p className={classes.brandText}>
          Create a free account to explore the library, borrow books and build
          your own reading list.
        </p>
      </aside>
    </div>
  );
}

export default RegisterPage;
