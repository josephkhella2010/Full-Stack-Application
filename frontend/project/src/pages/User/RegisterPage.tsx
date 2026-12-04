/* 
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import type { RootState, AppDispatch } from "../../store/store";

function RegisterPage() {
  const dispatch = useDispatch<AppDispatch>();

  const { isLoading } = useSelector(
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
    <div>
      <h1>Create an account</h1>

      <form onSubmit={handleRegister}>
        <input
          type="text"
          name="firstname"
          placeholder="First name"
          value={formData.firstname}
          onChange={handleChange}
          minLength={2}
          required
        />

        <input
          type="text"
          name="lastname"
          placeholder="Last name"
          value={formData.lastname}
          onChange={handleChange}
          minLength={2}
          required
        />

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          pattern="[a-zA-Z0-9_]+"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password (at least 6 characters)"
          value={formData.password}
          onChange={handleChange}
          minLength={6}
          required
        />

        <button type="submit" disabled={isLoading}>
          {isLoading ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
}

export default RegisterPage;
 */

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createUseStyles } from "react-jss";

import type { RootState, AppDispatch } from "../../store/store";

const useStyles = createUseStyles({
  page: {
    minHeight: "calc(100vh - 80px)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px 20px",
    background: "linear-gradient(135deg, #f4f1e8 0%, #e8eee8 100%)",
    boxSizing: "border-box",
    paddingTop: "120px"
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
      </div>
    </div>
  );
}

export default RegisterPage;
