import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createUseStyles } from "react-jss";
import { useNavigate, useSearchParams } from "react-router-dom";
import type { RootState, AppDispatch } from "../../store/store";

const useStyles = createUseStyles({
  page: {
    minHeight: "100vh",
    padding: "40px 6%",
    background: "#f5f7fb",
    fontFamily: "Arial, sans-serif"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 16,
    marginBottom: 30
  },
  heading: {
    margin: 0,
    color: "#172033",
    fontSize: 30,
    fontWeight: 700
  },
  controls: {
    display: "flex",
    alignItems: "end",
    flexWrap: "wrap",
    gap: 16,
    padding: 20,
    marginBottom: 30,
    background: "#fff",
    borderRadius: 12,
    boxShadow: "0 2px 10px rgba(0,0,0,0.06)"
  },
  controlGroup: {
    display: "flex",
    flexDirection: "column",
    gap: 7,
    flex: "1 1 160px"
  },
  label: {
    fontSize: 13,
    fontWeight: 600,
    color: "#475569"
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "11px 12px",
    border: "1px solid #d5dce7",
    borderRadius: 7,
    background: "#fff",
    color: "#172033",
    fontSize: 14,
    outline: "none",
    "&:focus": {
      borderColor: "#315b47"
    }
  },
  sectionTitle: {
    fontSize: 20,
    color: "#172033",
    marginBottom: 18
  },
  count: {
    color: "#64748b",
    fontSize: 14,
    marginBottom: 20
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
    gap: 22
  },
  card: {
    display: "flex",
    flexDirection: "column",
    background: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    boxShadow: "0 3px 12px rgba(0,0,0,0.07)",
    transition: "transform 0.2s, box-shadow 0.2s",
    "&:hover": {
      transform: "translateY(-4px)",
      boxShadow: "0 7px 20px rgba(0,0,0,0.12)"
    }
  },
  bookImage: {
    width: "100%",
    height: 190,
    objectFit: "cover",
    background: "#e2e8f0"
  },
  cardContent: {
    padding: 18,
    display: "flex",
    flexDirection: "column",
    flex: 1
  },
  bookTitle: {
    fontSize: 18,
    fontWeight: 700,
    color: "#172033",
    margin: "0 0 8px"
  },
  author: {
    color: "#64748b",
    fontSize: 14,
    marginBottom: 12
  },
  category: {
    fontSize: 12,
    fontWeight: 700,
    color: "gold",
    background: "#315b47",
    padding: "5px 9px",
    borderRadius: 20,
    alignSelf: "flex-start",
    marginBottom: 12,
    textTransform: "capitalize"
  },
  description: {
    fontSize: 14,
    lineHeight: 1.6,
    color: "#475569",
    margin: "0 0 15px",
    flex: 1
  },
  button: {
    border: "none",
    borderRadius: 7,
    padding: "10px 15px",
    background: "#315b47",
    color: "#fff",
    cursor: "pointer",
    fontWeight: 600,
    "&:hover": {
      background: "#315b47"
    }
  },
  message: {
    textAlign: "center",
    padding: 40,
    color: "#64748b",
    background: "#fff",
    borderRadius: 12
  },
  error: {
    color: "#dc2626",
    textAlign: "center",
    padding: 20
  },
  pagination: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 9,
    marginTop: 35
  },
  pageNumbers: {
    display: "flex",
    gap: 7
  },
  pageButton: {
    minWidth: 38,
    height: 38,
    border: "1px solid #d5dce7",
    borderRadius: 7,
    background: "#fff",
    color: "#315b47",
    cursor: "pointer",
    fontWeight: 600,
    padding: "3px 10px",
    "&:disabled": {
      opacity: 0.4,
      cursor: "not-allowed"
    }
  },
  activePage: {
    background: "#315b47",
    color: "#fff",
    borderColor: "#315b47"
  },
  pageInfo: {
    textAlign: "center",
    color: "#64748b",
    fontSize: 13,
    marginTop: 12
  }
});

const PaginatedPage = () => {
  const classes = useStyles();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const { books, pagination } = useSelector(
    (state: RootState) => state.bookSlice
  );

  const { isLoading, error } = useSelector(
    (state: RootState) => state.loadingErrorSlice
  );

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [sortBy, setSortBy] = useState<"date" | "title">("date");
  const [dateOrder, setDateOrder] = useState<"asc" | "desc">("desc");
  const [titleOrder, setTitleOrder] = useState<"az" | "za">("az");

  const currentPage = Math.max(1, Number(searchParams.get("page")) || 1);

  useEffect(() => {
    dispatch({
      type: "FETCH_PAGINATION_BOOKS",
      payload: {
        page: currentPage,
        limit: 7,
        title: title.trim() || undefined,
        category: category || undefined,
        sortBy,
        dateOrder,
        titleOrder
      }
    });
  }, [dispatch, currentPage, title, category, sortBy, dateOrder, titleOrder]);

  const handlePageChange = (page: number) => {
    setSearchParams({ page: String(page) });
  };

  // Changing title keeps the current page
  const handleTitleChange = (value: string) => {
    setTitle(value);
  };

  // Changing category keeps the current page
  const handleCategoryChange = (value: string) => {
    setCategory(value);
  };

  // Changing sort type keeps the current page
  const handleSortByChange = (value: "date" | "title") => {
    setSortBy(value);
  };

  const totalPages = pagination?.totalPages ?? 0;
  const hasPreviousPage = pagination?.hasPreviousPage ?? false;
  const hasNextPage = pagination?.hasNextPage ?? false;

  const visiblePages = Array.from(
    { length: Math.min(3, totalPages) },
    (_, index) => {
      const start = Math.min(
        Math.max(1, currentPage - 1),
        Math.max(1, totalPages - 2)
      );

      return start + index;
    }
  );

  return (
    <div className={classes.page}>
      <header className={classes.header}>
        <h1 className={classes.heading}>Paginated Books</h1>

        <button className={classes.button} onClick={() => navigate("/books")}>
          Back to Books
        </button>
      </header>

      <section className={classes.controls}>
        <div className={classes.controlGroup}>
          <label className={classes.label}>Search by title</label>

          <input
            className={classes.input}
            type="text"
            placeholder="Enter book title..."
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
          />
        </div>

        <div className={classes.controlGroup}>
          <label className={classes.label}>Category</label>

          <select
            className={classes.input}
            value={category}
            onChange={(e) => handleCategoryChange(e.target.value)}
          >
            <option value="">All categories</option>
            <option value="drama">Drama</option>
            <option value="technology">Technology</option>
            <option value="comedy">Comedy</option>
            <option value="crime">Crime</option>
            <option value="science fiction">Science Fiction</option>
            <option value="adventure">Adventure</option>
          </select>
        </div>

        <div className={classes.controlGroup}>
          <label className={classes.label}>Sort by</label>

          <select
            className={classes.input}
            value={sortBy}
            onChange={(e) =>
              handleSortByChange(e.target.value as "date" | "title")
            }
          >
            <option value="date">Date</option>
            <option value="title">Title</option>
          </select>
        </div>

        {sortBy === "date" ? (
          <div className={classes.controlGroup}>
            <label className={classes.label}>Date order</label>

            <select
              className={classes.input}
              value={dateOrder}
              onChange={(e) => setDateOrder(e.target.value as "asc" | "desc")}
            >
              <option value="desc">Newest first</option>
              <option value="asc">Oldest first</option>
            </select>
          </div>
        ) : (
          <div className={classes.controlGroup}>
            <label className={classes.label}>Title order</label>

            <select
              className={classes.input}
              value={titleOrder}
              onChange={(e) => setTitleOrder(e.target.value as "az" | "za")}
            >
              <option value="az">A - Z</option>
              <option value="za">Z - A</option>
            </select>
          </div>
        )}
      </section>

      <h2 className={classes.sectionTitle}>Available books</h2>

      <p className={classes.count}>
        {pagination?.filteredItemsOnPage ?? books.length} books on this page
        {pagination?.totalItems !== undefined &&
          ` · ${pagination.totalItems} total books`}
      </p>

      {isLoading ? (
        <div className={classes.message}>Loading books...</div>
      ) : error ? (
        <div className={classes.error}>{error}</div>
      ) : books.length === 0 ? (
        <div className={classes.message}>No books found on this page.</div>
      ) : (
        <div className={classes.grid}>
          {books.map((book) => (
            <article className={classes.card} key={book.id}>
              {book.imgs?.[0] && (
                <img
                  src={book.imgs[0]}
                  alt={`Cover of ${book.title}`}
                  className={classes.bookImage}
                />
              )}

              <div className={classes.cardContent}>
                <h3 className={classes.bookTitle}>{book.title}</h3>

                <p className={classes.author}>By {book.author}</p>

                <span className={classes.category}>{book.category}</span>

                <p className={classes.description}>{book.description}</p>

                <button
                  className={classes.button}
                  onClick={() => navigate(`/book/${book.id}`)}
                >
                  View details
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {totalPages > 0 && (
        <>
          <div className={classes.pagination}>
            <button
              className={classes.pageButton}
              disabled={!hasPreviousPage || isLoading}
              onClick={() => handlePageChange(currentPage - 1)}
            >
              Previous
            </button>

            <div className={classes.pageNumbers}>
              {visiblePages.map((page) => (
                <button
                  key={page}
                  disabled={isLoading}
                  className={`${classes.pageButton} ${
                    currentPage === page ? classes.activePage : ""
                  }`}
                  onClick={() => handlePageChange(page)}
                >
                  {page}
                </button>
              ))}
            </div>

            <button
              className={classes.pageButton}
              disabled={!hasNextPage || isLoading}
              onClick={() => handlePageChange(currentPage + 1)}
            >
              Next
            </button>
          </div>

          <p className={classes.pageInfo}>
            Page {currentPage} of {totalPages}
          </p>
        </>
      )}
    </div>
  );
};

export default PaginatedPage;
