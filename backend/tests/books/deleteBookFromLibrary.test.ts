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

describe("DELETE /api/my-library/:bookId", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockAuthEnabled.value = true;
  });

  // 1. Successful deletion
  it("should remove a book from the user's library successfully", async () => {
    const mockUserBook = {
      destroy: vi.fn().mockResolvedValue(undefined)
    };

    vi.spyOn(UserBook, "findOne").mockResolvedValue(
      mockUserBook as unknown as Awaited<ReturnType<typeof UserBook.findOne>>
    );

    const response = await request(app).delete("/api/my-library/1");

    expect(response.status).toBe(200);

    expect(response.body).toEqual({
      success: true,
      message: "Book removed from your library successfully"
    });

    expect(UserBook.findOne).toHaveBeenCalledWith({
      where: {
        userId: mockFirebaseUid,
        bookId: 1
      }
    });

    expect(mockUserBook.destroy).toHaveBeenCalledOnce();
  });

  // 2. Invalid book ID
  it("should return 400 when book ID is invalid", async () => {
    const response = await request(app).delete("/api/my-library/invalid");

    expect(response.status).toBe(400);

    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("Invalid book ID");

    expect(UserBook.findOne).not.toHaveBeenCalled();
  });

  // 3. Missing authentication
  it("should return 401 when authentication is missing", async () => {
    mockAuthEnabled.value = false;

    const response = await request(app).delete("/api/my-library/1");

    expect(response.status).toBe(401);

    expect(response.body).toEqual({
      success: false,
      message: "User not authenticated"
    });

    expect(UserBook.findOne).not.toHaveBeenCalled();
  });

  // 4. Book not in user's library
  it("should return 404 when book is not in the user's library", async () => {
    vi.spyOn(UserBook, "findOne").mockResolvedValue(null);

    const response = await request(app).delete("/api/my-library/1");

    expect(response.status).toBe(404);

    expect(response.body).toEqual({
      success: false,
      message: "This book is not in your library"
    });
  });

  // 5. Database lookup failure
  it("should return 500 when finding the user book fails", async () => {
    vi.spyOn(UserBook, "findOne").mockRejectedValue(
      new Error("Database error")
    );

    const response = await request(app).delete("/api/my-library/1");

    expect(response.status).toBe(500);

    expect(response.body).toEqual({
      success: false,
      message: "Failed to remove book from your library"
    });
  });

  // 6. Database deletion failure
  it("should return 500 when deleting the user book relationship fails", async () => {
    const mockUserBook = {
      destroy: vi.fn().mockRejectedValue(new Error("Database deletion failed"))
    };

    vi.spyOn(UserBook, "findOne").mockResolvedValue(
      mockUserBook as unknown as Awaited<ReturnType<typeof UserBook.findOne>>
    );

    const response = await request(app).delete("/api/my-library/1");

    expect(response.status).toBe(500);

    expect(response.body).toEqual({
      success: false,
      message: "Failed to remove book from your library"
    });

    expect(mockUserBook.destroy).toHaveBeenCalledOnce();
  });

  // 7. Only delete the relationship
  it("should delete only the user's library relationship", async () => {
    const mockUserBook = {
      destroy: vi.fn().mockResolvedValue(undefined)
    };

    vi.spyOn(UserBook, "findOne").mockResolvedValue(
      mockUserBook as unknown as Awaited<ReturnType<typeof UserBook.findOne>>
    );

    const response = await request(app).delete("/api/my-library/25");

    expect(response.status).toBe(200);
    expect(mockUserBook.destroy).toHaveBeenCalledOnce();

 
  });
});
