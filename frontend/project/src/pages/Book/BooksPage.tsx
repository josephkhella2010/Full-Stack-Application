/* import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import type { RootState, AppDispatch } from "../../store/store";

const BooksPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const { books } = useSelector((state: RootState) => state.bookSlice);

  const { isLoading, error } = useSelector(
    (state: RootState) => state.loadingErrorSlice,
  );

  const [title, setTitle] = useState("");

  // Choose which sorting method is active
  const [sortBy, setSortBy] = useState<"date" | "title">("date");

  // Date sorting
  const [dateOrder, setDateOrder] = useState<"asc" | "desc">("desc");

  // Alphabetical sorting
  const [titleOrder, setTitleOrder] = useState<"az" | "za">("az");

  useEffect(() => {
    dispatch({
      type: "FETCH_ALL_BOOKS",
      payload: {
        title: title.trim() || undefined,
        sortBy,
        dateOrder,
        titleOrder,
      },
    });
  }, [dispatch, title, sortBy, dateOrder, titleOrder]);

  return (
    <div className="books-page">
      <h1>Our Books</h1>

      <div className="books-controls">
        // Search by title //
        <div>
          <label htmlFor="titleSearch">Search by title:</label>
          <input
            id="titleSearch"
            type="text"
            placeholder="Search books..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        // Choose sorting method //
        <div>
          <label htmlFor="sortBy">Sort books by:</label>
          <select
            id="sortBy"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "date" | "title")}
          >
            <option value="date">Date</option>
            <option value="title">Alphabetically</option>
          </select>
        </div>

        // Date sorting direction //
        {sortBy === "date" && (
          <div>
            <label htmlFor="dateOrder">Sort by date:</label>
            <select
              id="dateOrder"
              value={dateOrder}
              onChange={(e) => setDateOrder(e.target.value as "asc" | "desc")}
            >
              <option value="desc">Newest first</option>
              <option value="asc">Oldest first</option>
            </select>
          </div>
        )}

         //Alphabetical sorting direction //
        {sortBy === "title" && (
          <div>
            <label htmlFor="titleOrder">Sort alphabetically:</label>
            <select
              id="titleOrder"
              value={titleOrder}
              onChange={(e) => setTitleOrder(e.target.value as "az" | "za")}
            >
              <option value="az">A - Z</option>
              <option value="za">Z - A</option>
            </select>
          </div>
        )}
      </div>

      <h2>Books ({books.length})</h2>

      {isLoading && <p>Loading books...</p>}

      {error && <p>Error: {error}</p>}

      {!isLoading && !error && books.length === 0 && <p>No books found.</p>}

      {!isLoading && !error && books.length > 0 && (
        <div className="books-grid">
          {books.map((book) => (
            <div className="book-card" key={book.id}>
              <h2>{book.title}</h2>

              <p>
                <strong>Author:</strong> {book.author}
              </p>

              <p>{book.description}</p>

              <button
                type="button"
                onClick={() => navigate(`/book/${book.id}`)}
              >
                Show Book
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BooksPage;
 */

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { createUseStyles } from "react-jss";

import type { RootState, AppDispatch } from "../../store/store";

const useStyles = createUseStyles({
  page: {
    minHeight: "calc(100vh - 80px)",
    padding: "45px 6%",
    background: "linear-gradient(135deg, #f4f1e8 0%, #e8eee8 100%)",
    boxSizing: "border-box",
    paddingTop: "120px"
  },

  header: {
    textAlign: "center",
    marginBottom: "35px"
  },

  title: {
    color: "#234b3c",
    fontSize: "34px",
    fontWeight: 700,
    margin: "0 0 10px"
  },

  subtitle: {
    color: "#78847d",
    fontSize: "15px",
    margin: 0
  },

  controls: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "18px",
    padding: "25px",
    marginBottom: "35px",
    backgroundColor: "#ffffff",
    borderRadius: "15px",
    boxShadow: "0 8px 25px rgba(24, 55, 45, 0.08)"
  },

  controlGroup: {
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
    padding: "12px 14px",
    border: "1px solid #dce4dd",
    borderRadius: "9px",
    outline: "none",
    backgroundColor: "#fbfcfa",
    color: "#263c31",
    fontSize: "14px",
    boxSizing: "border-box",
    transition: "border-color 0.2s, box-shadow 0.2s",

    "&:focus": {
      borderColor: "#47765d",
      boxShadow: "0 0 0 3px rgba(71, 118, 93, 0.12)"
    }
  },

  sectionTitle: {
    color: "#234b3c",
    fontSize: "23px",
    fontWeight: 700,
    marginBottom: "22px"
  },

  count: {
    color: "#789080",
    fontSize: "17px",
    fontWeight: 500
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
    gap: "25px"
  },

  card: {
    display: "flex",
    flexDirection: "column",
    padding: "25px",
    backgroundColor: "#ffffff",
    borderRadius: "15px",
    boxShadow: "0 8px 25px rgba(24, 55, 45, 0.08)",
    transition: "transform 0.2s, box-shadow 0.2s",
    minWidth: 0,

    "&:hover": {
      transform: "translateY(-5px)",
      boxShadow: "0 14px 30px rgba(24, 55, 45, 0.14)"
    }
  },

  bookTitle: {
    color: "#315b47",
    fontSize: "20px",
    fontWeight: 700,
    margin: "0 0 15px",
    overflowWrap: "anywhere"
  },

  author: {
    color: "#65746a",
    fontSize: "14px",
    marginBottom: "12px"
  },

  description: {
    color: "#78847d",
    fontSize: "14px",
    lineHeight: 1.7,
    margin: "0 0 22px",
    flexGrow: 1
  },

  button: {
    width: "100%",
    padding: "12px",
    border: "none",
    borderRadius: "9px",
    backgroundColor: "#315b47",
    color: "#ffffff",
    fontSize: "14px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "background-color 0.2s, transform 0.2s",

    "&:hover": {
      backgroundColor: "#234735",
      transform: "translateY(-2px)"
    }
  },

  message: {
    padding: "25px",
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    color: "#65746a",
    textAlign: "center",
    fontSize: "15px"
  },

  error: {
    padding: "18px",
    backgroundColor: "#fff1ef",
    border: "1px solid #f1d0ca",
    borderRadius: "10px",
    color: "#b34438",
    textAlign: "center"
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
  }
});

const BooksPage = () => {
  const classes = useStyles();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const { books } = useSelector((state: RootState) => state.bookSlice);

  const { isLoading, error } = useSelector(
    (state: RootState) => state.loadingErrorSlice
  );

  const [title, setTitle] = useState("");

  // Choose which sorting method is active
  const [sortBy, setSortBy] = useState<"date" | "title">("date");

  // Date sorting
  const [dateOrder, setDateOrder] = useState<"asc" | "desc">("desc");

  // Alphabetical sorting
  const [titleOrder, setTitleOrder] = useState<"az" | "za">("az");

  useEffect(() => {
    dispatch({
      type: "FETCH_ALL_BOOKS",
      payload: {
        title: title.trim() || undefined,
        sortBy,
        dateOrder,
        titleOrder
      }
    });
  }, [dispatch, title, sortBy, dateOrder, titleOrder]);

  return (
    <div className={classes.page}>
      <div className={classes.header}>
        <h1 className={classes.title}>Our Books</h1>
        <p className={classes.subtitle}>
          Discover your next favorite book from our library.
        </p>
      </div>

      <div className={classes.controls}>
        {/* Search by title */}
        <div className={classes.controlGroup}>
          <label className={classes.label} htmlFor="titleSearch">
            Search by title:
          </label>
          <input
            className={classes.input}
            id="titleSearch"
            type="text"
            placeholder="Search books..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        {/* Choose sorting method */}
        <div className={classes.controlGroup}>
          <label className={classes.label} htmlFor="sortBy">
            Sort books by:
          </label>
          <select
            className={classes.input}
            id="sortBy"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "date" | "title")}
          >
            <option value="date">Date</option>
            <option value="title">Alphabetically</option>
          </select>
        </div>

        {/* Date sorting direction */}
        {sortBy === "date" && (
          <div className={classes.controlGroup}>
            <label className={classes.label} htmlFor="dateOrder">
              Sort by date:
            </label>
            <select
              className={classes.input}
              id="dateOrder"
              value={dateOrder}
              onChange={(e) => setDateOrder(e.target.value as "asc" | "desc")}
            >
              <option value="desc">Newest first</option>
              <option value="asc">Oldest first</option>
            </select>
          </div>
        )}

        {/* Alphabetical sorting direction */}
        {sortBy === "title" && (
          <div className={classes.controlGroup}>
            <label className={classes.label} htmlFor="titleOrder">
              Sort alphabetically:
            </label>
            <select
              className={classes.input}
              id="titleOrder"
              value={titleOrder}
              onChange={(e) => setTitleOrder(e.target.value as "az" | "za")}
            >
              <option value="az">A - Z</option>
              <option value="za">Z - A</option>
            </select>
          </div>
        )}
      </div>

      <h2 className={classes.sectionTitle}>
        Books <span className={classes.count}>({books.length})</span>
      </h2>

      {isLoading && <p className={classes.message}>Loading books...</p>}

      {error && <p className={classes.error}>Error: {error}</p>}

      {!isLoading && !error && books.length === 0 && (
        <p className={classes.message}>No books found.</p>
      )}

      {!isLoading && !error && books.length > 0 && (
        <div className={classes.grid}>
          {books.map((book) => (
            <div className={classes.card} key={book.id}>
              <img
                src={book.imgs[0]}
                alt={`Cover of ${book.title}`}
                className={classes.bookImage}
              />
              <h2 className={classes.bookTitle}>{book.title}</h2>
              <p className={classes.author}>
                <strong>Author:</strong> {book.author}
              </p>
              <p className={classes.description}>{book.description}</p>
              <button
                className={classes.button}
                type="button"
                onClick={() => navigate(`/book/${book.id}`)}
              >
                Show Book
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BooksPage;
