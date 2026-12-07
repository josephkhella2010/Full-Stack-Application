import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import type { Request, Response, NextFunction } from "express";
import { app } from "../../server.js";
import { Book } from "../../models/BookSchema.js";
import { UserBook } from "../../models/UserBookSchema.js";

const { mockFirebaseUid, mockAuthEnabled } = vi.hoisted(() => ({
  mockFirebaseUid: "firebase-user-123",
  mockAuthEnabled: { value: true }
}));

// Mock Firebase authentication middleware
vi.mock("../../middleware/firebaseAuth.js", () => {
  const mockAuth = (req: Request, _res: Response, next: NextFunction) => {
    if (mockAuthEnabled.value) {
      (
        req as Request & {
          auth?: { payload: { sub: string } };
        }
      ).auth = {
        payload: { sub: mockFirebaseUid }
      };
    }

    next();
  };

  return {
    default: mockAuth,
    firebaseAuth: mockAuth
  };
});

describe("POST /api/add-user-book", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockAuthEnabled.value = true;
  });

  it("should add a book to the user's library successfully", async () => {
    const mockBookData = {
      id: 1,
      title: "Test Book",
      author: "Test Author",
      toJSON: () => ({
        id: 1,
        title: "Test Book",
        author: "Test Author"
      })
    };

    const mockUserBook = {
      getDataValue: vi.fn().mockReturnValue(10)
    };

    vi.spyOn(Book, "findByPk").mockResolvedValue(
      mockBookData as unknown as Awaited<ReturnType<typeof Book.findByPk>>
    );

    vi.spyOn(UserBook, "findOne").mockResolvedValue(null);

    vi.spyOn(UserBook, "create").mockResolvedValue(
      mockUserBook as unknown as Awaited<ReturnType<typeof UserBook.create>>
    );

    const response = await request(app).post("/api/add-user-book").send({
      bookId: 1,
      userId: mockFirebaseUid
    });

    expect(response.status).toBe(201);

    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe(
      "Book added to your library successfully"
    );

    expect(response.body.book).toEqual({
      id: 1,
      title: "Test Book",
      author: "Test Author",
      userBookId: 10,
      userId: mockFirebaseUid
    });

    expect(Book.findByPk).toHaveBeenCalledWith(1);

    expect(UserBook.create).toHaveBeenCalledWith({
      userId: mockFirebaseUid,
      bookId: 1
    });
  });

  it("should return 400 when request body is invalid", async () => {
    const response = await request(app).post("/api/add-user-book").send({
      bookId: "invalid",
      userId: mockFirebaseUid
    });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Invalid information");
    expect(response.body.errors).toBeDefined();

    expect(Book.findByPk).not.toHaveBeenCalled();
  });

  it("should return 401 when authentication is missing", async () => {
    mockAuthEnabled.value = false;

    const response = await request(app).post("/api/add-user-book").send({
      bookId: 1,
      userId: mockFirebaseUid
    });

    expect(response.status).toBe(401);

    expect(response.body).toEqual({
      success: false,
      message: "User authentication failed"
    });

    expect(Book.findByPk).not.toHaveBeenCalled();
  });

  it("should return 403 when adding a book to another user's account", async () => {
    const response = await request(app).post("/api/add-user-book").send({
      bookId: 1,
      userId: "another-user-456"
    });

    expect(response.status).toBe(403);

    expect(response.body).toEqual({
      success: false,
      message: "You can only add books to your own account"
    });

    expect(Book.findByPk).not.toHaveBeenCalled();
  });

  it("should return 404 when book does not exist", async () => {
    vi.spyOn(Book, "findByPk").mockResolvedValue(null);

    const response = await request(app).post("/api/add-user-book").send({
      bookId: 999,
      userId: mockFirebaseUid
    });

    expect(response.status).toBe(404);

    expect(response.body).toEqual({
      success: false,
      message: "Book not found"
    });

    expect(UserBook.create).not.toHaveBeenCalled();
  });

  it("should return 409 when book is already in user's library", async () => {
    const mockBook = {
      id: 1,
      title: "Test Book"
    };

    const existingUserBook = {
      id: 10,
      userId: mockFirebaseUid,
      bookId: 1
    };

    vi.spyOn(Book, "findByPk").mockResolvedValue(
      mockBook as unknown as Awaited<ReturnType<typeof Book.findByPk>>
    );

    vi.spyOn(UserBook, "findOne").mockResolvedValue(
      existingUserBook as unknown as Awaited<
        ReturnType<typeof UserBook.findOne>
      >
    );

    const response = await request(app).post("/api/add-user-book").send({
      bookId: 1,
      userId: mockFirebaseUid
    });

    expect(response.status).toBe(409);

    expect(response.body).toEqual({
      success: false,
      message: "This book is already in your library"
    });

    expect(UserBook.create).not.toHaveBeenCalled();
  });

  it("should return 500 when finding the book fails", async () => {
    vi.spyOn(Book, "findByPk").mockRejectedValue(new Error("Database error"));

    const response = await request(app).post("/api/add-user-book").send({
      bookId: 1,
      userId: mockFirebaseUid
    });

    expect(response.status).toBe(500);

    expect(response.body).toEqual({
      success: false,
      message: "Failed to add book to your library"
    });
  });

  it("should return 500 when creating the user book fails", async () => {
    const mockBook = {
      id: 1,
      title: "Test Book"
    };

    vi.spyOn(Book, "findByPk").mockResolvedValue(
      mockBook as unknown as Awaited<ReturnType<typeof Book.findByPk>>
    );

    vi.spyOn(UserBook, "findOne").mockResolvedValue(null);

    vi.spyOn(UserBook, "create").mockRejectedValue(new Error("Database error"));

    const response = await request(app).post("/api/add-user-book").send({
      bookId: 1,
      userId: mockFirebaseUid
    });

    expect(response.status).toBe(500);

    expect(response.body).toEqual({
      success: false,
      message: "Failed to add book to your library"
    });
  });
});
