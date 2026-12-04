/* 
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";

import type { RootState, AppDispatch } from "../../store/store";

function BookDetailsPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { id } = useParams<{ id: string }>();

  const book = useSelector((state: RootState) => state.bookSlice.bookById);

  const user = useSelector(
    (state: RootState) => state.userSlice.userStore.userStoraged
  );

  const activeLoan = useSelector(
    (state: RootState) => state.loanSlice.activeLoan
  );

  const isLoading = useSelector(
    (state: RootState) => state.loadingErrorSlice.isLoading
  );

  const error = useSelector(
    (state: RootState) => state.loadingErrorSlice.error
  );

  const alreadyAdded = book?.userId === user?.firebaseUid;

  const alreadyTaken =
    book?.userId !== null &&
    book?.userId !== undefined &&
    book?.userId !== user?.firebaseUid;

  ////
  const isAlreadyLoaned =
    activeLoan?.status === "active" &&
    String(activeLoan.bookId) === String(book?.id);

  const isMyLoan = isAlreadyLoaned && activeLoan?.userId === user?.firebaseUid;

  const isAnotherUsersLoan =
    isAlreadyLoaned && activeLoan?.userId !== user?.firebaseUid;

  //////

  useEffect(() => {
    if (id) {
      const bookId = Number(id);

      dispatch({
        type: "FETCH_BOOK_BY_ID",
        payload: bookId
      });

      dispatch({
        type: "FETCH_BOOK_LOAN",
        payload: bookId
      });
    }

    if (user?.firebaseUid) {
      dispatch({
        type: "FETCH_USER_BOOKS",
        payload: user.firebaseUid
      });
    }
  }, [dispatch, id, user?.firebaseUid]);

  const handleAddBook = () => {
    if (
      !book ||
      !user?.firebaseUid ||
      alreadyAdded ||
      alreadyTaken ||
      isLoading
    ) {
      return;
    }

    dispatch({
      type: "ADD_BOOK_TO_USER",
      payload: {
        bookId: book.id,
        userId: user.firebaseUid
      }
    });
  };

  const handleLoanBook = () => {
    if (!book || !user?.firebaseUid || isAlreadyLoaned || isLoading) {
      return;
    }

    dispatch({
      type: "CREATE_LOAN",
      payload: book.id
    });
  };

  if (isLoading) {
    return <p>Loading book...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!book) {
    return <p>Book not found.</p>;
  }

  return (
    <div>
      <h1>{book.title}</h1>
      <h2>{book.author}</h2>
      <p>{book.description}</p>

      {book.imgs?.map((img, index) => (
        <img key={index} src={img} alt={book.title} width="200" />
      ))}

      <div>
        <button
          onClick={handleAddBook}
          disabled={
            !user?.firebaseUid || alreadyAdded || alreadyTaken || isLoading
          }
        >
          {alreadyAdded
            ? "Already in My Library"
            : alreadyTaken
              ? "Already taken"
              : !user?.firebaseUid
                ? "Login to add book"
                : "Add to My Library"}
        </button>
        <div>
          {!user?.firebaseUid ? (
            <>
              <button disabled>Login to loan this book</button>
              <button disabled>Return Book</button>
            </>
          ) : isMyLoan ? (
            <>
              <button disabled>You have already borrowed this book</button>

              <button
                onClick={() =>
                  dispatch({
                    type: "RETURN_LOAN",
                    payload: activeLoan.id
                  })
                }
                disabled={isLoading}
              >
                Return Book
              </button>
            </>
          ) : isAnotherUsersLoan ? (
            <>
              <button disabled>This book is borrowed by another user</button>
              <button disabled>Return Book</button>
            </>
          ) : (
            <>
              <button onClick={handleLoanBook} disabled={isLoading}>
                Loan Book
              </button>
              <button disabled>Return Book</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default BookDetailsPage;
 */

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { createUseStyles } from "react-jss";

import type { RootState, AppDispatch } from "../../store/store";

const useStyles = createUseStyles({
  page: {
    minHeight: "100vh",
    padding: "55px 24px",
    background: "linear-gradient(135deg, #f4f1e8 0%, #e8eee8 100%)",
    boxSizing: "border-box"
  },
  container: {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "35px",
    backgroundColor: "#ffffff",
    borderRadius: "20px",
    boxShadow: "0 10px 35px rgba(35, 75, 60, 0.10)",
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1.2fr)",
    gap: "40px",
    paddingTop: "120px",
    alignItems: "start",
    "@media (max-width: 700px)": {
      gridTemplateColumns: "1fr",
      padding: "22px",
      gap: "25px"
    }
  },
  imageSection: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
    alignItems: "center"
  },
  bookImage: {
    width: "100%",
    maxWidth: "320px",
    height: "420px",
    objectFit: "contain",
    backgroundColor: "#f7f9f6",
    borderRadius: "14px",
    padding: "12px",
    boxSizing: "border-box",
    boxShadow: "0 5px 18px rgba(35, 75, 60, 0.08)"
  },
  detailsSection: {
    display: "flex",
    flexDirection: "column",
    gap: "18px"
  },
  title: {
    color: "#234b3c",
    fontSize: "clamp(28px, 4vw, 38px)",
    fontWeight: 700,
    lineHeight: 1.2,
    margin: 0
  },
  author: {
    color: "#718276",
    fontSize: "19px",
    fontWeight: 500,
    margin: 0
  },
  description: {
    color: "#59665d",
    fontSize: "16px",
    lineHeight: 1.8,
    margin: 0
  },
  divider: {
    width: "100%",
    height: "1px",
    backgroundColor: "#e5ebe5",
    margin: "5px 0"
  },
  actions: {
    display: "flex",
    flexDirection: "column",
    gap: "14px"
  },
  buttonGroup: {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px"
  },
  button: {
    border: "none",
    borderRadius: "10px",
    padding: "13px 20px",
    backgroundColor: "#315b47",
    color: "#ffffff",
    fontSize: "15px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s ease",
    "&:hover:not(:disabled)": {
      backgroundColor: "#234735",
      transform: "translateY(-2px)"
    },
    "&:disabled": {
      backgroundColor: "#dce5dd",
      color: "#718276",
      cursor: "not-allowed",
      transform: "none"
    }
  },
  returnButton: {
    backgroundColor: "#b58b45",
    "&:hover:not(:disabled)": {
      backgroundColor: "#967036"
    }
  },
  loading: {
    textAlign: "center",
    color: "#315b47",
    fontSize: "18px",
    fontWeight: 600,
    padding: "80px 20px"
  },
  error: {
    maxWidth: "700px",
    margin: "60px auto",
    padding: "20px",
    backgroundColor: "#fff0ed",
    color: "#a33d32",
    borderRadius: "12px",
    textAlign: "center"
  },
  notFound: {
    textAlign: "center",
    color: "#718276",
    fontSize: "18px",
    padding: "80px 20px"
  }
});

function BookDetailsPage() {
  const classes = useStyles();

  const dispatch = useDispatch<AppDispatch>();
  const { id } = useParams<{ id: string }>();

  const book = useSelector((state: RootState) => state.bookSlice.bookById);

  const user = useSelector(
    (state: RootState) => state.userSlice.userStore.userStoraged
  );

  const activeLoan = useSelector(
    (state: RootState) => state.loanSlice.activeLoan
  );

  const isLoading = useSelector(
    (state: RootState) => state.loadingErrorSlice.isLoading
  );

  const error = useSelector(
    (state: RootState) => state.loadingErrorSlice.error
  );

  const alreadyAdded = book?.userId === user?.firebaseUid;

  const alreadyTaken =
    book?.userId !== null &&
    book?.userId !== undefined &&
    book?.userId !== user?.firebaseUid;

  ////
  const isAlreadyLoaned =
    activeLoan?.status === "active" &&
    String(activeLoan.bookId) === String(book?.id);

  const isMyLoan = isAlreadyLoaned && activeLoan?.userId === user?.firebaseUid;

  const isAnotherUsersLoan =
    isAlreadyLoaned && activeLoan?.userId !== user?.firebaseUid;

  //////

  useEffect(() => {
    if (id) {
      const bookId = Number(id);

      dispatch({
        type: "FETCH_BOOK_BY_ID",
        payload: bookId
      });

      dispatch({
        type: "FETCH_BOOK_LOAN",
        payload: bookId
      });
    }

    if (user?.firebaseUid) {
      dispatch({
        type: "FETCH_USER_BOOKS",
        payload: user.firebaseUid
      });
    }
  }, [dispatch, id, user?.firebaseUid]);

  const handleAddBook = () => {
    if (
      !book ||
      !user?.firebaseUid ||
      alreadyAdded ||
      alreadyTaken ||
      isLoading
    ) {
      return;
    }

    dispatch({
      type: "ADD_BOOK_TO_USER",
      payload: {
        bookId: book.id,
        userId: user.firebaseUid
      }
    });
  };

  const handleLoanBook = () => {
    if (!book || !user?.firebaseUid || isAlreadyLoaned || isLoading) {
      return;
    }

    dispatch({
      type: "CREATE_LOAN",
      payload: book.id
    });
  };

  if (isLoading) {
    return <p className={classes.loading}>Loading book...</p>;
  }

  if (error) {
    return <p className={classes.error}>{error}</p>;
  }

  if (!book) {
    return <p className={classes.notFound}>Book not found.</p>;
  }

  return (
    <div className={classes.page}>
      <div className={classes.container}>
        <div className={classes.imageSection}>
          {book.imgs?.map((img, index) => (
            <img
              className={classes.bookImage}
              key={index}
              src={img}
              alt={book.title}
            />
          ))}
        </div>

        <div className={classes.detailsSection}>
          <h1 className={classes.title}>{book.title}</h1>
          <h2 className={classes.author}>{book.author}</h2>

          <div className={classes.divider} />

          <p className={classes.description}>{book.description}</p>

          <div className={classes.divider} />

          <div className={classes.actions}>
            <button
              className={classes.button}
              onClick={handleAddBook}
              disabled={
                !user?.firebaseUid || alreadyAdded || alreadyTaken || isLoading
              }
            >
              {alreadyAdded
                ? "Already in My Library"
                : alreadyTaken
                  ? "Already taken"
                  : !user?.firebaseUid
                    ? "Login to add book"
                    : "Add to My Library"}
            </button>

            <div className={classes.buttonGroup}>
              {!user?.firebaseUid ? (
                <>
                  <button className={classes.button} disabled>
                    Login to loan this book
                  </button>
                  <button
                    className={`${classes.button} ${classes.returnButton}`}
                    disabled
                  >
                    Return Book
                  </button>
                </>
              ) : isMyLoan ? (
                <>
                  <button className={classes.button} disabled>
                    You have already borrowed this book
                  </button>

                  <button
                    className={`${classes.button} ${classes.returnButton}`}
                    onClick={() =>
                      dispatch({
                        type: "RETURN_LOAN",
                        payload: activeLoan.id
                      })
                    }
                    disabled={isLoading}
                  >
                    Return Book
                  </button>
                </>
              ) : isAnotherUsersLoan ? (
                <>
                  <button className={classes.button} disabled>
                    This book is borrowed by another user
                  </button>
                  <button
                    className={`${classes.button} ${classes.returnButton}`}
                    disabled
                  >
                    Return Book
                  </button>
                </>
              ) : (
                <>
                  <button
                    className={classes.button}
                    onClick={handleLoanBook}
                    disabled={isLoading}
                  >
                    Loan Book
                  </button>
                  <button
                    className={`${classes.button} ${classes.returnButton}`}
                    disabled
                  >
                    Return Book
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookDetailsPage;
