import { Router } from "express";
import { UserBook } from "../../models/UserBookSchema.js";

import {
  firebaseAuth,
  type AuthRequest
} from "../../middleware/firebaseAuth.js";

import { UserIdSchema } from "../../zodValidation/BookSchema.js";

const router = Router();

// GET books belonging to the logged-in user
router.get("/books/user/:uid", firebaseAuth, async (req, res) => {
  try {
    const validation = UserIdSchema.safeParse(req.params);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID",
        errors: validation.error.flatten()
      });
    }

    const { uid } = validation.data;

    const loggedInUserId = (req as AuthRequest).auth?.payload.sub;

    if (!loggedInUserId) {
      return res.status(401).json({
        success: false,
        message: "User authentication failed"
      });
    }

    if (uid !== loggedInUserId) {
      return res.status(403).json({
        success: false,
        message: "You can only access your own books"
      });
    }

    const userBooks = await UserBook.findAll({
      where: {
        userId: loggedInUserId
      },
      include: [
        {
          association: "book",
          required: true
        }
      ],
      order: [["createdAt", "DESC"]]
    });

    const books = userBooks.map((userBook) => {
      return userBook.get("book");
    });

    return res.status(200).json({
      success: true,
      message: "User books fetched successfully",
      count: books.length,
      books
    });
  } catch (error) {
    console.error("Get user books error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch user books"
    });
  }
});

export default router;
