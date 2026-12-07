import { Router } from "express";
import { sequelize } from "../../config/database.js";
import { Loan } from "../../models/LoanSchema.js";
import { ReturnedBook } from "../../models/ReturnedBookSchema.js";
import { User } from "../../models/UserSchema.js";
import { loanIdSchema } from "../../zodValidation/LoanSchema.js";
import { createReturnedBookSchema } from "../../zodValidation/ReturnedBookSchema.js";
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

    const result = await sequelize.transaction(async (transaction) => {
      const loan = await Loan.findByPk(id, {
        transaction,
        lock: transaction.LOCK.UPDATE
      });

      if (!loan) {
        throw new Error("LOAN_NOT_FOUND");
      }

      if (loan.getDataValue("userId") !== userId) {
        throw new Error("NOT_LOAN_OWNER");
      }

      // Find the user to retrieve their username
      const user = await User.findOne({
        where: { firebaseUid: userId },
        transaction
      });

      if (!user) {
        throw new Error("USER_NOT_FOUND");
      }

      const returnedBookData = {
        bookId: loan.getDataValue("bookId"),
        userId: loan.getDataValue("userId"),
        firstname: user.getDataValue("firstname"),
        lastname: user.getDataValue("lastname"),
        username: user.getDataValue("username"),
        loanDate: loan.getDataValue("loanDate"),
        dueDate: loan.getDataValue("dueDate"),
        returnedAt: new Date()
      };

      const returnedValidation =
        createReturnedBookSchema.safeParse(returnedBookData);

      if (!returnedValidation.success) {
        console.error(
          "Returned-book validation error:",
          returnedValidation.error.issues
        );
        throw new Error("INVALID_RETURNED_BOOK_DATA");
      }

      const history = await ReturnedBook.create(returnedValidation.data, {
        transaction
      });

      await loan.destroy({ transaction });

      return history;
    });

    return res.status(200).json({
      success: true,
      message: "Book returned successfully",
      loan: { id },
      returnedBook: result
    });
  } catch (error) {
    if (error instanceof Error && error.message === "LOAN_NOT_FOUND") {
      return res.status(404).json({
        success: false,
        message: "Loan not found"
      });
    }

    if (error instanceof Error && error.message === "NOT_LOAN_OWNER") {
      return res.status(403).json({
        success: false,
        message: "You can only return your own loans"
      });
    }

    if (error instanceof Error && error.message === "USER_NOT_FOUND") {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    if (
      error instanceof Error &&
      error.message === "INVALID_RETURNED_BOOK_DATA"
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid returned-book data"
      });
    }

    console.error("Return loan error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to return book"
    });
  }
});

export default router;
