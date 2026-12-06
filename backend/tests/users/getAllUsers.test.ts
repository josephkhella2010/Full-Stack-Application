import { describe, it, expect, vi, beforeEach } from "vitest";

import request from "supertest";
import type { Request, Response, NextFunction } from "express";

import { app } from "../../server.js";
import { adminAuth } from "../../config/firebaseAdmin.js";
import { User } from "../../models/UserSchema.js";

// Mock Firebase authentication middleware
vi.mock("../../middleware/firebaseAuth.js", () => {
  const mockAuth = (_req: Request, _res: Response, next: NextFunction) => {
    next();
  };

  return {
    default: mockAuth,
    firebaseAuth: mockAuth
  };
});

// Mock Firebase Admin
vi.mock("../../config/firebaseAdmin.js", () => ({
  adminAuth: {
    listUsers: vi.fn()
  }
}));

describe("GET /api/users", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should return all users successfully", async () => {
    const mockFirebaseUsers = {
      users: [
        {
          uid: "firebase-user-1",
          email: "test@example.com",
          emailVerified: true
        }
      ]
    };

    const mockDatabaseUser = {
      get: (field: string): unknown => {
        const user = {
          id: 1,
          firebaseUid: "firebase-user-1",
          firstname: "Test",
          lastname: "User",
          username: "testuser",
          createdAt: new Date(),
          updatedAt: new Date()
        };

        return user[field as keyof typeof user];
      }
    };

    vi.mocked(adminAuth.listUsers).mockResolvedValue(
      mockFirebaseUsers as Awaited<ReturnType<typeof adminAuth.listUsers>>
    );

    vi.spyOn(User, "findAll").mockResolvedValue([mockDatabaseUser] as Awaited<
      ReturnType<typeof User.findAll>
    >);

    const response = await request(app).get("/api/users");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.count).toBe(1);

    expect(response.body.users[0]).toMatchObject({
      id: 1,
      firebaseUid: "firebase-user-1",
      firstname: "Test",
      lastname: "User",
      username: "testuser",
      email: "test@example.com",
      emailVerified: true
    });

    expect(adminAuth.listUsers).toHaveBeenCalledWith(1000);
    expect(User.findAll).toHaveBeenCalled();
  });

  it("should return 500 if Firebase fails", async () => {
    vi.mocked(adminAuth.listUsers).mockRejectedValue(
      new Error("Firebase error")
    );

    const response = await request(app).get("/api/users");

    expect(response.status).toBe(500);

    expect(response.body).toEqual({
      success: false,
      message: "Failed to retrieve users"
    });
  });
});
