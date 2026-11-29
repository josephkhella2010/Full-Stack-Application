import { Router } from "express";

import { Loan } from "../../models/LoanSchema.js";
import { Book } from "../../models/BookSchema.js";

import {
  firebaseAuth,
  type AuthRequest
} from "../../middleware/firebaseAuth.js";

const router = Router();

// GET /api/my-loans
// Get all loans belonging to the logged-in user

router.get("/my-loans", firebaseAuth, async (req, res) => {
  try {
    // Get logged-in user's Firebase UID
    const userId = (req as AuthRequest).auth?.payload.sub;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "User authentication failed"
      });
    }

    // Find only this user's loans
    const loans = await Loan.findAll({
      where: {
        userId,
        status: "active"
      },
      include: [
        {
          model: Book,
          as: "book"
        }
      ],
      order: [["loanDate", "DESC"]]
    });

    return res.status(200).json({
      success: true,
      message: "Your loans fetched successfully",
      count: loans.length,
      loans
    });
  } catch (error) {
    console.error("Get my loans error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch your loans"
    });
  }
});

export default router;
