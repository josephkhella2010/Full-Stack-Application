import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import type { Request, Response, NextFunction } from "express";
import { app } from "../../server.js";
import { User } from "../../models/UserSchema.js";

const { mockFirebaseUid } = vi.hoisted(() => ({
  mockFirebaseUid: "firebase-user-123"
}));

// Mock authentication middleware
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

describe("GET /api/users/:uid", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should return a user successfully", async () => {
    const mockUser = {
      id: 1,
      firebaseUid: mockFirebaseUid,
      firstname: "Test",
      lastname: "User",
      username: "testuser",
      email: "test@example.com",
      createdAt: new Date(),
      updatedAt: new Date()
    };

    vi.spyOn(User, "findOne").mockResolvedValue(
      mockUser as unknown as Awaited<ReturnType<typeof User.findOne>>
    );

    const response = await request(app).get(`/api/users/${mockFirebaseUid}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);

    expect(response.body.user).toMatchObject({
      id: 1,
      firebaseUid: mockFirebaseUid,
      firstname: "Test",
      lastname: "User",
      username: "testuser"
    });

    expect(User.findOne).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { firebaseUid: mockFirebaseUid }
      })
    );
  });

  it("should return 403 when requesting another user's profile", async () => {
    const findOneSpy = vi.spyOn(User, "findOne");

    const response = await request(app).get("/api/users/another-user-123");

    expect(response.status).toBe(403);

    expect(response.body).toEqual({
      success: false,
      message: "You cannot access another user's profile"
    });

    expect(findOneSpy).not.toHaveBeenCalled();
  });

  it("should return 404 when the user profile does not exist", async () => {
    vi.spyOn(User, "findOne").mockResolvedValue(null);

    const response = await request(app).get(`/api/users/${mockFirebaseUid}`);

    expect(response.status).toBe(404);

    expect(response.body).toEqual({
      success: false,
      message: "User profile not found"
    });
  });

  it("should return 500 if the database query fails", async () => {
    vi.spyOn(User, "findOne").mockRejectedValue(new Error("Database error"));

    const response = await request(app).get(`/api/users/${mockFirebaseUid}`);

    expect(response.status).toBe(500);

    expect(response.body).toEqual({
      success: false,
      message: "Failed to retrieve user"
    });
  });
});
