import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import type { Request, Response, NextFunction } from "express";
import { app } from "../../server.js";
import { Book } from "../../models/BookSchema.js";
import { Op } from "sequelize";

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

describe("GET /api/books", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  // 1. Fetch all books successfully
  it("should return all books successfully", async () => {
    const mockBooks = [
      { id: 1, title: "The Hobbit" },
      { id: 2, title: "Harry Potter" }
    ];

    vi.spyOn(Book, "findAll").mockResolvedValue(
      mockBooks as unknown as Awaited<ReturnType<typeof Book.findAll>>
    );

    const response = await request(app).get("/api/books");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe("Books fetched successfully");
    expect(response.body.count).toBe(2);
    expect(response.body.books).toHaveLength(2);

    expect(Book.findAll).toHaveBeenCalledWith({
      where: {},
      order: [["createdAt", "DESC"]]
    });
  });

  // 2. Search books by title
  it("should search books by title", async () => {
    const mockBooks = [{ id: 1, title: "The Hobbit" }];

    vi.spyOn(Book, "findAll").mockResolvedValue(
      mockBooks as unknown as Awaited<ReturnType<typeof Book.findAll>>
    );

    const response = await request(app)
      .get("/api/books")
      .query({ title: "Hobbit" });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.count).toBe(1);

    expect(Book.findAll).toHaveBeenCalledWith({
      where: {
        title: {
          [Op.iLike]: "%Hobbit%"
        }
      },
      order: [["createdAt", "DESC"]]
    });
  });

  // 3. Sort books by title descending
  it("should sort books by title descending", async () => {
    vi.spyOn(Book, "findAll").mockResolvedValue(
      [] as unknown as Awaited<ReturnType<typeof Book.findAll>>
    );

    const response = await request(app).get("/api/books").query({
      sortBy: "title",
      titleOrder: "za"
    });

    expect(response.status).toBe(200);

    expect(Book.findAll).toHaveBeenCalledWith({
      where: {},
      order: [["title", "DESC"]]
    });
  });

  // 4. Sort books by date ascending
  it("should sort books by date ascending", async () => {
    vi.spyOn(Book, "findAll").mockResolvedValue(
      [] as unknown as Awaited<ReturnType<typeof Book.findAll>>
    );

    const response = await request(app).get("/api/books").query({
      sortBy: "date",
      dateOrder: "asc"
    });

    expect(response.status).toBe(200);

    expect(Book.findAll).toHaveBeenCalledWith({
      where: {},
      order: [["createdAt", "ASC"]]
    });
  });

  // 5. Return an empty array when no books match
  it("should return an empty array when no books match the search", async () => {
    vi.spyOn(Book, "findAll").mockResolvedValue(
      [] as unknown as Awaited<ReturnType<typeof Book.findAll>>
    );

    const response = await request(app)
      .get("/api/books")
      .query({ title: "NoMatchingBook" });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.count).toBe(0);
    expect(response.body.books).toEqual([]);
  });

  // 6. Invalid query parameters
  it("should return 400 when query parameters are invalid", async () => {
    const response = await request(app)
      .get("/api/books")
      .query({ sortBy: "invalid" });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Invalid query parameters");

    expect(Book.findAll).not.toHaveBeenCalled();
  });

  // 7. Database error
  it("should return 500 when fetching books fails", async () => {
    vi.spyOn(Book, "findAll").mockRejectedValue(new Error("Database error"));

    const response = await request(app).get("/api/books");

    expect(response.status).toBe(500);

    expect(response.body).toEqual({
      success: false,
      message: "Failed to fetch books"
    });
  });
});
