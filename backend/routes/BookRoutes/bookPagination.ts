import { Router } from "express";
import { Op, type Order, type WhereOptions } from "sequelize";

import { Book } from "../../models/BookSchema.js";
import { getBooksQuerySchema } from "../../zodValidation/BookSchema.js";

const router = Router();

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

    // 4. Search filters
    const where: WhereOptions = {};

    if (title) {
      where.title = {
        [Op.iLike]: `%${title}%`
      };
    }

    if (category) {
      where.category = {
        [Op.iLike]: `%${category}%`
      };
    }

    // 5. Sorting using switch case
    let order: Order;

    switch (sortBy) {
      case "date":
        order = [["createdAt", dateOrder === "asc" ? "ASC" : "DESC"]];
        break;

      case "title":
        order = [["title", titleOrder === "az" ? "ASC" : "DESC"]];
        break;

      default:
        order = [["createdAt", "DESC"]];
        break;
    }

    // 6. Fetch books
    const { count, rows } = await Book.findAndCountAll({
      where,
      limit,
      offset,
      order,
      raw: true
    });

    // 7. Calculate pagination
    const totalPages = Math.ceil(count / limit);

    // 8. Return response
    return res.status(200).json({
      success: true,
      message: "Books retrieved successfully",
      books: rows,
      pagination: {
        totalItems: count,
        totalPages,
        currentPage: page,
        limit,
        itemsOnPage: rows.length,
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
