import { Router } from "express";
import { Book } from "../../models/BookSchema.js";
import { getBooksQuerySchema } from "../../zodValidation/BookSchema.js";

const router = Router();

// Type for books returned by Sequelize
type BookRow = {
  id: number;
  title: string;
  author: string;
  category: string;
  description?: string | null;
  imgs?: string[];
  createdAt: Date | string;
  updatedAt?: Date | string;
};

router.get("/pagination/books", async (req, res) => {
  try {
    // 1. Validate query parameters
    const validation = getBooksQuerySchema.safeParse(req.query);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid query parameters",
        errors: validation.error.issues.map((issue) => issue.message)
      });
    }

    // 2. Pagination
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 7));

    const offset = (page - 1) * limit;

    // 3. Extract validated query parameters
    const { title, category, sortBy, dateOrder, titleOrder } = validation.data;

    // 4. Fetch only the requested page
    const result = await Book.findAndCountAll({
      limit,
      offset,
      order: [["createdAt", "DESC"]],
      raw: true
    });

    const count = result.count;
    const rows = result.rows as unknown as BookRow[];

    // 5. Filter only books on the selected page
    let books = [...rows];

    if (title) {
      books = books.filter((book) =>
        book.title.toLowerCase().includes(title.toLowerCase())
      );
    }

    if (category) {
      books = books.filter(
        (book) => book.category?.toLowerCase() === category.toLowerCase()
      );
    }

    // 6. Sort only books on the selected page
    switch (sortBy) {
      case "date":
        books.sort((a, b) => {
          const difference =
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();

          return dateOrder === "asc" ? difference : -difference;
        });
        break;

      case "title":
        books.sort((a, b) => {
          const difference = a.title.localeCompare(b.title);

          return titleOrder === "az" ? difference : -difference;
        });
        break;
    }

    // 7. Calculate pagination
    const totalPages = Math.ceil(count / limit);

    // 8. Return response
    return res.status(200).json({
      success: true,
      message: "Books retrieved successfully",
      books,
      pagination: {
        totalItems: count,
        totalPages,
        currentPage: page,
        limit,
        itemsOnPage: rows.length,
        filteredItemsOnPage: books.length,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
        nextPage: page < totalPages ? page + 1 : null,
        previousPage: page > 1 ? page - 1 : null
      }
    });
  } catch (error) {
    console.error("Get books error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve books",
      error: error instanceof Error ? error.message : "Unknown error"
    });
  }
});

export default router;
