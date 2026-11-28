
import { Router } from "express";
import { Loan } from "../../models/LoanSchema.js";
import { Book } from "../../models/BookSchema.js";
import { User } from "../../models/UserSchema.js";
import {
  createLoanSchema,
} from "../../zodValidation/LoanSchema.js";
import {
  firebaseAuth,
  type AuthRequest,
} from "../../middleware/firebaseAuth.js";

const router = Router();

// POST /api/loans
router.post("/loans", firebaseAuth, async (req, res) => {
  try {
    // Validate request body
    const validation = createLoanSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid loan information",
        errors: validation.error.flatten(),
      });
    }

    const { bookId } = validation.data;

    // Get logged-in user's Firebase UID
    const userId = (req as AuthRequest).auth?.payload.sub;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "User authentication failed",
      });
    }

    // Check if book exists
    const book = await Book.findByPk(bookId);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    // Check if the book already has an active loan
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

    // Create due date (14 days)
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);

    // Create loan
    const loan = await Loan.create({
      bookId,
      userId,
      dueDate,
      status: "active",
    });

    // Fetch loan with associated book and user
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
