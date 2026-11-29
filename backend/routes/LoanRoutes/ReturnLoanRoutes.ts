import { Router } from "express";
import { Loan } from "../../models/LoanSchema.js";
import { Book } from "../../models/BookSchema.js";

import { loanIdSchema } from "../../zodValidation/LoanSchema.js";

import {
  firebaseAuth,
  type AuthRequest
} from "../../middleware/firebaseAuth.js";

const router = Router();

// DELETE /api/return-loan/:id
router.delete("/return-loan/:id", firebaseAuth, async (req, res) => {
  try {
    const validation = loanIdSchema.safeParse(req.params);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid loan ID",
        errors: validation.error.flatten()
      });
    }

    const { id } = validation.data;

    const userId = (req as AuthRequest).auth?.payload.sub;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "User authentication failed"
      });
    }

    const loan = await Loan.findByPk(id);

    if (!loan) {
      return res.status(404).json({
        success: false,
        message: "Loan not found"
      });
    }

    if (loan.getDataValue("userId") !== userId) {
      return res.status(403).json({
        success: false,
        message: "You can only return your own loans"
      });
    }

    if (loan.getDataValue("status") === "returned") {
      return res.status(409).json({
        success: false,
        message: "This book has already been returned"
      });
    }

    await loan.update({
      status: "returned",
      returnedAt: new Date()
    });

    const returnedLoan = await Loan.findByPk(id, {
      include: [{ model: Book, as: "book" }]
    });

    return res.status(200).json({
      success: true,
      message: "Book returned successfully",
      loan: returnedLoan
    });
  } catch (error) {
    console.error("Return loan error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to return book"
    });
  }
});

export default router;
