
import { Router } from "express";
import { Loan } from "../../models/LoanSchema.js";
import { Book } from "../../models/BookSchema.js";
import { User } from "../../models/UserSchema.js";

import {
  createLoanSchema,
  loanBookIdSchema,
} from "../../zodValidation/LoanSchema.js";

import {
  firebaseAuth,
  type AuthRequest,
} from "../../middleware/firebaseAuth.js";

const router = Router();

// GET /api/loans/book/:bookId
// Check whether a book is already loaned by ANY user
router.get("/loans/book/:bookId", firebaseAuth, async (req, res) => {
  try {
    const validation = loanBookIdSchema.safeParse(req.params);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid book ID",
        errors: validation.error.flatten(),
      });
    }

    const { bookId } = validation.data;

    // Check that the book exists
    const book = await Book.findByPk(bookId);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    // Find an active loan, without filtering by user
    const activeLoan = await Loan.findOne({
      where: {
        bookId,
        status: "active",
      },
      attributes: ["id", "bookId", "userId", "status", "loanDate", "dueDate"],
    });

    return res.status(200).json({
      success: true,
      message: "Book loan status fetched successfully",
      alreadyLoaned: Boolean(activeLoan),
      loan: activeLoan,
    });
  } catch (error) {
    console.error("Get book loan status error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch book loan status",
    });
  }
});

// POST /api/loans
// Create a loan for the logged-in user
router.post("/loans", firebaseAuth, async (req, res) => {
  try {
    const validation = createLoanSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid loan information",
        errors: validation.error.flatten(),
      });
    }

    const { bookId } = validation.data;

    const userId = (req as AuthRequest).auth?.payload.sub;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "User authentication failed",
      });
    }

    const book = await Book.findByPk(bookId);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    // Check active loans from ALL users
    const existingLoan = await Loan.findOne({
      where: {
        bookId,
        status: "active",
      },
    });

    if (existingLoan) {
      return res.status(409).json({
        success: false,
        message: "This book is already loaned",
      });
    }

    // Set due date to 14 days from today
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);

    const loan = await Loan.create({
      bookId,
      userId,
      dueDate,
      status: "active",
    });

    const loanWithDetails = await Loan.findByPk(
      loan.get("id") as number,
      {
        include: [
          {
            model: Book,
            as: "book",
          },
          {
            model: User,
            as: "user",
            attributes: {
              exclude: ["password"],
            },
          },
        ],
      },
    );

    return res.status(201).json({
      success: true,
      message: "Book loan created successfully",
      loan: loanWithDetails,
    });
  } catch (error) {
    console.error("Create loan error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create loan",
    });
  }
});

export default router;
