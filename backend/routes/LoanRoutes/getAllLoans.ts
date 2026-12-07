import { Router } from "express";
import { Loan } from "../../models/LoanSchema.js";
import { Book } from "../../models/BookSchema.js";
import { User } from "../../models/UserSchema.js";
import { firebaseAuth } from "../../middleware/firebaseAuth.js";

const router = Router();

// GET /api/loans
router.get("/loans", firebaseAuth, async (_req, res) => {
  try {
    const loans = await Loan.findAll({
      where: {
        status: "active"
      },
      include: [
        {
          model: Book,
          as: "book"
        },
        {
          model: User,
          as: "user",
          attributes: { exclude: ["password"] }
        }
      ],
      order: [["loanDate", "DESC"]]
    });

    return res.status(200).json({
      success: true,
      message: "All loans fetched successfully",
      count: loans.length,
      loans
    });
  } catch (error) {
    console.error("Get all loans error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch all loans"
    });
  }
});

export default router;
