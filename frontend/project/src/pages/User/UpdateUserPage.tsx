/* import { useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import type { AppDispatch, RootState } from "../../store/store";
import type { UserType } from "../../utilities/interfaces";

interface UpdateFormType {
  firstname: string;
  lastname: string;
  username: string;
  email: string;
}

export default function UpdateUserPage() {
  const { id } = useParams<{ id: string }>();

  const dispatch = useDispatch<AppDispatch>();

  const user = useSelector(
    (state: RootState) => state.userSlice.userStore.userStoraged
  );

  const [formData, setFormData] = useState<UpdateFormType | null>(() => {
    if (!user || user.firebaseUid !== id) {
      return null;
    }

    return {
      firstname: user.firstname,
      lastname: user.lastname,
      username: user.username,
      email: user.email
    };
  });

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((previous) =>
      previous
        ? {
            ...previous,
            [name]: value
          }
        : previous
    );
  };

  // Submit updated user information
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!id || !user || !formData || user.firebaseUid !== id) {
      return;
    }

    const updatedUserData: UserType = {
      ...user,
      ...formData
    };

    dispatch({
      type: "FETCH_UPDATE_USER",
      payload: {
        id,
        data: updatedUserData
      }
    });
  };

  // Check user information
  if (!id) {
    return <p>Invalid user ID.</p>;
  }

  if (!user || user.firebaseUid !== id) {
    return <p>User information is not available.</p>;
  }

  if (!formData) {
    return <p>Loading user information...</p>;
  }

  return (
    <div className="update-user-container">
      <h2>Update Your Profile</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="firstname">First Name</label>
          <input
            id="firstname"
            name="firstname"
            type="text"
            value={formData.firstname}
            onChange={handleChange}
            required
            minLength={2}
            maxLength={255}
          />
        </div>

        <div>
          <label htmlFor="lastname">Last Name</label>
          <input
            id="lastname"
            name="lastname"
            type="text"
            value={formData.lastname}
            onChange={handleChange}
            required
            minLength={2}
            maxLength={255}
          />
        </div>

        <div>
          <label htmlFor="username">Username</label>
          <input
            id="username"
            name="username"
            type="text"
            value={formData.username}
            onChange={handleChange}
            required
            minLength={2}
          />
        </div>

        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit">Save Changes</button>
      </form>
    </div>
  );
}
 */

import { useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { createUseStyles } from "react-jss";

import type { AppDispatch, RootState } from "../../store/store";
import type { UserType } from "../../utilities/interfaces";

interface UpdateFormType {
  firstname: string;
  lastname: string;
  username: string;
  email: string;
}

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

  card: {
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
    fontSize: "28px",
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
    gap: "19px"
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
    }
  },

  message: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    backgroundColor: "#f4f1e8",
    color: "#315b47",
    fontSize: "17px",
    fontWeight: 600,
    textAlign: "center"
  }
});

export default function UpdateUserPage() {
  const classes = useStyles();
  const { id } = useParams<{ id: string }>();

  const dispatch = useDispatch<AppDispatch>();

  const user = useSelector(
    (state: RootState) => state.userSlice.userStore.userStoraged
  );

  const [formData, setFormData] = useState<UpdateFormType | null>(() => {
    if (!user || user.firebaseUid !== id) {
      return null;
    }

    return {
      firstname: user.firstname,
      lastname: user.lastname,
      username: user.username,
      email: user.email
    };
  });

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((previous) => {
      if (!previous) {
        return previous;
      }

      return {
        ...previous,
        [name]: value
      };
    });
  };
  // Submit updated user information
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!id || !user || !formData || user.firebaseUid !== id) {
      return;
    }

    const updatedUserData: UserType = {
      ...user,
      ...formData
    };

    dispatch({
      type: "FETCH_UPDATE_USER",
      payload: {
        id,
        data: updatedUserData
      }
    });
  };

  // Check user information
  if (!id) {
    return <p className={classes.message}>Invalid user ID.</p>;
  }

  if (!user || user.firebaseUid !== id) {
    return (
      <p className={classes.message}>User information is not available.</p>
    );
  }

  if (!formData) {
    return <p className={classes.message}>Loading user information...</p>;
  }

  return (
    <div className={classes.page}>
      <div className={classes.card}>
        <h2 className={classes.title}>Update Your Profile</h2>

        <p className={classes.subtitle}>
          Keep your personal information up to date.
        </p>

        <form className={classes.form} onSubmit={handleSubmit}>
          <div className={classes.field}>
            <label className={classes.label} htmlFor="firstname">
              First Name
            </label>
            <input
              className={classes.input}
              id="firstname"
              name="firstname"
              type="text"
              value={formData.firstname}
              onChange={handleChange}
              required
              minLength={2}
              maxLength={255}
            />
          </div>

          <div className={classes.field}>
            <label className={classes.label} htmlFor="lastname">
              Last Name
            </label>
            <input
              className={classes.input}
              id="lastname"
              name="lastname"
              type="text"
              value={formData.lastname}
              onChange={handleChange}
              required
              minLength={2}
              maxLength={255}
            />
          </div>

          <div className={classes.field}>
            <label className={classes.label} htmlFor="username">
              Username
            </label>
            <input
              className={classes.input}
              id="username"
              name="username"
              type="text"
              value={formData.username}
              onChange={handleChange}
              required
              minLength={2}
            />
          </div>

          <div className={classes.field}>
            <label className={classes.label} htmlFor="email">
              Email
            </label>
            <input
              className={classes.input}
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <button className={classes.button} type="submit">
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}
