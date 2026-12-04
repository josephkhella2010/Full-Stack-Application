/* import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import type { RootState, AppDispatch } from "../../store/store";

export default function BooksUser() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const user = useSelector(
    (state: RootState) => state.userSlice.userStore.userStoraged,
  );

  const userBooks = useSelector(
    (state: RootState) => state.bookSlice.userBooks,
  );

  const isLoading = useSelector(
    (state: RootState) => state.loadingErrorSlice.isLoading,
  );

  const error = useSelector(
    (state: RootState) => state.loadingErrorSlice.error,
  );

  useEffect(() => {
    if (user?.firebaseUid) {
      dispatch({
        type: "FETCH_USER_BOOKS",
        payload: user.firebaseUid,
      });
    }
  }, [dispatch, user?.firebaseUid]);

  if (isLoading) {
    return <p>Loading your books...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (userBooks.length === 0) {
    return <p>You haven't added any books to your library yet.</p>;
  }
  const handleRemoveBook = (bookId: number) => {
    dispatch({
      type: "DELETE_USER_BOOK",
      payload: String(bookId),
    });
  };

  return (
    <div>
      <h1>My Library</h1>

      <div>
        {userBooks.map((book) => (
          <div key={book.id}>
            <h2>{book.title}</h2>
            <h3>{book.author}</h3>
            <p>{book.description}</p>

            {book.imgs?.map((img, index) => (
              <img key={index} src={img} alt={book.title} width="150" />
            ))}

            <div>
              <button onClick={() => handleRemoveBook(book.id)}>
                Delete Book From Library
              </button>
              <button onClick={() => navigate(`/book/${book.id}`)}>
                View Book
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
 */
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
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
    maxWidth: "1150px",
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
    margin: 0,
    lineHeight: 1.6
  },
  bookGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "25px"
  },
  bookCard: {
    backgroundColor: "#ffffff",
    maxWidth: "350px",
    borderRadius: "16px",
    padding: "22px",
    boxShadow: "0 8px 25px rgba(35, 75, 60, 0.08)",
    display: "flex",
    flexDirection: "column",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    "&:hover": {
      transform: "translateY(-5px)",
      boxShadow: "0 12px 30px rgba(35, 75, 60, 0.13)"
    }
  },
  imageContainer: {
    width: "100%",
    height: "250px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f7f9f6",
    borderRadius: "12px",
    padding: "12px",
    boxSizing: "border-box",
    marginBottom: "18px"
  },
  bookImage: {
    width: "100%",
    height: "100%",
    objectFit: "contain"
  },
  bookTitle: {
    color: "#234b3c",
    fontSize: "21px",
    fontWeight: 700,
    margin: "0 0 8px",
    lineHeight: 1.3
  },
  author: {
    color: "#b58b45",
    fontSize: "15px",
    fontWeight: 600,
    margin: "0 0 12px"
  },
  description: {
    color: "#59665d",
    fontSize: "14px",
    lineHeight: 1.7,
    margin: "0 0 20px",
    flexGrow: 1
  },
  buttonGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginTop: "auto"
  },
  button: {
    width: "100%",
    border: "none",
    borderRadius: "9px",
    padding: "12px 16px",
    backgroundColor: "#315b47",
    color: "#ffffff",
    fontSize: "14px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "background-color 0.2s ease, transform 0.2s ease",
    "&:hover": {
      backgroundColor: "#234735",
      transform: "translateY(-2px)"
    }
  },
  deleteButton: {
    backgroundColor: "#f3e8e3",
    color: "#a34d3e",
    "&:hover": {
      backgroundColor: "#ead5cd"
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
  messageContainer: {
    paddingTop: "60px"
  }
});

export default function BooksUser() {
  const classes = useStyles();

  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const user = useSelector(
    (state: RootState) => state.userSlice.userStore.userStoraged
  );

  const userBooks = useSelector(
    (state: RootState) => state.bookSlice.userBooks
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
        type: "FETCH_USER_BOOKS",
        payload: user.firebaseUid
      });
    }
  }, [dispatch, user?.firebaseUid]);

  if (isLoading) {
    return <p className={classes.message}>Loading your books...</p>;
  }

  if (error) {
    return <p className={`${classes.message} ${classes.error}`}>{error}</p>;
  }

  if (userBooks.length === 0) {
    return (
      <div className={classes.messageContainer}>
        <p className={classes.message}>
          You haven't added any books to your library yet.
        </p>
      </div>
    );
  }

  const handleRemoveBook = (bookId: number) => {
    dispatch({
      type: "DELETE_USER_BOOK",
      payload: String(bookId)
    });
  };

  return (
    <div className={classes.page}>
      <div className={classes.container}>
        <header className={classes.header}>
          <h1 className={classes.title}>My Library</h1>
          <p className={classes.subtitle}>
            Your personal collection of books, all in one place.
          </p>
        </header>

        <div className={classes.bookGrid}>
          {userBooks.map((book) => (
            <div className={classes.bookCard} key={book.id}>
              {book.imgs?.map((img, index) => (
                <div className={classes.imageContainer} key={index}>
                  <img
                    className={classes.bookImage}
                    src={img}
                    alt={book.title}
                  />
                </div>
              ))}

              <h2 className={classes.bookTitle}>{book.title}</h2>
              <h3 className={classes.author}>{book.author}</h3>
              <p className={classes.description}>{book.description}</p>

              <div className={classes.buttonGroup}>
                <button
                  className={`${classes.button} ${classes.deleteButton}`}
                  onClick={() => handleRemoveBook(book.id)}
                >
                  Delete Book From Library
                </button>

                <button
                  className={classes.button}
                  onClick={() => navigate(`/book/${book.id}`)}
                >
                  View Book
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
