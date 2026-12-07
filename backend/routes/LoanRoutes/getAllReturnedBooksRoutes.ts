import { Router, type Request, type Response } from "express";

import { ReturnedBook } from "../../models/ReturnedBookSchema.js";
import { Book } from "../../models/BookSchema.js";

import { firebaseAuth } from "../../middleware/firebaseAuth.js";

import { getAllReturnedBooksResponseSchema } from "../../zodValidation/ReturnedBookSchema.js";

interface ReturnedBookDatabaseType {
  id: number;
  bookId: number;
  userId: string | null;
  username: string;
  firstname: string;
  lastname: string;
  loanDate: Date;
  dueDate: Date;
  returnedAt: Date;

  book: {
    id: number;
    title: string;
    author: string;
  } | null;
}

const router = Router();

// GET /api/returned-books
router.get(
  "/returned-books",
  firebaseAuth,
  async (_req: Request, res: Response) => {
    try {
      const returnedBooks = await ReturnedBook.findAll({
        attributes: [
          "id",
          "bookId",
          "userId",
          "username",
          "firstname",
          "lastname",
          "loanDate",
          "dueDate",
          "returnedAt"
        ],
        include: [
          {
            model: Book,
            as: "book",
            attributes: ["id", "title", "author"]
          }
        ],
        order: [["returnedAt", "DESC"]]
      });

      const formattedBooks = returnedBooks.map((returnedBook) => {
        const data = returnedBook.toJSON() as ReturnedBookDatabaseType;

        const book = data.book
          ? {
            id: data.book.id,
            title: data.book.title,
            author: data.book.author
          }
          : null;

        const firstname = data.firstname?.trim() || "";
        const lastname = data.lastname?.trim() || "";

        const person = `${firstname} ${lastname}`.trim() || data.username;

        return {
          returnedBookId: data.id,
          book,
          firstname,
          lastname,
          username: data.username,
          person,
          borrowedAt: new Date(data.loanDate),
          dueDate: new Date(data.dueDate),
          returnedAt: new Date(data.returnedAt)
        };
      });

      const validation =
        getAllReturnedBooksResponseSchema.safeParse(formattedBooks);

      if (!validation.success) {
        console.error(
          "Returned books validation error:",
          validation.error.issues
        );

        return res.status(500).json({
          success: false,
          message: "Invalid returned books data"
        });
      }

      return res.status(200).json({
        success: true,
        count: validation.data.length,
        returnedBooks: validation.data
      });
    } catch (error) {
      console.error("Get all returned books error:", error);

      return res.status(500).json({
        success: false,
        message: "Failed to get returned books"
      });
    }
  }
);

export default router;
