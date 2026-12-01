import { createUseStyles } from "react-jss";

const useStyles = createUseStyles({
  container: {
    padding: "100px 8%",
    backgroundColor: "#f8f6f0",
    textAlign: "center"
  },
  heading: {
    fontSize: "2.5rem",
    color: "#20352b",
    marginBottom: "15px"
  },
  subtitle: {
    color: "#777",
    marginBottom: "55px"
  },
  features: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "25px",
    maxWidth: "1200px",
    margin: "0 auto"
  },
  card: {
    backgroundColor: "#fff",
    padding: "35px 20px",
    borderRadius: "14px",
    transition: "all .3s ease",
    "&:hover": {
      transform: "translateY(-7px)",
      boxShadow: "0 10px 25px rgba(0,0,0,.08)"
    }
  },
  icon: {
    fontSize: "2.5rem",
    marginBottom: "20px"
  },
  title: {
    color: "#20352b",
    fontSize: "1.2rem",
    marginBottom: "12px"
  },
  description: {
    color: "#777",
    lineHeight: 1.7
  },
  "@media (max-width: 900px)": {
    features: {
      gridTemplateColumns: "repeat(2, 1fr)"
    }
  },
  "@media (max-width: 550px)": {
    features: {
      gridTemplateColumns: "1fr"
    }
  }
});

function WhyChooseUs() {
  const classes = useStyles();

  const features = [
    {
      icon: "📚",
      title: "Discover Books",
      description:
        "Explore different books and discover new authors and genres."
    },
    {
      icon: "⚡",
      title: "Easy Borrowing",
      description: "Borrow books easily through our simple online platform."
    },
    {
      icon: "📖",
      title: "Personal Library",
      description: "Keep your borrowed books organized in one place."
    },
    {
      icon: "🔒",
      title: "Your Account",
      description:
        "Manage your account and keep track of your reading activity."
    }
  ];

  return (
    <section className={classes.container}>
      <h2 className={classes.heading}>Why Choose Our Library?</h2>

      <p className={classes.subtitle}>
        Everything you need for a better reading experience.
      </p>

      <div className={classes.features}>
        {features.map((feature) => (
          <div className={classes.card} key={feature.title}>
            <div className={classes.icon}>{feature.icon}</div>
            <h3 className={classes.title}>{feature.title}</h3>
            <p className={classes.description}>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;
