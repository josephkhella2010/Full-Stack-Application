/* import { useEffect } from "react";
import { useParams, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import type { RootState, AppDispatch } from "../../store/store";

export default function UserInfoPage() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();

  // Get logged-in user and Firebase token
  const { userStoraged, token } = useSelector(
    (state: RootState) => state.userSlice.userStore,
  );

  // Get profile fetched from the backend
  const user = useSelector((state: RootState) => state.userSlice.user);
  console.log("userStoraged", userStoraged);
  console.log("user", user);

  // Fetch the logged-in user's profile
  useEffect(() => {
    if (id && token && userStoraged?.firebaseUid === id) {
      dispatch({
        type: "FETCH_USER_BY_ID",
        payload: {
          uid: id,
        },
      });
    }
  }, [id, token, userStoraged?.firebaseUid, dispatch]);

  // Check authentication
  if (!token || !userStoraged || userStoraged.firebaseUid !== id) {
    return <Navigate to="/login" replace />;
  }


  // Display user information
  return (
    <div>
      <h1>User Information</h1>

      <p>
        <strong>First name:</strong> {user?.firstname}
      </p>

      <p>
        <strong>Last name:</strong> {user?.lastname}
      </p>

      <p>
        <strong>Username:</strong> {user?.username}
      </p>

      <p>
        <strong>Email:</strong> {user?.email}
      </p>

      <p>
        <strong>Created:</strong> {user?.createdAt}
      </p>

      <p>
        <strong>Updated:</strong> {user?.updatedAt}
      </p>
    </div>
  );
}
 */

import { useEffect } from "react";
import { useParams, Navigate } from "react-router-dom";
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

  card: {
    width: "100%",
    maxWidth: "600px",
    padding: "40px",
    backgroundColor: "#ffffff",
    borderRadius: "18px",
    boxShadow: "0 12px 35px rgba(24, 55, 45, 0.12)",
    boxSizing: "border-box",

    "@media (max-width: 480px)": {
      padding: "25px 20px"
    }
  },

  title: {
    color: "#234b3c",
    fontSize: "30px",
    fontWeight: 700,
    textAlign: "center",
    margin: "0 0 30px"
  },

  infoList: {
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },

  infoItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "15px",
    padding: "16px",
    backgroundColor: "#f7f9f6",
    border: "1px solid #e5ebe5",
    borderRadius: "10px",

    "@media (max-width: 480px)": {
      flexDirection: "column",
      alignItems: "flex-start",
      gap: "6px"
    }
  },

  label: {
    color: "#315b47",
    fontSize: "14px",
    fontWeight: 700
  },

  value: {
    color: "#65746a",
    fontSize: "14px",
    textAlign: "right",
    overflowWrap: "anywhere",

    "@media (max-width: 480px)": {
      textAlign: "left"
    }
  },

  emptyValue: {
    color: "#a2ada5",
    fontStyle: "italic"
  }
});

export default function UserInfoPage() {
  const classes = useStyles();
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();

  // Get logged-in user and Firebase token
  const { userStoraged, token } = useSelector(
    (state: RootState) => state.userSlice.userStore
  );

  // Get profile fetched from the backend
  const user = useSelector((state: RootState) => state.userSlice.user);

  console.log("userStoraged", userStoraged);
  console.log("user", user);

  // Get loading and error states
  /*  const { isLoading, error } = useSelector(
    (state: RootState) => state.loadingErrorSlice,
  ); */

  // Fetch the logged-in user's profile
  useEffect(() => {
    if (id && token && userStoraged?.firebaseUid === id) {
      dispatch({
        type: "FETCH_USER_BY_ID",
        payload: {
          uid: id
        }
      });
    }
  }, [id, token, userStoraged?.firebaseUid, dispatch]);

  // Check authentication
  if (!token || !userStoraged || userStoraged.firebaseUid !== id) {
    return <Navigate to="/login" replace />;
  }

  // Display user information
  return (
    <div className={classes.page}>
      <div className={classes.card}>
        <h1 className={classes.title}>User Information</h1>

        <div className={classes.infoList}>
          <div className={classes.infoItem}>
            <span className={classes.label}>First name</span>
            <span className={classes.value}>
              {user?.firstname || "Not available"}
            </span>
          </div>

          <div className={classes.infoItem}>
            <span className={classes.label}>Last name</span>
            <span className={classes.value}>
              {user?.lastname || "Not available"}
            </span>
          </div>

          <div className={classes.infoItem}>
            <span className={classes.label}>Username</span>
            <span className={classes.value}>
              {user?.username || "Not available"}
            </span>
          </div>

          <div className={classes.infoItem}>
            <span className={classes.label}>Email</span>
            <span className={classes.value}>
              {user?.email || "Not available"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
