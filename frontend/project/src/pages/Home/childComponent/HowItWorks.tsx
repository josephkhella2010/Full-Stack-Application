import { createUseStyles } from "react-jss";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../utilities/IsLoggedFunction";
import { toast } from "react-toastify";

const useStyles = createUseStyles({
  container: {
    padding: "100px 8%",
    backgroundColor: "#f8f6f0",
    textAlign: "center"
  },

  heading: {
    fontSize: "2.5rem",
    color: "#20352b",
    marginBottom: "15px",
    fontWeight: 700
  },

  subtitle: {
    color: "#777",
    fontSize: "1.1rem",
    marginBottom: "55px"
  },

  steps: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "30px",
    maxWidth: "1100px",
    margin: "0 auto"
  },

  card: {
    backgroundColor: "#ffffff",
    padding: "40px 25px",
    borderRadius: "16px",
    boxShadow: "0 5px 25px rgba(0,0,0,0.06)",
    transition: "all 0.3s ease",

    "&:hover": {
      transform: "translateY(-8px)",
      boxShadow: "0 12px 30px rgba(0,0,0,0.1)"
    }
  },

  number: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "60px",
    height: "60px",
    borderRadius: "50%",
    backgroundColor: "#e8d8b8",
    color: "#20352b",
    fontSize: "1.4rem",
    fontWeight: 700,
    marginBottom: "25px"
  },

  cardTitle: {
    fontSize: "1.4rem",
    color: "#20352b",
    marginBottom: "15px"
  },

  cardDescription: {
    color: "#777",
    lineHeight: 1.8,
    fontSize: "1rem"
  },

  exploreButton: {
    display: "inline-block",
    marginTop: "45px",
    padding: "14px 30px",
    backgroundColor: "#20352b",
    color: "#ffffff",
    textDecoration: "none",
    borderRadius: "8px",
    fontWeight: 600,
    transition: "all 0.3s ease",

    "&:hover": {
      backgroundColor: "#355744",
      transform: "translateY(-3px)"
    }
  },

  "@media (max-width: 768px)": {
    container: {
      padding: "70px 6%"
    },

    heading: {
      fontSize: "2rem"
    },

    steps: {
      gridTemplateColumns: "1fr",
      gap: "20px"
    }
  }
});

const steps = [
  {
    number: "01",
    title: "Explore Books",
    description:
      "Discover our collection of books. Browse different genres and find your next favorite story."
  },
  {
    number: "02",
    title: "Borrow a Book",
    description:
      "Choose the book you love and borrow it. Your borrowed books will be saved in your personal library."
  },
  {
    number: "03",
    title: "Enjoy Reading",
    description:
      "Enjoy your reading experience and keep track of your borrowed books and return dates."
  }
];

function HowItWorks() {
  const classes = useStyles();

  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const handleBrowseBooks = () => {
    if (isLoggedIn) {
      navigate("/books");
    } else {
      toast.info("Please log in to browse the library.");
    }
  };

  return (
    <section className={classes.container}>
      <h2 className={classes.heading}>How Does It Work?</h2>

      <p className={classes.subtitle}>
        Start your reading journey in just three simple steps.
      </p>

      <div className={classes.steps}>
        {steps.map((step) => (
          <div className={classes.card} key={step.number}>
            <span className={classes.number}>{step.number}</span>

            <h3 className={classes.cardTitle}>{step.title}</h3>

            <p className={classes.cardDescription}>{step.description}</p>
          </div>
        ))}
      </div>

      <button className={classes.exploreButton} onClick={handleBrowseBooks}>
        Explore Our Library
      </button>
    </section>
  );
}

export default HowItWorks;
