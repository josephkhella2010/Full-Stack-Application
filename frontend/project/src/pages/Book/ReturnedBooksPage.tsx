import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createUseStyles } from "react-jss";

import type { RootState } from "../../store/store";
import type { ReturnedBookType } from "../../utilities/interfaces";

const useStyles = createUseStyles({
  page: {
    minHeight: "100vh",
    background: "#f4f1e8",
    padding: "50px 6%",
    boxSizing: "border-box"
  },

  container: {
    maxWidth: "1200px",
    margin: "0 auto"
  },

  header: {
    marginBottom: "35px"
  },

  title: {
    color: "#234b3c",
    fontSize: "34px",
    fontWeight: 700,
    marginBottom: "10px"
  },

  subtitle: {
    color: "#68776d",
    fontSize: "16px",
    lineHeight: 1.6
  },

  stats: {
    background: "#315b47",
    color: "#ffffff",
    padding: "24px 28px",
    borderRadius: "14px",
    marginBottom: "30px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 5px 15px rgba(35,75,60,0.12)"
  },

  statsTitle: {
    fontSize: "15px",
    opacity: 0.85,
    marginBottom: "8px"
  },

  statsNumber: {
    fontSize: "32px",
    fontWeight: 700
  },

  statsIcon: {
    fontSize: "38px"
  },

  list: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "22px",

    "@media (max-width: 850px)": {
      gridTemplateColumns: "1fr"
    }
  },

  card: {
    background: "#ffffff",
    borderRadius: "16px",
    padding: "25px",
    boxShadow: "0 5px 18px rgba(35,75,60,0.07)",
    border: "1px solid #e3e8df",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",

    "&:hover": {
      transform: "translateY(-3px)",
      boxShadow: "0 9px 22px rgba(35,75,60,0.12)"
    }
  },

  bookHeader: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    marginBottom: "22px"
  },

  bookIcon: {
    width: "55px",
    height: "65px",
    background: "#e8eee8",
    borderRadius: "8px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "27px",
    flexShrink: 0
  },

  bookInfo: {
    minWidth: 0
  },

  bookTitle: {
    color: "#234b3c",
    fontSize: "19px",
    fontWeight: 700,
    margin: "0 0 6px",
    overflowWrap: "anywhere"
  },

  author: {
    color: "#778278",
    fontSize: "14px",
    margin: 0
  },

  returnedBadge: {
    display: "inline-block",
    background: "#e5f1e7",
    color: "#315b47",
    fontSize: "12px",
    fontWeight: 700,
    padding: "6px 11px",
    borderRadius: "20px",
    marginTop: "10px"
  },

  person: {
    background: "#f7f8f5",
    padding: "13px 15px",
    borderRadius: "9px",
    marginBottom: "20px"
  },

  personLabel: {
    color: "#849087",
    fontSize: "12px",
    marginBottom: "5px"
  },

  personName: {
    color: "#315b47",
    fontSize: "15px",
    fontWeight: 600
  },

  dates: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "12px",

    "@media (max-width: 500px)": {
      gridTemplateColumns: "1fr"
    }
  },

  dateBox: {
    padding: "12px",
    background: "#fbfcfa",
    border: "1px solid #e8eee8",
    borderRadius: "9px",
    minWidth: 0
  },

  dateLabel: {
    color: "#849087",
    fontSize: "11px",
    marginBottom: "7px"
  },

  dateValue: {
    color: "#315b47",
    fontSize: "13px",
    fontWeight: 600,
    overflowWrap: "anywhere"
  },

  message: {
    background: "#ffffff",
    borderRadius: "14px",
    padding: "35px 20px",
    textAlign: "center",
    color: "#68776d",
    boxShadow: "0 5px 18px rgba(35,75,60,0.06)"
  },

  messageIcon: {
    fontSize: "40px",
    marginBottom: "12px"
  },

  messageTitle: {
    color: "#234b3c",
    fontSize: "20px",
    fontWeight: 700,
    marginBottom: "8px"
  },

  retryButton: {
    marginTop: "15px",
    padding: "11px 22px",
    border: "none",
    borderRadius: "8px",
    background: "#315b47",
    color: "#ffffff",
    fontWeight: 600,
    cursor: "pointer",

    "&:hover": {
      background: "#234735"
    }
  },

  "@media (max-width: 600px)": {
    page: {
      padding: "30px 16px"
    },

    title: {
      fontSize: "27px"
    },

    card: {
      padding: "18px"
    }
  }
});

const formatDate = (date: string) => {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Unknown date";
  }

  return parsedDate.toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
};

function ReturnedBookCard({
  returnedBook
}: {
  returnedBook: ReturnedBookType;
}) {
  const classes = useStyles();

  return (
    <article className={classes.card}>
      <div className={classes.bookHeader}>
        <div className={classes.bookIcon}>📚</div>

        <div className={classes.bookInfo}>
          <h2 className={classes.bookTitle}>
            {returnedBook.book?.title ?? "Book unavailable"}
          </h2>

          <p className={classes.author}>
            {returnedBook.book?.author ?? "Unknown author"}
          </p>

          <span className={classes.returnedBadge}>✓ Returned</span>
        </div>
      </div>

      <div className={classes.person}>
        <div className={classes.personLabel}>Borrowed by</div>

        <div className={classes.personName}> {returnedBook.person}</div>
      </div>

      <div className={classes.dates}>
        <div className={classes.dateBox}>
          <div className={classes.dateLabel}>Borrowed date</div>

          <div className={classes.dateValue}>
            {formatDate(returnedBook.borrowedAt)}
          </div>
        </div>

        <div className={classes.dateBox}>
          <div className={classes.dateLabel}>Due date</div>

          <div className={classes.dateValue}>
            {formatDate(returnedBook.dueDate)}
          </div>
        </div>

        <div className={classes.dateBox}>
          <div className={classes.dateLabel}>Returned date</div>

          <div className={classes.dateValue}>
            {formatDate(returnedBook.returnedAt)}
          </div>
        </div>
      </div>
    </article>
  );
}

function ReturnedBooksPage() {
  const classes = useStyles();
  const dispatch = useDispatch();

  const returnedBooks = useSelector(
    (state: RootState) => state.loanSlice.returnedBooks
  );

  const { isLoading, error } = useSelector(
    (state: RootState) => state.loadingErrorSlice
  );

  useEffect(() => {
    dispatch({
      type: "FETCH_ALL_RETURNED_BOOKS"
    });
  }, [dispatch]);

  const handleRetry = () => {
    dispatch({
      type: "FETCH_ALL_RETURNED_BOOKS"
    });
  };

  return (
    <main className={classes.page}>
      <div className={classes.container}>
        <header className={classes.header}>
          <h1 className={classes.title}>Returned Books</h1>

          <p className={classes.subtitle}>
            Explore the history of borrowed and returned books in your library.
          </p>
        </header>

        {!isLoading && !error && (
          <section className={classes.stats}>
            <div>
              <div className={classes.statsTitle}>Total returned books</div>

              <div className={classes.statsNumber}>{returnedBooks.length}</div>
            </div>

            <div className={classes.statsIcon}>📚</div>
          </section>
        )}

        {isLoading && (
          <div className={classes.message}>
            <div className={classes.messageIcon}>⏳</div>

            <div className={classes.messageTitle}>
              Loading returned books...
            </div>

            <p>Please wait while we get your records.</p>
          </div>
        )}

        {!isLoading && error && (
          <div className={classes.message}>
            <div className={classes.messageIcon}>⚠️</div>

            <div className={classes.messageTitle}>Something went wrong</div>

            <p>{error}</p>

            <button className={classes.retryButton} onClick={handleRetry}>
              Try Again
            </button>
          </div>
        )}

        {!isLoading && !error && returnedBooks.length === 0 && (
          <div className={classes.message}>
            <div className={classes.messageIcon}>📖</div>

            <div className={classes.messageTitle}>No returned books yet</div>

            <p>
              Returned books will appear here when someone returns a borrowed
              book.
            </p>
          </div>
        )}

        {!isLoading && !error && returnedBooks.length > 0 && (
          <section className={classes.list}>
            {returnedBooks.map((returnedBook) => (
              <ReturnedBookCard
                key={returnedBook.returnedBookId}
                returnedBook={returnedBook}
              />
            ))}
          </section>
        )}
      </div>
    </main>
  );
}

export default ReturnedBooksPage;
