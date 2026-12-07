import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import type { Request, Response, NextFunction } from "express";
import { app } from "../../server.js";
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

describe("GET /api/books/user/:uid", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockAuthEnabled.value = true;
  });

  // 1. Fetch user's books successfully
  it("should return the logged-in user's books successfully", async () => {
    const mockBooks = [
      { id: 1, title: "The Hobbit" },
      { id: 2, title: "Harry Potter" }
    ];

    const mockUserBooks = mockBooks.map((book) => ({
      get: vi.fn().mockReturnValue(book)
    }));

    vi.spyOn(UserBook, "findAll").mockResolvedValue(
      mockUserBooks as unknown as Awaited<ReturnType<typeof UserBook.findAll>>
    );

    const response = await request(app).get(
      `/api/books/user/${mockFirebaseUid}`
    );

    expect(response.status).toBe(200);

    expect(response.body).toEqual({
      success: true,
      message: "User books fetched successfully",
      count: 2,
      books: mockBooks
    });

    expect(UserBook.findAll).toHaveBeenCalledWith({
      where: {
        userId: mockFirebaseUid
      },
      include: [
        {
          association: "book",
          required: true
        }
      ],
      order: [["createdAt", "DESC"]]
    });
  });

  // 2. Return an empty list when the user has no books
  it("should return an empty array when the user has no books", async () => {
    vi.spyOn(UserBook, "findAll").mockResolvedValue(
      [] as unknown as Awaited<ReturnType<typeof UserBook.findAll>>
    );

    const response = await request(app).get(
      `/api/books/user/${mockFirebaseUid}`
    );

    expect(response.status).toBe(200);

    expect(response.body).toEqual({
      success: true,
      message: "User books fetched successfully",
      count: 0,
      books: []
    });
  });

  // 3. Missing authentication
  it("should return 401 when authentication is missing", async () => {
    mockAuthEnabled.value = false;

    const response = await request(app).get(
      `/api/books/user/${mockFirebaseUid}`
    );

    expect(response.status).toBe(401);

    expect(response.body).toEqual({
      success: false,
      message: "User authentication failed"
    });

    expect(UserBook.findAll).not.toHaveBeenCalled();
  });

  // 4. Access another user's books
  it("should return 403 when trying to access another user's books", async () => {
    const response = await request(app).get(
      "/api/books/user/another-firebase-user"
    );

    expect(response.status).toBe(403);

    expect(response.body).toEqual({
      success: false,
      message: "You can only access your own books"
    });

    expect(UserBook.findAll).not.toHaveBeenCalled();
  });

  // 5. Database error
  it("should return 500 when fetching user books fails", async () => {
    vi.spyOn(UserBook, "findAll").mockRejectedValue(
      new Error("Database error")
    );

    const response = await request(app).get(
      `/api/books/user/${mockFirebaseUid}`
    );

    expect(response.status).toBe(500);

    expect(response.body).toEqual({
      success: false,
      message: "Failed to fetch user books"
    });
  });

  // 6. Check that the correct user ID is used
  it("should only query books belonging to the logged-in user", async () => {
    vi.spyOn(UserBook, "findAll").mockResolvedValue(
      [] as unknown as Awaited<ReturnType<typeof UserBook.findAll>>
    );

    const response = await request(app).get(
      `/api/books/user/${mockFirebaseUid}`
    );

    expect(response.status).toBe(200);

    expect(UserBook.findAll).toHaveBeenCalledWith(
      expect.objectContaining({
        where: {
          userId: mockFirebaseUid
        }
      })
    );
  });
});
