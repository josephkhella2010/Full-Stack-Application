

import { Router } from "express";

import { Book } from "../../models/BookSchema.js";
import { UserBook } from "../../models/UserBookSchema.js";
import { addUserBookSchema } from "../../zodValidation/BookSchema.js";
import {
  firebaseAuth,
  type AuthRequest
} from "../../middleware/firebaseAuth.js";

const router = Router();

router.post("/add-user-book", firebaseAuth, async (req, res) => {
  try {
    const validation = addUserBookSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid information",
        errors: validation.error.flatten()
      });
    }

    const { bookId, userId } = validation.data;

    const loggedInUserId = (req as AuthRequest).auth?.payload.sub;

    if (!loggedInUserId) {
      return res.status(401).json({
        success: false,
        message: "User authentication failed"
      });
    }

    if (userId !== loggedInUserId) {
      return res.status(403).json({
        success: false,
        message: "You can only add books to your own account"
      });
    }

    const book = await Book.findByPk(bookId);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found"
      });
    }

    const existingUserBook = await UserBook.findOne({
      where: {
        userId: loggedInUserId,
        bookId
      }
    });

    if (existingUserBook) {
      return res.status(409).json({
        success: false,
        message: "This book is already in your library"
      });
    }

    const userBook = await UserBook.create({
      userId: loggedInUserId,
      bookId
    });

    return res.status(201).json({
      success: true,
      message: "Book added to your library successfully",
      book: {
        ...book.toJSON(),
        userBookId: userBook.getDataValue("id"),
        userId: loggedInUserId
      }
    });
  } catch (error) {
    console.error("Add user book error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to add book to your library"
    });
  }
});

export default router;
