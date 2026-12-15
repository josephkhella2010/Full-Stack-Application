import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createUseStyles } from "react-jss";
import { useNavigate, useSearchParams } from "react-router-dom";

import type { RootState, AppDispatch } from "../../store/store";
import type { BookType } from "../../utilities/interfaces";

const useStyles = createUseStyles({
  page: {
    minHeight: "calc(100vh - 80px)",
    padding: "120px 6% 45px",
    background: "linear-gradient(135deg, #f4f1e8 0%, #e8eee8 100%)",
    boxSizing: "border-box"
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
  category: {
    color: "white",
    fontSize: "14px",
    marginBottom: "12px",
    borderRadius: "10px",
    backgroundColor: "#205c34",
    width: "fit-content",
    padding: "3px 6px 8px 6px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    "& strong": {
      marginRight: "8px",
      color: "white"
    }
  },

  categoryValue: {
    color: "gold"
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

  pagination: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "15px",
    marginTop: "40px",
    flexWrap: "wrap"
  },

  pageNumbers: {
    display: "flex",
    gap: "8px"
  },

  pageButton: {
    minWidth: "42px",
    height: "42px",
    padding: "0 13px",
    border: "1px solid #dce4dd",
    borderRadius: "8px",
    backgroundColor: "#ffffff",
    color: "#315b47",
    fontSize: "14px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s ease",

    "&:hover:not(:disabled)": {
      backgroundColor: "#edf3ee",
      borderColor: "#315b47"
    },

    "&:disabled": {
      opacity: 0.4,
      cursor: "not-allowed"
    }
  },

  activePage: {
    backgroundColor: "#315b47",
    color: "#ffffff",
    borderColor: "#315b47",

    "&:hover:not(:disabled)": {
      backgroundColor: "#234735",
      color: "#ffffff"
    }
  },

  pageInfo: {
    textAlign: "center",
    color: "#78847d",
    fontSize: "13px",
    marginTop: "15px"
  }
});

export default function BooksPage() {
  const classes = useStyles();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const [searchParams, setSearchParams] = useSearchParams();

  const { books } = useSelector((state: RootState) => state.bookSlice);

  const { isLoading, error } = useSelector(
    (state: RootState) => state.loadingErrorSlice
  );

  const [title, setTitle] = useState("");
  const [sortBy, setSortBy] = useState<"date" | "title">("date");
  const [dateOrder, setDateOrder] = useState<"asc" | "desc">("desc");
  const [titleOrder, setTitleOrder] = useState<"az" | "za">("az");

  // Get page number from URL
  const pageParam = Number(searchParams.get("page"));

  const currentPage =
    Number.isInteger(pageParam) && pageParam >= 1 ? pageParam : 1;

  // Fetch books
  useEffect(() => {
    dispatch({
      type: "FETCH_ALL_BOOKS"
    });
  }, [dispatch]);

  // Pagination calculations
  const visibleCards = 6;
  const bookLength = books.length;
  const totalPages = Math.ceil(bookLength / visibleCards);

  const safeCurrentPage = Math.max(1, Math.min(currentPage, totalPages || 1));

  // Correct invalid or out-of-range URL page
  useEffect(() => {
    if (currentPage !== safeCurrentPage || !searchParams.has("page")) {
      setSearchParams({ page: String(safeCurrentPage) }, { replace: true });
    }
  }, [currentPage, safeCurrentPage, searchParams, setSearchParams]);

  // Get books for the selected page
  const startCard = (safeCurrentPage - 1) * visibleCards;

  const currentPageBooks = books.slice(startCard, startCard + visibleCards);

  // Filter books
  const filteredBooks = currentPageBooks.filter((book) =>
    book.title.toLowerCase().includes(title.trim().toLowerCase())
  );

  // Sort books
  const bookDate = (book: BookType) => book.createdAt;

  const sortedBooks = [...filteredBooks].sort((a, b) => {
    if (sortBy === "title") {
      const comparison = a.title.localeCompare(b.title);

      return titleOrder === "az" ? comparison : -comparison;
    }

    const dateA = new Date(bookDate(a)).getTime();
    const dateB = new Date(bookDate(b)).getTime();

    return dateOrder === "asc" ? dateA - dateB : dateB - dateA;
  });

  // Three sliding page numbers
  const firstVisiblePage = Math.max(
    1,
    Math.min(safeCurrentPage - 1, totalPages - 2)
  );

  const visiblePageNumbers = Array.from(
    { length: Math.min(3, totalPages) },
    (_, index) => firstVisiblePage + index
  );

  // Update URL when selecting a page
  const handlePageChange = (page: number) => {
    setSearchParams({ page: String(page) });
  };

  // Next page
  const handleNext = () => {
    if (safeCurrentPage < totalPages) {
      handlePageChange(safeCurrentPage + 1);
    }
  };

  // Previous page
  const handlePrevious = () => {
    if (safeCurrentPage > 1) {
      handlePageChange(safeCurrentPage - 1);
    }
  };

  return (
    <div className={classes.page}>
      <div className={classes.header}>
        <h1 className={classes.title}>Our Books</h1>

        <p className={classes.subtitle}>
          Discover your next favorite book from our library.
        </p>
      </div>

      {/* Search and sorting */}
      <div className={classes.controls}>
        <div className={classes.controlGroup}>
          <label className={classes.label} htmlFor="titleSearch">
            Search by title:
          </label>

          <input
            className={classes.input}
            id="titleSearch"
            type="text"
            placeholder="Search books on this page..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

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

      {/* Books heading */}
      <h2 className={classes.sectionTitle}>
        Books <span className={classes.count}>({bookLength})</span>
      </h2>

      {isLoading && <p className={classes.message}>Loading books...</p>}

      {!isLoading && error && <p className={classes.error}>Error: {error}</p>}

      {!isLoading && !error && sortedBooks.length === 0 && (
        <p className={classes.message}>No books found on this page.</p>
      )}

      {/* Books grid */}
      {!isLoading && !error && sortedBooks.length > 0 && (
        <>
          <div className={classes.grid}>
            {sortedBooks.map((book) => (
              <div className={classes.card} key={book.id}>
                {book.imgs?.[0] && (
                  <img
                    src={book.imgs[0]}
                    alt={`Cover of ${book.title}`}
                    className={classes.bookImage}
                  />
                )}

                <h2 className={classes.bookTitle}>{book.title}</h2>

                <p className={classes.author}>
                  <strong>Author: </strong> {book.author}
                </p>
                <p className={classes.category}>
                  <strong>Category:</strong>
                  <span className={classes.categoryValue}>{book.category}</span>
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

          {/* Pagination */}
          {totalPages > 1 && (
            <div className={classes.pagination}>
              <button
                className={classes.pageButton}
                onClick={handlePrevious}
                disabled={safeCurrentPage === 1}
              >
                Previous
              </button>

              <div className={classes.pageNumbers}>
                {visiblePageNumbers.map((page) => (
                  <button
                    key={page}
                    className={`${classes.pageButton} ${
                      safeCurrentPage === page ? classes.activePage : ""
                    }`}
                    onClick={() => handlePageChange(page)}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                className={classes.pageButton}
                onClick={handleNext}
                disabled={safeCurrentPage === totalPages}
              >
                Next
              </button>
            </div>
          )}

          <p className={classes.pageInfo}>
            Showing {sortedBooks.length} matching books on page{" "}
            {safeCurrentPage} of {totalPages}
          </p>
        </>
      )}
    </div>
  );
}
