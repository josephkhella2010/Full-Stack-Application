import { Router } from "express";

import {
  firebaseAuth,
  type AuthRequest
} from "../../middleware/firebaseAuth.js";

import { UserBook } from "../../models/UserBookSchema.js";
import { RemoveBookSchema } from "../../zodValidation/BookSchema.js";

const router = Router();

// DELETE book from the logged-in user's personal library
router.delete("/my-library/:bookId", firebaseAuth, async (req, res) => {
  try {
    // Validate book ID
    const validation = RemoveBookSchema.safeParse(req.params);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid book ID",
        errors: validation.error.flatten()
      });
    }

    const { bookId } = validation.data;

    // Get authenticated Firebase user
    const userId = (req as AuthRequest).auth?.payload.sub;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "User not authenticated"
      });
    }

    // Find this user's book relationship
    const userBook = await UserBook.findOne({
      where: {
        userId,
        bookId
      }
    });

    if (!userBook) {
      return res.status(404).json({
        success: false,
        message: "This book is not in your library"
      });
    }

    // Delete only the relationship, NOT the actual book
    await userBook.destroy();

    return res.status(200).json({
      success: true,
      message: "Book removed from your library successfully"
    });
  } catch (error) {
    console.error("Remove book from library error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to remove book from your library"
    });
  }
});

export default router;
