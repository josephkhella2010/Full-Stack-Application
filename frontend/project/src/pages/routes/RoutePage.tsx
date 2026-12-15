import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import RegisterPage from "../User/RegisterPage";
import LoginPage from "../User/loginPage";
import HomePage from "../Home/HomePage";
import UserInfoPage from "../User/UserInfoPage";
import UpdateUserPage from "../User/UpdateUserPage";
//import BooksPage from "../Book/BooksPage";
import BookInfoPage from "../Book/BookInfoPage";
import BooksUser from "../Book/BooksUser";
import MyLoansPage from "../LoansPage/MyLoansPage";
import { ToastContainer } from "react-toastify";
import NavBarSection from "../Navigation/NavBarSection";
import { createUseStyles } from "react-jss";
import ReturnedBooksPage from "../Book/ReturnedBooksPage";
import PaginatedPage from "../Book/PaginatedBooksPage";

const useStyles = createUseStyles({
  mainWrapper: {
    paddingTop: "60px"
  }
});

export default function RoutePage() {
  const classes = useStyles();

  return (
    <Router>
      <ToastContainer />

      <div className={classes.mainWrapper}>
        <NavBarSection />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/userinfo/:id" element={<UserInfoPage />} />
          <Route path="/update-user/:id" element={<UpdateUserPage />} />
          {/*           <Route path="/books" element={<BooksPage />} />
           */}{" "}
          <Route path="/books" element={<PaginatedPage />} />
          <Route path="/book/:id" element={<BookInfoPage />} />
          <Route path="/my-library" element={<BooksUser />} />
          <Route path="/my-loans" element={<MyLoansPage />} />
          <Route path="/returned-books" element={<ReturnedBooksPage />} />
        </Routes>
      </div>
    </Router>
  );
}
