import "dotenv/config";
import express from "express";
import cors from "cors";
import "./models/associations.js";
import { connectDatabase } from "./config/connectDatabase.js";

// api user routes
import userRoutes from "./routes/UserRoutes/getAllUser.js";
import registerUser from "./routes/UserRoutes/registerUser.js";
import getUserById from "./routes/UserRoutes/getUserById.js";
import loginUser from "./routes/UserRoutes/loginUser.js";
import loginUserWithGoogle from "./routes/UserRoutes/LoginWithGoogleRoutes.js";
import deleteUser from "./routes/UserRoutes/deleteUser.js";
import updateUser from "./routes/UserRoutes/updateUser.js";
// import  api books route
import getAllBooks from "./routes/BookRoutes/getAllBooks.js";
import getPaginatedBooks from "./routes/BookRoutes/bookPagination.js";

import getBookById from "./routes/BookRoutes/getBookById.js";
import createBook from "./routes/BookRoutes/createBook.js";
import addBookToUser from "./routes/BookRoutes/addBookToUser.js";
import getUserBooks from "./routes/BookRoutes/getUserBooks.js";
import deleteUserBooks from "./routes/BookRoutes/deleteBookFromUser.js";
// api loan routes
import LoanBook from "./routes/LoanRoutes/loanRoutes.js";
import myLoanRoutes from "./routes/LoanRoutes/myLoanRoutes.js";
import allLoanRoutes from "./routes/LoanRoutes/getAllLoans.js";
import returnLoanRoute from "./routes/LoanRoutes/returnLoanRoutes.js";
import GetAllReturnLoanBooksRoute from "./routes/LoanRoutes/getAllReturnedBooksRoutes.js";
///
const app = express();
const PORT = Number(process.env.PORT) || 5020;

app.use(
  cors({
    origin: "http://localhost:3012",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

/* app.use((_req, res, next) => {
  res.setHeader("Cross-Origin-Opener-Policy", "same-origin-allow-popups");
  next();
}); */

app.use(express.json());

// API test
app.get("/api/test", (_req, res) => {
  res.json({
    message: "API is working "
  });
});

// User routes
app.use("/api", userRoutes);
app.use("/api", registerUser);
app.use("/api", loginUser);
app.use("/api", loginUserWithGoogle);
app.use("/api", getUserById);
app.use("/api", deleteUser);
app.use("/api", updateUser);
// Book Routes
app.use("/api", getAllBooks);
app.use("/api", getPaginatedBooks);
app.use("/api", getBookById);
app.use("/api", createBook);
app.use("/api", addBookToUser);
app.use("/api", getUserBooks);
app.use("/api", deleteUserBooks);
// Loan Routes
app.use("/api", LoanBook);
app.use("/api", myLoanRoutes);
app.use("/api", allLoanRoutes);
app.use("/api", returnLoanRoute);
app.use("/api", GetAllReturnLoanBooksRoute);

///

export { app };

// Start the actual server separately
export async function startServer() {
  await connectDatabase();

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

// Do not start the server during tests
if (process.env.NODE_ENV !== "test") {
  startServer();
}
