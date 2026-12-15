import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import type { Request, Response, NextFunction } from "express";
import { app } from "../../server.js";
import { Book } from "../../models/BookSchema.js";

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

describe("POST /api/books", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockAuthEnabled.value = true;
  });

  it("should create a book successfully", async () => {
    const mockBook = {
      id: 1,
      title: "Test Book",
      author: "Test Author",
      category: "",
      imgs: [],
      userId: null
    };

    vi.spyOn(Book, "create").mockResolvedValue(
      mockBook as unknown as Awaited<ReturnType<typeof Book.create>>
    );

    const response = await request(app).post("/api/books").send({
      title: "Test Book",
      author: "Test Author"
    });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe("Book created successfully");
    expect(response.body.book).toEqual(mockBook);

    expect(Book.create).toHaveBeenCalledWith({
      title: "Test Book",
      author: "Test Author",
      category: "",
      imgs: [],
      userId: null
    });
  });

  it("should create a book linked to the logged-in user", async () => {
    const mockBook = {
      id: 2,
      title: "My Book",
      author: "Test Author",
      category: "",
      imgs: [],
      userId: mockFirebaseUid
    };

    vi.spyOn(Book, "create").mockResolvedValue(
      mockBook as unknown as Awaited<ReturnType<typeof Book.create>>
    );

    const response = await request(app).post("/api/books").send({
      title: "My Book",
      author: "Test Author",
      userId: mockFirebaseUid
    });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);

    expect(Book.create).toHaveBeenCalledWith({
      title: "My Book",
      author: "Test Author",
      category: "",
      imgs: [],
      userId: mockFirebaseUid
    });
  });

  it("should return 400 when book information is invalid", async () => {
    const response = await request(app).post("/api/books").send({
      title: "",
      author: ""
    });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Invalid book information");
    expect(response.body.errors).toBeDefined();

    expect(Book.create).not.toHaveBeenCalled();
  });

  it("should return 401 when authentication is missing", async () => {
    mockAuthEnabled.value = false;

    const response = await request(app).post("/api/books").send({
      title: "Test Book",
      author: "Test Author"
    });

    expect(response.status).toBe(401);

    expect(response.body).toEqual({
      success: false,
      message: "User authentication failed"
    });

    expect(Book.create).not.toHaveBeenCalled();
  });

  it("should return 403 when adding a book to another user's account", async () => {
    const response = await request(app).post("/api/books").send({
      title: "Test Book",
      author: "Test Author",
      userId: "another-user-456"
    });

    expect(response.status).toBe(403);

    expect(response.body).toEqual({
      success: false,
      message: "You can only add books to your own account"
    });

    expect(Book.create).not.toHaveBeenCalled();
  });

  it("should return 500 when book creation fails", async () => {
    vi.spyOn(Book, "create").mockRejectedValue(new Error("Database error"));

    const response = await request(app).post("/api/books").send({
      title: "Test Book",
      author: "Test Author"
    });

    expect(response.status).toBe(500);

    expect(response.body).toEqual({
      success: false,
      message: "Failed to create book"
    });
  });

  it("should return 500 when book creation fails for a user's book", async () => {
    vi.spyOn(Book, "create").mockRejectedValue(new Error("Database error"));

    const response = await request(app).post("/api/books").send({
      title: "My Book",
      author: "Test Author",
      userId: mockFirebaseUid
    });

    expect(response.status).toBe(500);

    expect(response.body).toEqual({
      success: false,
      message: "Failed to create book"
    });
  });
});
