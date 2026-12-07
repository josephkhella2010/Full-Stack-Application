import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import type { Request, Response, NextFunction } from "express";
import { app } from "../../server.js";
import { ReturnedBook } from "../../models/ReturnedBookSchema.js";

vi.mock("../../middleware/firebaseAuth.js", () => {
  const mockAuth = (_req: Request, _res: Response, next: NextFunction) => {
    next();
  };

  return {
    default: mockAuth,
    firebaseAuth: mockAuth
  };
});

describe("GET /api/returned-books", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  // 1. Successfully fetch returned books
  it("should return all returned books successfully", async () => {
    const mockReturnedBooks = [
      {
        toJSON: () => ({
          id: 1,
          bookId: 10,
          userId: "user-123",
          username: "testuser",
          firstname: "John",
          lastname: "Smith",
          loanDate: "2026-11-01T10:00:00.000Z",
          dueDate: "2026-11-15T10:00:00.000Z",
          returnedAt: "2026-11-10T10:00:00.000Z",
          book: {
            id: 10,
            title: "The Hobbit",
            author: "J.R.R. Tolkien"
          }
        })
      },
      {
        toJSON: () => ({
          id: 2,
          bookId: 20,
          userId: "user-456",
          username: "janedoe",
          firstname: "Jane",
          lastname: "Doe",
          loanDate: "2026-11-02T10:00:00.000Z",
          dueDate: "2026-11-16T10:00:00.000Z",
          returnedAt: "2026-11-09T10:00:00.000Z",
          book: {
            id: 20,
            title: "Harry Potter",
            author: "J.K. Rowling"
          }
        })
      }
    ];

    vi.spyOn(ReturnedBook, "findAll").mockResolvedValue(
      mockReturnedBooks as unknown as Awaited<
        ReturnType<typeof ReturnedBook.findAll>
      >
    );

    const response = await request(app).get("/api/returned-books");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.count).toBe(2);
    expect(response.body.returnedBooks).toHaveLength(2);

    expect(response.body.returnedBooks[0]).toEqual({
      returnedBookId: 1,
      book: {
        id: 10,
        title: "The Hobbit",
        author: "J.R.R. Tolkien"
      },
      firstname: "John",
      lastname: "Smith",
      username: "testuser",
      person: "John Smith",
      borrowedAt: "2026-11-01T10:00:00.000Z",
      dueDate: "2026-11-15T10:00:00.000Z",
      returnedAt: "2026-11-10T10:00:00.000Z"
    });

    expect(ReturnedBook.findAll).toHaveBeenCalledWith(
      expect.objectContaining({
        order: [["returnedAt", "DESC"]]
      })
    );
  });

  // 2. No returned books found
  it("should return an empty array when there are no returned books", async () => {
    vi.spyOn(ReturnedBook, "findAll").mockResolvedValue(
      [] as unknown as Awaited<ReturnType<typeof ReturnedBook.findAll>>
    );

    const response = await request(app).get("/api/returned-books");

    expect(response.status).toBe(200);

    expect(response.body).toEqual({
      success: true,
      count: 0,
      returnedBooks: []
    });
  });

  // 3. Database error
  it("should return 500 when fetching returned books fails", async () => {
    vi.spyOn(ReturnedBook, "findAll").mockRejectedValue(
      new Error("Database error")
    );

    const response = await request(app).get("/api/returned-books");

    expect(response.status).toBe(500);

    expect(response.body).toEqual({
      success: false,
      message: "Failed to get returned books"
    });
  });
});
