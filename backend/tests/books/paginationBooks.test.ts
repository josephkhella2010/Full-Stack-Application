import { describe, it, expect, vi, beforeEach } from "vitest";
import express from "express";
import request from "supertest";
import { Book } from "../../models/BookSchema.js";
import paginationBooksRouter from "../../routes/BookRoutes/bookPagination.js";
import { TestBook } from "../../utilities/interfaces.js";


const app = express();
app.use(express.json());
app.use(paginationBooksRouter);

// Sample books returned by the mocked database
const mockBooks = [
  {
    id: 1,
    title: "The Great Gatsby",
    category: "Classic",
    createdAt: "2024-01-01T10:00:00.000Z"
  },
  {
    id: 2,
    title: "Animal Farm",
    category: "Fiction",
    createdAt: "2024-02-01T10:00:00.000Z"
  },
  {
    id: 3,
    title: "1984",
    category: "Classic",
    createdAt: "2024-03-01T10:00:00.000Z"
  }
];

describe("GET /pagination/books", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("should return books successfully", async () => {
    vi.spyOn(Book, "findAndCountAll").mockResolvedValue({
      count: 3,
      rows: mockBooks
    } as unknown as Awaited<ReturnType<typeof Book.findAndCountAll>>);


    const response = await request(app).get("/pagination/books");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.books).toHaveLength(3);
    expect(response.body.pagination.totalItems).toBe(3);
  });

  it("should apply pagination correctly", async () => {
    const findSpy = vi.spyOn(Book, "findAndCountAll").mockResolvedValue({
      count: 10,
      rows: mockBooks.slice(0, 2)
    } as unknown as Awaited<ReturnType<typeof Book.findAndCountAll>>);


    const response = await request(app).get("/pagination/books?page=2&limit=2");

    expect(response.status).toBe(200);
    expect(findSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        limit: 2,
        offset: 2
      })
    );
    expect(response.body.pagination.currentPage).toBe(2);
    expect(response.body.pagination.hasPreviousPage).toBe(true);
  });

  it("should filter books by title", async () => {
    vi.spyOn(Book, "findAndCountAll").mockResolvedValue({
      count: 3,
      rows: mockBooks
    } as unknown as Awaited<ReturnType<typeof Book.findAndCountAll>>);

    const response = await request(app).get("/pagination/books?title=Gatsby");

    expect(response.status).toBe(200);
    expect(response.body.books).toHaveLength(1);
    expect(response.body.books[0].title).toBe("The Great Gatsby");
  });

  it("should filter books by category", async () => {
    vi.spyOn(Book, "findAndCountAll").mockResolvedValue({
      count: 3,
      rows: mockBooks
    } as unknown as Awaited<ReturnType<typeof Book.findAndCountAll>>);

    const response = await request(app).get(
      "/pagination/books?category=Classic"
    );

    expect(response.status).toBe(200);
    expect(response.body.books).toHaveLength(2);
  });

  it("should sort books by title A-Z", async () => {
    vi.spyOn(Book, "findAndCountAll").mockResolvedValue({
      count: 3,
      rows: mockBooks
    } as unknown as Awaited<ReturnType<typeof Book.findAndCountAll>>);

    const response = await request(app).get(
      "/pagination/books?sortBy=title&titleOrder=az"
    );

    expect(response.status).toBe(200);
    expect(response.body.books.map((book: TestBook) => book.title)).toEqual([
      "1984",
      "Animal Farm",
      "The Great Gatsby"
    ]);
  });

  it("should return 500 if database query fails", async () => {
    vi.spyOn(Book, "findAndCountAll").mockRejectedValue(
      new Error("Database error")
    );

    vi.spyOn(console, "error").mockImplementation(() => {});

    const response = await request(app).get("/pagination/books");

    expect(response.status).toBe(500);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Failed to retrieve books");
  });
});
