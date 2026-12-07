import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import type { Request, Response, NextFunction } from "express";
import { app } from "../../server.js";
import { Book } from "../../models/BookSchema.js";

const { mockFirebaseUid } = vi.hoisted(() => ({
  mockFirebaseUid: "firebase-user-123"
}));

// Mock Firebase authentication middleware
vi.mock("../../middleware/firebaseAuth.js", () => {
  const mockAuth = (req: Request, _res: Response, next: NextFunction) => {
    (
      req as Request & {
        auth?: { payload: { sub: string } };
      }
    ).auth = {
      payload: { sub: mockFirebaseUid }
    };

    next();
  };

  return {
    default: mockAuth,
    firebaseAuth: mockAuth
  };
});

describe("GET /api/books/:id", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  // 1. Fetch book successfully
  it("should return a book successfully", async () => {
    const mockBook = {
      id: 1,
      title: "The Hobbit",
      author: "J.R.R. Tolkien"
    };

    vi.spyOn(Book, "findByPk").mockResolvedValue(
      mockBook as unknown as Awaited<ReturnType<typeof Book.findByPk>>
    );

    const response = await request(app).get("/api/books/1");

    expect(response.status).toBe(200);

    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe("Book fetched successfully");
    expect(response.body.book).toEqual(mockBook);

    expect(Book.findByPk).toHaveBeenCalledWith(1);
  });

  // 2. Book not found
  it("should return 404 when the book does not exist", async () => {
    vi.spyOn(Book, "findByPk").mockResolvedValue(null);

    const response = await request(app).get("/api/books/999");

    expect(response.status).toBe(404);

    expect(response.body).toEqual({
      success: false,
      message: "Book not found"
    });
  });

  // 3. Invalid book ID
  it("should return 400 when the book ID is invalid", async () => {
    const response = await request(app).get("/api/books/invalid");

    expect(response.status).toBe(400);

    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Invalid book ID");

    expect(Book.findByPk).not.toHaveBeenCalled();
  });

  // 4. Database error
  it("should return 500 when fetching the book fails", async () => {
    vi.spyOn(Book, "findByPk").mockRejectedValue(new Error("Database error"));

    const response = await request(app).get("/api/books/1");

    expect(response.status).toBe(500);

    expect(response.body).toEqual({
      success: false,
      message: "Failed to fetch book"
    });
  });

  // 5. Check that the correct ID is used
  it("should search using the requested book ID", async () => {
    vi.spyOn(Book, "findByPk").mockResolvedValue({
      id: 25,
      title: "Test Book"
    } as unknown as Awaited<ReturnType<typeof Book.findByPk>>);

    const response = await request(app).get("/api/books/25");

    expect(response.status).toBe(200);
    expect(Book.findByPk).toHaveBeenCalledWith(25);
  });

  // 6. Check response when book has different information
  it("should return the complete book information", async () => {
    const mockBook = {
      id: 5,
      title: "Harry Potter",
      author: "J.K. Rowling",
      description: "A young wizard's story"
    };

    vi.spyOn(Book, "findByPk").mockResolvedValue(
      mockBook as unknown as Awaited<ReturnType<typeof Book.findByPk>>
    );

    const response = await request(app).get("/api/books/5");

    expect(response.status).toBe(200);
    expect(response.body.book).toEqual(mockBook);
  });

  // 7. Check successful response structure
  it("should return the correct success response structure", async () => {
    const mockBook = {
      id: 10,
      title: "Test Book"
    };

    vi.spyOn(Book, "findByPk").mockResolvedValue(
      mockBook as unknown as Awaited<ReturnType<typeof Book.findByPk>>
    );

    const response = await request(app).get("/api/books/10");

    expect(response.status).toBe(200);

    expect(response.body).toHaveProperty("success", true);
    expect(response.body).toHaveProperty(
      "message",
      "Book fetched successfully"
    );
    expect(response.body).toHaveProperty("book");
  });
});
