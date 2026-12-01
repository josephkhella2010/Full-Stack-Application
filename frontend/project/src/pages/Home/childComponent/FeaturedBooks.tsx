import { useNavigate } from "react-router-dom";
import { createUseStyles } from "react-jss";
import { toast } from "react-toastify";
import { useAuth } from "../../../utilities/IsLoggedFunction";

const useStyles = createUseStyles({
  container: {
    padding: "100px 8%",
    backgroundColor: "#fff",
    textAlign: "center"
  },
  heading: {
    fontSize: "2.5rem",
    color: "#20352b",
    marginBottom: "15px"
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
    backgroundColor: "#f8f6f0",
    borderRadius: "14px",
    overflow: "hidden",
    textAlign: "left",
    transition: "all .3s ease",
    "&:hover": {
      transform: "translateY(-7px)",
      boxShadow: "0 10px 25px rgba(0,0,0,.1)"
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

const exampleBooks = [
  {
    id: 1,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    description: "A classic story about love, ambition and the American Dream.",
    image: "https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg"
  },
  {
    id: 2,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    description: "A timeless romantic novel about family and relationships.",
    image: "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg"
  },
  {
    id: 3,
    title: "1984",
    author: "George Orwell",
    description: "A powerful novel about freedom, control and society.",
    image: "https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg"
  },
  {
    id: 4,
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    description: "An unforgettable adventure through a magical world.",
    image: "https://covers.openlibrary.org/b/isbn/9780547928227-L.jpg"
  }
];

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
