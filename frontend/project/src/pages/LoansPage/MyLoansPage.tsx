/* import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import type { RootState, AppDispatch } from "../../store/store";

function MyLoansPage() {
  const dispatch = useDispatch<AppDispatch>();

  const user = useSelector(
    (state: RootState) => state.userSlice.userStore.userStoraged
  );

  const userLoans = useSelector(
    (state: RootState) => state.loanSlice.userLoans
  );

  const isLoading = useSelector(
    (state: RootState) => state.loadingErrorSlice.isLoading
  );

  const error = useSelector(
    (state: RootState) => state.loadingErrorSlice.error
  );

  useEffect(() => {
    if (user?.firebaseUid) {
      dispatch({
        type: "FETCH_USER_LOANS"
      });
    }
  }, [dispatch, user?.firebaseUid]);

  if (!user?.firebaseUid) {
    return <p>Please log in to see your loans.</p>;
  }

  if (isLoading) {
    return <p>Loading your loans...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h1>My Loans</h1>

      {userLoans.length === 0 ? (
        <p>You haven't borrowed any books yet.</p>
      ) : (
        <div>
          {userLoans.map((loan) => (
            <div key={loan.id}>
              <h2>{loan.book?.title || "Book title unavailable"}</h2>

              <p>Author: {loan.book?.author || "Unknown"}</p>

              <p>Loan date: {new Date(loan.loanDate).toLocaleDateString()}</p>

              <p>Due date: {new Date(loan.dueDate).toLocaleDateString()}</p>

              <p>Status: {loan.status}</p>

              {loan.returnedAt && (
                <p>
                  Returned: {new Date(loan.returnedAt).toLocaleDateString()}
                </p>
              )}

              <Link to={`/book/${loan.bookId}`}>View book</Link>
              <button
                onClick={() =>
                  dispatch({
                    type: "RETURN_LOAN",
                    payload: loan.id
                  })
                }
                disabled={isLoading || loan.status === "returned"}
              >
                Return Book
              </button>

              <hr />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyLoansPage;
 */
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { createUseStyles } from "react-jss";

import type { RootState, AppDispatch } from "../../store/store";

const useStyles = createUseStyles({
  page: {
    minHeight: "100vh",
    padding: "55px 24px",
    background: "linear-gradient(135deg, #f4f1e8 0%, #e8eee8 100%)",
    boxSizing: "border-box",
    paddingTop: "120px"
  },
  container: {
    maxWidth: "1100px",
    margin: "0 auto"
  },
  header: {
    textAlign: "center",
    marginBottom: "40px"
  },
  title: {
    color: "#234b3c",
    fontSize: "clamp(30px, 4vw, 40px)",
    fontWeight: 700,
    margin: "0 0 10px"
  },
  subtitle: {
    color: "#718276",
    fontSize: "16px",
    lineHeight: 1.6,
    margin: 0
  },
  loanGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
    gap: "24px"
  },
  loanCard: {
    backgroundColor: "#ffffff",
    maxWidth: "350px",
    borderRadius: "16px",
    padding: "25px",
    boxShadow: "0 8px 25px rgba(35, 75, 60, 0.08)",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    "&:hover": {
      transform: "translateY(-4px)",
      boxShadow: "0 12px 30px rgba(35, 75, 60, 0.13)"
    }
  },
  bookImage: {
    width: "100%",
    height: "260px",
    objectFit: "contain",
    backgroundColor: "#f7f9f6",
    borderRadius: "10px",
    marginBottom: "18px",
    padding: "10px",
    boxSizing: "border-box"
  },
  bookTitle: {
    color: "#234b3c",
    fontSize: "22px",
    fontWeight: 700,
    lineHeight: 1.3,
    margin: "0 0 4px"
  },
  author: {
    color: "#b58b45",
    fontSize: "15px",
    fontWeight: 600,
    margin: 0
  },
  loanInfo: {
    color: "#59665d",
    fontSize: "14px",
    lineHeight: 1.6,
    margin: 0
  },
  status: {
    display: "inline-block",
    alignSelf: "flex-start",
    padding: "7px 13px",
    borderRadius: "20px",
    backgroundColor: "#e8f1e9",
    color: "#315b47",
    fontSize: "13px",
    fontWeight: 700,
    textTransform: "capitalize"
  },
  returnedStatus: {
    backgroundColor: "#f3e8e3",
    color: "#a34d3e"
  },
  returnedInfo: {
    color: "#718276",
    fontSize: "14px",
    margin: 0
  },
  actions: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: "12px",
    marginTop: "10px"
  },
  viewLink: {
    display: "inline-block",
    textDecoration: "none",
    textAlign: "center",
    backgroundColor: "#315b47",
    color: "#ffffff",
    padding: "11px 17px",
    borderRadius: "9px",
    fontSize: "14px",
    fontWeight: 600,
    transition: "background-color 0.2s ease",
    "&:hover": {
      backgroundColor: "#234735"
    }
  },
  returnButton: {
    border: "none",
    borderRadius: "9px",
    padding: "11px 17px",
    backgroundColor: "#b58b45",
    color: "#ffffff",
    fontSize: "14px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "background-color 0.2s ease",
    "&:hover:not(:disabled)": {
      backgroundColor: "#967036"
    },
    "&:disabled": {
      backgroundColor: "#dce5dd",
      color: "#718276",
      cursor: "not-allowed"
    }
  },
  message: {
    maxWidth: "650px",
    margin: "50px auto",
    padding: "25px",
    backgroundColor: "#ffffff",
    borderRadius: "14px",
    boxShadow: "0 8px 25px rgba(35, 75, 60, 0.08)",
    color: "#59665d",
    textAlign: "center",
    fontSize: "16px",
    lineHeight: 1.7
  },
  error: {
    color: "#a33d32",
    backgroundColor: "#fff0ed"
  },
  divider: {
    width: "100%",
    height: "1px",
    backgroundColor: "#e5ebe5",
    margin: "5px 0"
  }
});

function MyLoansPage() {
  const classes = useStyles();

  const dispatch = useDispatch<AppDispatch>();

  const user = useSelector(
    (state: RootState) => state.userSlice.userStore.userStoraged
  );

  const userLoans = useSelector(
    (state: RootState) => state.loanSlice.userLoans
  );

  const isLoading = useSelector(
    (state: RootState) => state.loadingErrorSlice.isLoading
  );

  const error = useSelector(
    (state: RootState) => state.loadingErrorSlice.error
  );

  useEffect(() => {
    if (user?.firebaseUid) {
      dispatch({
        type: "FETCH_USER_LOANS"
      });
    }
  }, [dispatch, user?.firebaseUid]);

  if (!user?.firebaseUid) {
    return <p className={classes.message}>Please log in to see your loans.</p>;
  }

  if (isLoading) {
    return <p className={classes.message}>Loading your loans...</p>;
  }

  if (error) {
    return <p className={`${classes.message} ${classes.error}`}>{error}</p>;
  }

  return (
    <div className={classes.page}>
      <div className={classes.container}>
        <header className={classes.header}>
          <h1 className={classes.title}>My Loans</h1>
          <p className={classes.subtitle}>
            Keep track of the books you've borrowed and their return dates.
          </p>
        </header>

        {userLoans.length === 0 ? (
          <p className={classes.message}>You haven't borrowed any books yet.</p>
        ) : (
          <div className={classes.loanGrid}>
            {userLoans.map((loan) => (
              <div className={classes.loanCard} key={loan.id}>
                <img
                  src={loan.book?.imgs[0]}
                  alt={loan.book?.title}
                  className={classes.bookImage}
                />
                <h2 className={classes.bookTitle}>
                  {loan.book?.title || "Book title unavailable"}
                </h2>

                <p className={classes.author}>
                  Author: {loan.book?.author || "Unknown"}
                </p>

                <div className={classes.divider} />

                <p className={classes.loanInfo}>
                  <strong>Loan date:</strong>{" "}
                  {new Date(loan.loanDate).toLocaleDateString()}
                </p>

                <p className={classes.loanInfo}>
                  <strong>Due date:</strong>{" "}
                  {new Date(loan.dueDate).toLocaleDateString()}
                </p>

                <span
                  className={`${classes.status} ${
                    loan.status === "returned" ? classes.returnedStatus : ""
                  }`}
                >
                  {loan.status}
                </span>

                {loan.returnedAt && (
                  <p className={classes.returnedInfo}>
                    Returned: {new Date(loan.returnedAt).toLocaleDateString()}
                  </p>
                )}

                <div className={classes.actions}>
                  <Link
                    className={classes.viewLink}
                    to={`/book/${loan.bookId}`}
                  >
                    View book
                  </Link>

                  <button
                    className={classes.returnButton}
                    onClick={() =>
                      dispatch({
                        type: "RETURN_LOAN",
                        payload: loan.id
                      })
                    }
                    disabled={isLoading || loan.status === "returned"}
                  >
                    Return Book
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyLoansPage;
