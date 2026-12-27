import { useNavigate } from "react-router-dom";
import { createUseStyles } from "react-jss";
import { toast } from "react-toastify";
import { useAuth } from "../../../utilities/IsLoggedFunction";
import { exampleBooks } from "../../../utilities/Arrays";

const useStyles = createUseStyles({
  container: {
    padding: "100px 8%",
    background:
      "radial-gradient(#e6dec9 1.2px, transparent 1.2px), linear-gradient(180deg, #fdfcf9, #f3efe4)",
    backgroundSize: "22px 22px, 100% 100%",
    textAlign: "center"
  },
  heading: {
    position: "relative",
    display: "inline-block",
    fontSize: "2.5rem",
    color: "#20352b",
    marginBottom: "22px",
    "&::after": {
      content: "\"\"",
      position: "absolute",
      left: "50%",
      bottom: "-12px",
      transform: "translateX(-50%)",
      width: "60px",
      height: "3px",
      borderRadius: "2px",
      backgroundColor: "#d6a75c"
    }
  },
  subtitle: {
    color: "#777",
    marginBottom: "50px"
  },
  booksGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "25px",
    maxWidth: "1200px",
    margin: "0 auto"
  },
  bookCard: {
    backgroundColor: "#ffffff",
    border: "1px solid #ece6d8",
    borderRadius: "14px",
    overflow: "hidden",
    textAlign: "left",
    boxShadow: "0 4px 14px rgba(32,53,43,.05)",
    transition: "all .3s ease",
    "&:hover": {
      transform: "translateY(-7px)",
      boxShadow: "0 12px 28px rgba(32,53,43,.12)"
    }
  },
  bookImage: {
    width: "100%",
    height: "260px",
    objectFit: "cover",
    backgroundColor: "#e8e3d8"
  },
  bookInfo: {
    padding: "20px"
  },
  bookTitle: {
    color: "#20352b",
    fontSize: "1.15rem"
  },
  author: {
    color: "#9b8054"
  },
  description: {
    color: "#777",
    lineHeight: 1.6
  },
  browseButton: {
    display: "inline-block",
    marginTop: "45px",
    padding: "14px 30px",
    backgroundColor: "#20352b",
    color: "#fff",
    textDecoration: "none",
    borderRadius: "8px",
    cursor: "pointer",
    border: "none",
    fontSize: "1rem",
    "&:hover": {
      backgroundColor: "#355744"
    }
  },
  "@media (max-width: 900px)": {
    booksGrid: {
      gridTemplateColumns: "repeat(2, 1fr)"
    }
  },
  "@media (max-width: 550px)": {
    booksGrid: {
      gridTemplateColumns: "1fr"
    }
  }
});



function FeaturedBooks() {
  const classes = useStyles();
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();

  const handleBrowseBooks = () => {
    if (isLoggedIn) {
      navigate("/books");
    } else {
      toast.info("Please log in to browse the library.");
    }
  };

  return (
    <section className={classes.container}>
      <h2 className={classes.heading}>Featured Books</h2>

      <p className={classes.subtitle}>
        Discover some of the books waiting for you.
      </p>

      <div className={classes.booksGrid}>
        {exampleBooks.map((book) => (
          <article className={classes.bookCard} key={book.id}>
            <img
              className={classes.bookImage}
              src={book.image}
              alt={book.title}
            />

            <div className={classes.bookInfo}>
              <h3 className={classes.bookTitle}>{book.title}</h3>
              <p className={classes.author}>By {book.author}</p>
              <p className={classes.description}>{book.description}</p>
            </div>
          </article>
        ))}
      </div>

      <button
        type="button"
        className={classes.browseButton}
        onClick={handleBrowseBooks}
      >
        Browse All Books
      </button>
    </section>
  );
}

export default FeaturedBooks;
